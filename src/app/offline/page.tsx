"use client";

import React from "react";
import Link from "next/link";
import { WifiOff } from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";

export default function OfflinePage() {
  const { locale } = useLocale();
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl items-center justify-center px-4 py-16">
      <GlassCard strong className="w-full text-center space-y-5">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#071F49]/8 text-[#071F49]">
          <WifiOff className="h-7 w-7" />
        </div>
        <h1 className="text-2xl font-bold text-[#071F49]">
          {locale === "ar" ? "أنت غير متصل بالإنترنت حاليًا" : "You Are Currently Offline"}
        </h1>
        <p className="text-sm leading-relaxed text-[#17243A]/75">
          {locale === "ar"
            ? "يمكنك متابعة استعراض الصفحات المحفوظة مؤقتًا، أو إعادة المحاولة عند عودة الاتصال."
            : "You can continue viewing cached public sections or retry once your connection is restored."}
        </p>
        <div className="flex justify-center gap-3">
          <Button onClick={() => window.location.reload()}>
            {locale === "ar" ? "إعادة المحاولة" : "Retry"}
          </Button>
          <Link href="/">
            <Button variant="secondary">{locale === "ar" ? "الرئيسية" : "Home"}</Button>
          </Link>
        </div>
      </GlassCard>
    </div>
  );
}
