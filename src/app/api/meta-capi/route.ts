import crypto from "node:crypto";
import { NextResponse } from "next/server";

interface MetaCapiPayload {
  eventName?: string;
  eventId?: string;
  eventSourceUrl?: string;
  customData?: {
    content_name?: string;
    content_category?: string;
    package_name?: string;
  };
  userData?: {
    email?: string;
    phone?: string;
    fbp?: string;
    fbc?: string;
  };
}

const ALLOWED_EVENTS = new Set([
  "PageView",
  "ViewContent",
  "Lead",
  "Contact",
  "CompleteRegistration",
  "Search",
  "InitiateCheckout",
]);

function sha256Normalized(value: string): string {
  return crypto.createHash("sha256").update(value).digest("hex");
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as MetaCapiPayload;
    const eventName = (body.eventName || "").trim();
    const eventId = (body.eventId || "").trim().slice(0, 128);

    if (!eventName || !eventId || !ALLOWED_EVENTS.has(eventName)) {
      return NextResponse.json(
        { ok: false, error: "Valid eventName and eventId are required" },
        { status: 400 }
      );
    }

    const rawSourceUrl = (body.eventSourceUrl || "").trim();
    const safeSourceUrl = rawSourceUrl.startsWith("https://ahmedelgarhy.com")
      ? rawSourceUrl.slice(0, 500)
      : "https://ahmedelgarhy.com";

    const pixelId = (process.env.NEXT_PUBLIC_META_PIXEL_ID || "").trim();
    const accessToken = (process.env.META_CAPI_ACCESS_TOKEN || "").trim();

    if (!pixelId || !accessToken) {
      return NextResponse.json({ ok: true, skipped: true });
    }

    const rawIp =
      req.headers.get("cf-connecting-ip") ||
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "";
    const userAgent = req.headers.get("user-agent") || "";

    const userDataPayload: Record<string, unknown> = {};
    if (rawIp) userDataPayload.client_ip_address = rawIp;
    if (userAgent) userDataPayload.client_user_agent = userAgent;
    if (body.userData?.fbp) userDataPayload.fbp = body.userData.fbp;
    if (body.userData?.fbc) userDataPayload.fbc = body.userData.fbc;

    const cleanEmail = (body.userData?.email || "").trim().toLowerCase();
    if (cleanEmail) {
      userDataPayload.em = [sha256Normalized(cleanEmail)];
    }

    const cleanPhone = (body.userData?.phone || "").replace(/\D+/g, "");
    if (cleanPhone) {
      userDataPayload.ph = [sha256Normalized(cleanPhone)];
    }

    const payload: Record<string, unknown> = {
      data: [
        {
          event_name: eventName,
          event_time: Math.floor(Date.now() / 1000),
          event_id: eventId,
          action_source: "website",
          event_source_url: safeSourceUrl,
          user_data: userDataPayload,
          custom_data: body.customData || {},
        },
      ],
    };

    const testEventCode = (process.env.META_CAPI_TEST_EVENT_CODE || "").trim();
    if (testEventCode) {
      payload.test_event_code = testEventCode;
    }

    const response = await fetch(
      `https://graph.facebook.com/v21.0/${encodeURIComponent(pixelId)}/events?access_token=${encodeURIComponent(accessToken)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }
    );

    if (!response.ok) {
      return NextResponse.json(
        { ok: false, status: response.status },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true, skipped: false });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }
}
