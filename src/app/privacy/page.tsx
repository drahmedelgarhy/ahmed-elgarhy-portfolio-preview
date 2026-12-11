"use client";

import React from "react";
import { useLocale } from "@/i18n/LocaleContext";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";

export default function PrivacyPage() {
  const { locale, dict } = useLocale();

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeader
        as="h1"
        eyebrow="ahmedelgarhy.com"
        title={dict.common.privacy}
        subtitle={
          locale === "ar"
            ? "حوكمة البيانات وحماية الخصوصية في المنصة وبوابة العملاء"
            : "Data Governance & Privacy Protection across the Ecosystem & Client Portal"
        }
      />

      <GlassCard strong className="space-y-5 text-sm leading-relaxed text-[#17243A]/85 sm:text-base">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#071F49]">
            {locale === "ar" ? "1. البيانات التي يتم جمعها" : "1. Data We Collect"}
          </h2>
          <p>
            {locale === "ar"
              ? "نجمع فقط البيانات التي تقدمها طواعية عند التسجيل في بوابة العملاء أو إرسال نموذج التواصل (الاسم، البريد الإلكتروني، الشركة، تفاصيل الطلب، والملفات المرفقة)، بالإضافة إلى مؤشرات زيارة مجهولة الهوية."
              : "We collect only information you voluntarily submit via the Client Portal or Contact intake (name, email, organization, request details, and uploaded files) plus anonymized page telemetry."}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#071F49]">
            {locale === "ar" ? "2. عزل البيانات وأمان Firebase" : "2. Isolation & Security"}
          </h2>
          <p>
            {locale === "ar"
              ? "يتم تطبيق قواعد أمان صارمة على Cloud Firestore وFirebase Storage بحيث لا يرى كل عميل إلا طلباته ورسائله وملفاته فقط. لا يتم مشاركة بيانات العملاء مع أي طرف ثالث ولا عرضها في الصفحات العامة."
              : "Strict Cloud Firestore and Firebase Storage Security Rules ensure each authenticated client can read and access only their own requests, conversations, and files."}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#071F49]">
            {locale === "ar" ? "3. إدارة البيانات وحذف الحساب" : "3. Personal Data & Account Deletion"}
          </h2>
          <p>
            {locale === "ar"
              ? "يمكنك من داخل صفحة الملف الشخصي في بوابة العملاء تصدير نسخة من بياناتك أو تقديم طلب رسمي لحذف الحساب والبيانات المرتبطة به."
              : "Inside your Client Portal Profile page, you can export your personal data summary or submit an official Account Deletion Request at any time."}
          </p>
        </section>
      </GlassCard>
    </div>
  );
}
