"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Send } from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { useAuth } from "@/lib/firebase/auth-context";
import { createClientOpportunity } from "@/lib/firebase/firestore-service";
import type { OpportunityType } from "@/types/ecosystem";
import { Button } from "@/components/ui/Button";
import { FileUploader } from "@/components/ui/FileUploader";
import { GlassCard } from "@/components/ui/GlassCard";
import { useToast } from "@/components/ui/ToastProvider";

const TYPES: OpportunityType[] = [
  "marketing_project",
  "real_estate_collaboration",
  "media_buying",
  "software_development",
  "design_request",
  "job_opportunity",
  "training_request",
  "business_partnership",
  "consultation",
  "other",
];

export default function NewPortalRequestPage() {
  const router = useRouter();
  const { locale, dict } = useLocale();
  const { user, profile } = useAuth();
  const { showToast } = useToast();

  const [type, setType] = useState<OpportunityType>("marketing_project");
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState(profile?.company || "");
  const [budgetOrSalary, setBudgetOrSalary] = useState("");
  const [timeline, setTimeline] = useState("");
  const [description, setDescription] = useState("");
  const [attachmentUrls, setAttachmentUrls] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSubmitting(true);
    try {
      await createClientOpportunity({
        clientId: user.uid,
        clientName: profile?.displayName || user.displayName || user.email || "Client",
        clientEmail: user.email || "",
        company,
        type,
        title,
        description,
        budgetOrSalary,
        timeline,
        attachmentUrls,
      });
      showToast(
        locale === "ar"
          ? "تم إرسال الطلب وفتح قناة محادثة مباشرة له."
          : "Request created and conversation thread opened.",
        "success"
      );
      router.push("/portal/requests");
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : "Failed to submit request.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 pb-20 lg:pb-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#071F49]">{dict.portal.newRequest}</h1>
        <p className="text-sm text-[#6682AA]">{dict.portal.onlyYourData}</p>
      </div>

      <GlassCard strong className="p-6 sm:p-8">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="mb-2 block text-xs font-bold text-[#071F49]">
              {locale === "ar" ? "نوع الفرصة / الطلب" : "Opportunity / Request Type"}
            </label>
            <div className="flex flex-wrap gap-2">
              {TYPES.map((t) => (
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
                  {dict.opportunityTypes[t]}
                </button>
              ))}
            </div>
          </div>

          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={
              locale === "ar"
                ? "عنوان الطلب أو المشروع..."
                : "Request or Project Title..."
            }
            className="w-full rounded-xl border border-[#DCE2EA] bg-white px-4 py-3 text-sm outline-none focus:border-[#071F49]"
          />

          <div className="grid gap-4 sm:grid-cols-3">
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder={dict.auth.company}
              className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-3 text-sm outline-none focus:border-[#071F49]"
            />
            <input
              type="text"
              value={budgetOrSalary}
              onChange={(e) => setBudgetOrSalary(e.target.value)}
              placeholder={
                locale === "ar"
                  ? "الميزانية / العرض المالي (اختياري)"
                  : "Budget / Compensation (Optional)"
              }
              className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-3 text-sm outline-none focus:border-[#071F49]"
            />
            <input
              type="text"
              value={timeline}
              onChange={(e) => setTimeline(e.target.value)}
              placeholder={
                locale === "ar"
                  ? "الجدول الزمني المتوقع (اختياري)"
                  : "Target Timeline (Optional)"
              }
              className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-3 text-sm outline-none focus:border-[#071F49]"
            />
          </div>

          <textarea
            required
            rows={5}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder={
              locale === "ar"
                ? "اشرح الأهداف والتفاصيل والمتطلبات بدقة..."
                : "Describe objectives, requirements, and context..."
            }
            className="w-full rounded-xl border border-[#DCE2EA] bg-white px-4 py-3 text-sm outline-none focus:border-[#071F49]"
          />

          <div className="space-y-2">
            <FileUploader
              folder="client-uploads"
              visibility="private"
              relatedCollection="opportunities"
              label={
                locale === "ar"
                  ? "رفع ملف داعم (ملف تعريف، سيرة ذاتية، RFP، أو صورة)"
                  : "Upload Supporting File (Brief, CV, RFP, or Image)"
              }
              onUploaded={(att) => setAttachmentUrls((prev) => [...prev, att.downloadUrl])}
            />
            {attachmentUrls.length > 0 && (
              <p className="text-xs font-semibold text-emerald-700">
                {attachmentUrls.length}{" "}
                {locale === "ar" ? "ملف مرفق بنجاح" : "file(s) attached"}
              </p>
            )}
          </div>

          <Button type="submit" size="lg" loading={submitting}>
            <Send className="h-4 w-4" />
            <span>{dict.common.submit}</span>
          </Button>
        </form>
      </GlassCard>
    </div>
  );
}
