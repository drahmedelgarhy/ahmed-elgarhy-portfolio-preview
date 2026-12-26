"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Lock, Mail, Send, ShieldCheck } from "lucide-react";
import { DEFAULT_SITE_SETTINGS } from "@/data/verified-content";
import { useLocale } from "@/i18n/LocaleContext";
import { useAuth } from "@/lib/firebase/auth-context";
import {
  getPublicSettings,
  submitPublicInquiry,
  trackAnalyticsEvent,
} from "@/lib/firebase/firestore-service";
import { formatAttributionSummary, trackLeadConversion } from "@/lib/analytics/tracking";
import type { AttachmentRecord, InquiryType, SiteSettings } from "@/types/ecosystem";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FileUploader } from "@/components/ui/FileUploader";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useToast } from "@/components/ui/ToastProvider";
import { SocialChannels } from "@/components/social/SocialChannels";

const INQUIRY_TYPES: InquiryType[] = [
  "message",
  "job",
  "collaboration",
  "service",
  "consultation",
  "training",
  "partnership",
];

function ContactFormInner() {
  const searchParams = useSearchParams();
  const { locale, dict, tText } = useLocale();
  const { user, profile } = useAuth();
  const { showToast } = useToast();

  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [type, setType] = useState<InquiryType>("message");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [subject, setSubject] = useState("");
  const [desiredRole, setDesiredRole] = useState("");
  const [budgetOrValue, setBudgetOrValue] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [consent, setConsent] = useState(false);
  const [attachment, setAttachment] = useState<AttachmentRecord | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  useEffect(() => {
    getPublicSettings().then(setSettings).catch(() => undefined);
    const qType = searchParams?.get("type") as InquiryType | null;
    if (qType && INQUIRY_TYPES.includes(qType)) {
      setType(qType);
    }
    const qSub = searchParams?.get("subject");
    if (qSub) setSubject(qSub);
  }, [searchParams]);

  useEffect(() => {
    if (user) {
      setName((prev) => prev || profile?.displayName || user.displayName || "");
      setEmail((prev) => prev || user.email || "");
      setPhone((prev) => prev || profile?.phone || "");
      setCompany((prev) => prev || profile?.company || "");
    }
  }, [user, profile]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) {
      showToast(
        locale === "ar"
          ? "يرجى الموافقة على سياسة الخصوصية قبل الإرسال."
          : "Please accept the privacy consent first.",
        "error"
      );
      return;
    }

    setSubmitting(true);
    try {
      const attributionSummary = formatAttributionSummary();
      const enrichedMessage = attributionSummary
        ? `${message.trim()}\n\n---\n${attributionSummary}`
        : message;

      const id = await submitPublicInquiry({
        type,
        name,
        email,
        phone,
        company,
        subject,
        message: enrichedMessage,
        desiredRole,
        budgetOrValue,
        attachmentUrl: attachment?.downloadUrl || "",
        attachmentName: attachment?.name || "",
        locale,
        consentAccepted: true,
        honeypot,
        userId: user?.uid || null,
      });

      trackAnalyticsEvent("/contact", locale, "inquiry_submit").catch(() => undefined);
      trackLeadConversion({
        serviceSlug: type,
        serviceName: subject || type,
        email,
        phone,
        locale,
        source: "contact_page",
      });
      setSubmittedId(id);
      showToast(
        locale === "ar"
          ? "تم استلام رسالتك بنجاح في مركز التحكم."
          : "Your request was received successfully.",
        "success"
      );
      setSubject("");
      setMessage("");
      setAttachment(null);
      setConsent(false);
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : "Failed to submit.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeader
        as="h1"
        eyebrow={locale === "ar" ? "التواصل وطلبات الأعمال" : "Direct Contact & Inquiries"}
        title={dict.nav.contact}
        subtitle={
          locale === "ar"
            ? "اختر نوع الطلب المناسب (رسالة، توظيف، تعاون تجاري، خدمة، استشارة، تدريب، شراكة) ليصل مباشرة إلى مركز التحكم."
            : "Select your inquiry type so your message routes directly into the executive Control Center."
        }
      />

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-4">
          <GlassCard strong className="space-y-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#071F49] text-white">
              <Mail className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-bold text-[#071F49]">
              {locale === "ar" ? "قنوات التواصل الرسمية" : "Official Channels"}
            </h2>
            <p className="text-sm leading-relaxed text-[#17243A]/75">
              {locale === "ar"
                ? "تواصل مباشرة عبر قنوات السوشيال ميديا الرسمية أو أرسل طلبك عبر النموذج ليصل إلى مركز التحكم."
                : "Connect directly via official social channels or send your inquiry through the form into the executive Control Center."}
            </p>
            {settings.contactEmail && (
              <p className="text-sm font-semibold text-[#071F49]">{settings.contactEmail}</p>
            )}
            {settings.contactPhone && (
              <p className="text-sm font-semibold text-[#071F49]">{settings.contactPhone}</p>
            )}
            <SocialChannels settings={settings} locale={locale} variant="cards" />
            {settings.location && (
              <Badge variant="silver">{tText(settings.location)}</Badge>
            )}
          </GlassCard>

          <GlassCard className="space-y-3">
            <div className="flex items-center gap-2 text-[#071F49]">
              <ShieldCheck className="h-5 w-5" />
              <h3 className="font-bold">
                {locale === "ar" ? "هل تفضل متابعة الطلب لحظيًا؟" : "Need Real-Time Tracking?"}
              </h3>
            </div>
            <p className="text-xs leading-relaxed text-[#17243A]/75">
              {locale === "ar"
                ? "عبر بوابة العملاء يمكنك إرسال طلبك، إرفاق الملفات السرية بأمان، متابعة حالة الطلب، والمراسلة المباشرة."
                : "Inside the Client & Opportunity Portal you can attach confidential files, track status stages, and chat directly."}
            </p>
            <Link href={user ? "/portal/requests/new" : "/auth/login"}>
              <Button size="sm" variant="secondary" className="w-full">
                {user ? dict.portal.newRequest : dict.nav.portal}
              </Button>
            </Link>
          </GlassCard>
        </div>

        <GlassCard strong className="lg:col-span-8 p-6 sm:p-8">
          {submittedId ? (
            <div className="space-y-4 py-8 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
              <h2 className="text-2xl font-bold text-[#071F49]">
                {locale === "ar" ? "تم استلام طلبك بنجاح" : "Request Received"}
              </h2>
              <p className="text-sm text-[#17243A]/75">
                {locale === "ar"
                  ? `المرجع: ${submittedId}`
                  : `Reference ID: ${submittedId}`}
              </p>
              <div className="flex justify-center gap-3 pt-2">
                <Button onClick={() => setSubmittedId(null)}>
                  {locale === "ar" ? "إرسال طلب آخر" : "Send Another Inquiry"}
                </Button>
                <Link href="/portal">
                  <Button variant="secondary">{dict.nav.portal}</Button>
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Type selector */}
              <div>
                <label className="mb-2 block text-xs font-bold text-[#071F49]">
                  {locale === "ar" ? "نوع الطلب" : "Request Type"}
                </label>
                <div className="flex flex-wrap gap-2">
                  {INQUIRY_TYPES.map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setType(t)}
                      className={`min-h-9 rounded-xl border px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                        type === t
                          ? "border-[#071F49] bg-[#071F49] text-white"
                          : "border-[#DCE2EA] bg-white text-[#17243A]"
                      }`}
                    >
                      {dict.inquiryTypes[t]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Honeypot anti-spam field */}
              <input
                type="text"
                name="website_url_hidden"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={dict.auth.fullName}
                  className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-3 text-sm outline-none focus:border-[#071F49]"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={dict.auth.email}
                  className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-3 text-sm outline-none focus:border-[#071F49]"
                />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={dict.auth.phone}
                  className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-3 text-sm outline-none focus:border-[#071F49]"
                />
                <input
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder={dict.auth.company}
                  className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-3 text-sm outline-none focus:border-[#071F49]"
                />
              </div>

              {type === "job" && (
                <input
                  type="text"
                  value={desiredRole}
                  onChange={(e) => setDesiredRole(e.target.value)}
                  placeholder={
                    locale === "ar" ? "المسمى الوظيفي المطلوب" : "Target Role / Position"
                  }
                  className="w-full rounded-xl border border-[#DCE2EA] bg-white px-4 py-3 text-sm outline-none focus:border-[#071F49]"
                />
              )}

              {(type === "collaboration" || type === "service" || type === "partnership") && (
                <input
                  type="text"
                  value={budgetOrValue}
                  onChange={(e) => setBudgetOrValue(e.target.value)}
                  placeholder={
                    locale === "ar"
                      ? "الميزانية التقديرية أو حجم المشروع (اختياري)"
                      : "Estimated Budget / Project Scope (Optional)"
                  }
                  className="w-full rounded-xl border border-[#DCE2EA] bg-white px-4 py-3 text-sm outline-none focus:border-[#071F49]"
                />
              )}

              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder={locale === "ar" ? "موضوع الرسالة" : "Subject"}
                className="w-full rounded-xl border border-[#DCE2EA] bg-white px-4 py-3 text-sm outline-none focus:border-[#071F49]"
              />

              <textarea
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  locale === "ar" ? "تفاصيل الطلب أو الرسالة..." : "Message or project details..."
                }
                className="w-full rounded-xl border border-[#DCE2EA] bg-white px-4 py-3 text-sm outline-none focus:border-[#071F49]"
              />

              {/* Authenticated Secure File Attachment */}
              {user ? (
                <div className="space-y-2">
                  <FileUploader
                    folder="client-uploads"
                    visibility="private"
                    label={
                      locale === "ar"
                        ? "إرفاق ملف (PDF، صورة، Word — حد أقصى 10MB)"
                        : "Attach File (PDF, Image, Word — max 10MB)"
                    }
                    onUploaded={setAttachment}
                  />
                </div>
              ) : (
                <div className="flex items-center justify-between gap-3 rounded-xl border border-[#DCE2EA] bg-[#F7F8FA] p-3 text-xs text-[#17243A]/80">
                  <span className="inline-flex items-center gap-2">
                    <Lock className="h-4 w-4 shrink-0 text-[#6682AA]" />
                    {locale === "ar"
                      ? "لحماية خصوصية الملفات، سجّل الدخول لإرفاق مستندات أو سير ذاتية بأمان."
                      : "Sign in to upload documents or briefs with strict per-user privacy."}
                  </span>
                  <Link href="/auth/login" className="shrink-0 font-bold text-[#071F49] underline">
                    {dict.nav.signIn}
                  </Link>
                </div>
              )}

              <label className="flex items-start gap-2.5 text-xs text-[#17243A]/85 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#071F49]"
                />
                <span>{dict.common.consentLabel}</span>
              </label>

              <Button type="submit" loading={submitting} size="lg" className="w-full sm:w-auto">
                <Send className="h-4 w-4" />
                <span>{dict.common.submit}</span>
              </Button>
            </form>
          )}
        </GlassCard>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-6xl p-12 text-center">Loading...</div>}>
      <ContactFormInner />
    </Suspense>
  );
}
