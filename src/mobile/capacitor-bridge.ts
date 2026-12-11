"use client";

import { Capacitor } from "@capacitor/core";
import { App } from "@capacitor/app";
import { Browser } from "@capacitor/browser";
import { Camera, CameraResultType, CameraSource } from "@capacitor/camera";
import { PushNotifications } from "@capacitor/push-notifications";

export function isNativeMobile(): boolean {
  return typeof window !== "undefined" && Capacitor.isNativePlatform();
}

export async function openExternalUrl(url: string): Promise<void> {
  if (isNativeMobile()) {
    await Browser.open({ url });
    return;
  }
  window.open(url, "_blank", "noopener,noreferrer");
}

export function registerDeepLinkListener(onRoute: (path: string) => void): () => void {
  if (!isNativeMobile()) return () => undefined;

  let active = true;
  const listenerPromise = App.addListener("appUrlOpen", (event) => {
    if (!active || !event.url) return;
    try {
      const parsed = new URL(event.url);
      onRoute(`${parsed.pathname}${parsed.search}`);
    } catch {
      // Ignore malformed deep link URLs.
    }
  });

  return () => {
    active = false;
    listenerPromise.then((handle) => handle.remove()).catch(() => undefined);
  };
}

export async function registerPushToken(): Promise<string | null> {
  if (!isNativeMobile()) return null;

  const permission = await PushNotifications.requestPermissions();
  if (permission.receive !== "granted") {
    return null;
  }

  return new Promise((resolve) => {
    PushNotifications.addListener("registration", (token) => {
      resolve(token.value);
    });
    PushNotifications.addListener("registrationError", () => {
      resolve(null);
    });
    PushNotifications.register().catch(() => resolve(null));
  });
}

export async function captureImageDataUrl(): Promise<string | null> {
  if (!isNativeMobile()) return null;
  const photo = await Camera.getPhoto({
    quality: 85,
    allowEditing: false,
    resultType: CameraResultType.DataUrl,
    source: CameraSource.Prompt,
  });
  return photo.dataUrl || null;
}
