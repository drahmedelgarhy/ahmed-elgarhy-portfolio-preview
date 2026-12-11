"use client";

import React from "react";
import { useLocale } from "@/i18n/LocaleContext";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";

export default function TermsPage() {
  const { locale, dict } = useLocale();

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeader
        as="h1"
        eyebrow="ahmedelgarhy.com"
        title={dict.common.terms}
        subtitle={
          locale === "ar"
            ? "الشروط المهنية لاستخدام المنصة وبوابة العملاء"
            : "Professional Terms governing use of the Ecosystem & Client Portal"
        }
      />

      <GlassCard strong className="space-y-5 text-sm leading-relaxed text-[#17243A]/85 sm:text-base">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#071F49]">
            {locale === "ar" ? "1. الملكية الفكرية والهوية" : "1. Intellectual Property & Brand Identity"}
          </h2>
          <p>
            {locale === "ar"
              ? "جميع المواد المكتوبة والهويات البصرية وشعار AE الرسمي والمحتوى المعرفي في ahmedelgarhy.com مملوكة حصريًا لأحمد الجارحي ولا يجوز إعادة نشرها أو استخدامها تجاريًا دون إذن خطي."
              : "All authored articles, brand visuals, the official AE logo, and intellectual assets on ahmedelgarhy.com belong exclusively to Ahmed Elgarhy."}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#071F49]">
            {locale === "ar" ? "2. استخدام بوابة العملاء" : "2. Client Portal Conduct"}
          </h2>
          <p>
            {locale === "ar"
              ? "يلتزم المستخدم برفع الملفات المصرح بها فقط، وعدم محاولة الوصول لبيانات مستخدمين آخرين أو استخدام المنصة لإرسال محتوى غير مرغوب أو ضار."
              : "Portal users agree to upload only authorized documents and never attempt unauthorized access or automated spam submissions."}
          </p>
        </section>
      </GlassCard>
    </div>
  );
}
