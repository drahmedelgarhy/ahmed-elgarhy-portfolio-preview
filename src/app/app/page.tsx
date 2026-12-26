import React from "react";
import type { Metadata, Viewport } from "next";
import { NativeAppShellClient } from "@/components/mobile-app/NativeAppShellClient";

export const viewport: Viewport = {
  themeColor: "#071F49",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "تطبيق أحمد الجارحي — الأكاديمية والمنظومة الرقمية (iOS & Android)",
  description:
    "التطبيق الرسمي لأحمد الجارحي: 16 كورساً عملياً في الذكاء الاصطناعي المجاني، البرمجة، المتاجر، والتسويق، مع خزنة برومبتات فورية، ويدجت الشاشة الرئيسية، ووضع داكن فاخر.",
  alternates: { canonical: "https://ahmedelgarhy.com/app" },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Ahmed Elgarhy",
  },
};

export default function NativeAppPage() {
  return <NativeAppShellClient />;
}
