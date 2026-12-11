"use client";

import { useEffect } from "react";
import { BASE_PATH } from "@/lib/base-path";

export function PwaRegistrar() {
  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;
    if (process.env.NODE_ENV !== "production" || BASE_PATH) return;

    navigator.serviceWorker.register("/sw.js").catch(() => {
      // Service worker registration failure should not block rendering.
    });
  }, []);

  return null;
}
