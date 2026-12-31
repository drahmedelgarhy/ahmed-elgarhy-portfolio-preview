import fs from "node:fs";
import path from "node:path";
import { Readable } from "node:stream";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ALLOWED_ADMIN_EMAIL = "ahmed.elgarhy10@gmail.com";
const ALLOWED_EXTS = new Set(["mp4", "webm", "mov"]);
const MAX_UPLOAD_BYTES = 500 * 1024 * 1024; // 500 MB
const MEDIA_ROOT = process.env.COURSE_MEDIA_DIR || "/var/www/ahmedelgarhy-media/courses";

function sanitizeSlug(raw: string | null, fallback: string): string {
  const cleaned = (raw || "")
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
  return cleaned.length >= 2 ? cleaned : fallback;
}

async function verifyAdminToken(idToken: string): Promise<{ ok: boolean; email?: string; reason?: string }> {
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  if (!apiKey) {
    return { ok: false, reason: "Missing Firebase API key on server." };
  }

  try {
    const resp = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idToken }),
      }
    );
    if (!resp.ok) {
      return { ok: false, reason: "Invalid or expired Firebase ID token." };
    }
    const data = (await resp.json()) as {
      users?: Array<{ email?: string; emailVerified?: boolean }>;
    };
    const user = data.users?.[0];
    if (!user?.email) {
      return { ok: false, reason: "User not found." };
    }
    if (user.email.toLowerCase() !== ALLOWED_ADMIN_EMAIL) {
      return { ok: false, reason: "Only the platform owner can upload course videos." };
    }
    if (!user.emailVerified) {
      return { ok: false, reason: "Admin email must be verified." };
    }
    return { ok: true, email: user.email };
  } catch (err) {
    return { ok: false, reason: err instanceof Error ? err.message : "Token verification error." };
  }
}

export async function POST(req: Request) {
  const authHeader = req.headers.get("authorization") || "";
  const idToken = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";

  if (!idToken) {
    return NextResponse.json({ ok: false, error: "Unauthorized: missing bearer token." }, { status: 401 });
  }

  const verified = await verifyAdminToken(idToken);
  if (!verified.ok) {
    return NextResponse.json({ ok: false, error: verified.reason || "Forbidden." }, { status: 403 });
  }

  const courseSlug = sanitizeSlug(req.headers.get("x-course-slug"), "general-course");
  const lessonSlug = sanitizeSlug(req.headers.get("x-lesson-slug"), "episode");
  const rawExt = (req.headers.get("x-file-ext") || "mp4").toLowerCase().replace(/[^a-z0-9]/g, "");
  const ext = ALLOWED_EXTS.has(rawExt) ? rawExt : "mp4";

  const contentLengthHeader = Number(req.headers.get("content-length") || "0");
  if (contentLengthHeader > MAX_UPLOAD_BYTES) {
    return NextResponse.json(
      { ok: false, error: "File exceeds maximum allowed size of 500 MB." },
      { status: 413 }
    );
  }

  if (!req.body) {
    return NextResponse.json({ ok: false, error: "Empty request body." }, { status: 400 });
  }

  const resolvedRoot = path.resolve(MEDIA_ROOT);
  const targetDir = path.resolve(resolvedRoot, courseSlug);
  const filename = `${lessonSlug}-${Date.now()}.${ext}`;
  const targetPath = path.resolve(targetDir, filename);

  if (!targetPath.startsWith(resolvedRoot + path.sep)) {
    return NextResponse.json({ ok: false, error: "Invalid upload path." }, { status: 400 });
  }

  await fs.promises.mkdir(targetDir, { recursive: true });

  let writtenBytes = 0;
  const writeStream = fs.createWriteStream(targetPath);

  try {
    const nodeStream = Readable.fromWeb(req.body as never);
    await new Promise<void>((resolve, reject) => {
      nodeStream.on("data", (chunk: Buffer) => {
        writtenBytes += chunk.length;
        if (writtenBytes > MAX_UPLOAD_BYTES) {
          nodeStream.destroy(new Error("FILE_TOO_LARGE"));
        }
      });
      nodeStream.on("error", reject);
      writeStream.on("error", reject);
      writeStream.on("finish", resolve);
      nodeStream.pipe(writeStream);
    });
  } catch (err) {
    writeStream.destroy();
    await fs.promises.unlink(targetPath).catch(() => undefined);
    const msg = err instanceof Error && err.message === "FILE_TOO_LARGE"
      ? "File exceeds maximum allowed size of 500 MB."
      : err instanceof Error
        ? err.message
        : "Upload stream failed.";
    return NextResponse.json({ ok: false, error: msg }, { status: 413 });
  }

  if (writtenBytes === 0) {
    await fs.promises.unlink(targetPath).catch(() => undefined);
    return NextResponse.json({ ok: false, error: "Uploaded file was empty." }, { status: 400 });
  }

  const publicUrl = `https://media.ahmedelgarhy.com/courses/${courseSlug}/${filename}`;
  return NextResponse.json({
    ok: true,
    url: publicUrl,
    filename,
    size: writtenBytes,
  });
}
