"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale } from "@/i18n/LocaleContext";
import { updateAnalyticsConsent } from "@/lib/analytics/tracking";
import { Button } from "../ui/Button";

const CONSENT_KEY = "ae_cookie_consent";

export function CookieBanner() {
  const pathname = usePathname();
  const { locale, dict } = useLocale();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_KEY);
      if (!saved) setVisible(true);
    } catch {
      // Ignore storage access restriction.
    }
  }, []);

  if (!visible || pathname?.startsWith("/demo") || pathname?.startsWith("/stores/demo")) return null;

  const accept = (choice: "accepted" | "essential") => {
    try {
      window.localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // Ignore storage write error.
    }
    updateAnalyticsConsent(choice);
    setVisible(false);
  };

  return (
    <div className="ae-portfolio-cookie fixed bottom-16 inset-x-3 z-50 mx-auto max-w-3xl md:bottom-4">
      <div className="flex flex-col items-start justify-between gap-2.5 rounded-2xl border border-[#DCE2EA] bg-white px-4 py-3 shadow-[0_16px_40px_-10px_rgba(7,31,73,0.22)] sm:flex-row sm:items-center">
        <p className="text-[11px] leading-relaxed text-[#17243A] sm:text-xs">
          {locale === "ar"
            ? "نستخدم ملفات تعريف الارتباط الأساسية لحفظ تفضيل اللغة والجلسة الآمنة، وقياس الأداء المجهول الهوية لتحسين تجربتك."
            : "We use essential cookies to preserve language preferences and secure sessions, alongside privacy-first analytics."}{" "}
          <Link href="/privacy" className="font-semibold text-[#071F49] underline">
            {dict.common.privacy}
          </Link>
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <Button size="sm" variant="secondary" onClick={() => accept("essential")}>
            {locale === "ar" ? "الأساسية فقط" : "Essential"}
          </Button>
          <Button size="sm" onClick={() => accept("accepted")}>
            {locale === "ar" ? "موافق" : "Accept"}
          </Button>
        </div>
      </div>
    </div>
  );
}
