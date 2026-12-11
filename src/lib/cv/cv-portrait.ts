"use client";

import { withBasePath } from "@/lib/base-path";

let cachedPortraitDataUrl: string | null = null;
const PORTRAIT_SRC = withBasePath("/images/ahmed-portrait-original.png");

/**
 * Generates an executive head-and-shoulders crop from Ahmed's untouched original
 * transparent PNG (`/images/ahmed-portrait-original.png`) without altering facial
 * proportions, features, skin tone, or attire.
 */
export async function prepareExecutiveCvPortraitDataUrl(): Promise<string> {
  if (cachedPortraitDataUrl) return cachedPortraitDataUrl;
  if (typeof window === "undefined" || typeof document === "undefined") {
    return PORTRAIT_SRC;
  }

  return new Promise<string>((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const w = 480;
        const h = 560;
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(PORTRAIT_SRC);
          return;
        }

        // Studio Pearl-White & Soft Royal-Blue vignette backdrop (zero neon/filters)
        const bgGrad = ctx.createRadialGradient(
          w * 0.5,
          h * 0.36,
          24,
          w * 0.5,
          h * 0.48,
          w * 0.78
        );
        bgGrad.addColorStop(0, "#FFFFFF");
        bgGrad.addColorStop(0.58, "#EFF4FC");
        bgGrad.addColorStop(1, "#DCE6F5");
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, w, h);

        // Subtle lower royal-navy horizon shadow for executive separation
        const floorGrad = ctx.createLinearGradient(0, h * 0.65, 0, h);
        floorGrad.addColorStop(0, "rgba(7, 31, 73, 0)");
        floorGrad.addColorStop(1, "rgba(7, 31, 73, 0.14)");
        ctx.fillStyle = floorGrad;
        ctx.fillRect(0, h * 0.65, w, h * 0.35);

        // Exact proportional crop around head, beard, collar, tie, and lapels (682x1024 source)
        const sx = 96;
        const sy = 0;
        const sw = 490;
        const sh = 572;
        ctx.drawImage(img, sx, sy, sw, sh, 0, 12, w, h - 12);

        // Clean architectural hairline border inside frame
        ctx.strokeStyle = "rgba(18, 80, 194, 0.24)";
        ctx.lineWidth = 4;
        ctx.strokeRect(2, 2, w - 4, h - 4);

        const dataUrl = canvas.toDataURL("image/png");
        cachedPortraitDataUrl = dataUrl;
        resolve(dataUrl);
      } catch {
        resolve(PORTRAIT_SRC);
      }
    };
    img.onerror = () => resolve(PORTRAIT_SRC);
    img.src = PORTRAIT_SRC;
  });
}
