import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const stashDir = path.join(root, ".mobile-export-stash");
const pathsToStash = [
  { src: path.join(root, "src", "app", "api"), dst: path.join(stashDir, "api") },
  { src: path.join(root, "src", "proxy.ts"), dst: path.join(stashDir, "proxy.ts") },
];

const moved = [];

try {
  fs.mkdirSync(stashDir, { recursive: true });
  for (const item of pathsToStash) {
    if (fs.existsSync(item.src)) {
      if (fs.existsSync(item.dst)) {
        fs.rmSync(item.dst, { recursive: true, force: true });
      }
      fs.renameSync(item.src, item.dst);
      moved.push(item);
    }
  }

  // Clear stale generated route validator types so stashed API routes don't break tsc
  for (const staleDir of [
    path.join(root, ".next", "types"),
    path.join(root, ".next", "dev", "types"),
  ]) {
    if (fs.existsSync(staleDir)) {
      fs.rmSync(staleDir, { recursive: true, force: true });
    }
  }

  execSync("npx next build", {
    stdio: "inherit",
    env: {
      ...process.env,
      NEXT_BUILD_TARGET: "capacitor",
    },
  });

  // Boot the native mobile app directly into the 5-tab Native App Shell (/app)
  const outDir = path.join(root, "out");
  const appHtml = path.join(outDir, "app.html");
  const indexHtml = path.join(outDir, "index.html");
  const webHomeHtml = path.join(outDir, "web-home.html");

  if (fs.existsSync(appHtml)) {
    if (fs.existsSync(indexHtml) && !fs.existsSync(webHomeHtml)) {
      fs.copyFileSync(indexHtml, webHomeHtml);
    }
    fs.copyFileSync(appHtml, indexHtml);
    console.log("Mobile export entry set to /app (5-tab Native App Shell).");
  }
} finally {
  for (const item of moved.reverse()) {
    if (fs.existsSync(item.dst)) {
      fs.renameSync(item.dst, item.src);
    }
  }
  if (fs.existsSync(stashDir)) {
    fs.rmSync(stashDir, { recursive: true, force: true });
  }
}
