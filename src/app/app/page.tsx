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
  title: "Ahmed Elgarhy | Learn AI Free — أحمد الجارحي | تعلّم AI مجاناً",
  description:
    "تطبيق أحمد الجارحي | تعلّم الذكاء الاصطناعي مجاناً: كورسات عملية في الفيديو والموشن والبرمجة والمتاجر والتسويق مع مزامنة سحابية فورية للفيديوهات والبرومبتات.",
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
