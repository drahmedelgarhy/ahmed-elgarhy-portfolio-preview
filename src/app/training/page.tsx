"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, GraduationCap, Send } from "lucide-react";
import { DEFAULT_TRAINING_PROGRAMS } from "@/data/verified-content";
import { useLocale } from "@/i18n/LocaleContext";
import { useAuth } from "@/lib/firebase/auth-context";
import { getPublishedTraining, submitPublicInquiry } from "@/lib/firebase/firestore-service";
import type { TrainingProgram } from "@/types/ecosystem";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useToast } from "@/components/ui/ToastProvider";

export default function TrainingPage() {
  const { locale, dict, tText, tList } = useLocale();
  const { user } = useAuth();
  const { showToast } = useToast();
  const [programs, setPrograms] = useState<TrainingProgram[]>(DEFAULT_TRAINING_PROGRAMS);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [topic, setTopic] = useState("");
  const [details, setDetails] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    getPublishedTraining().then(setPrograms).catch(() => undefined);
  }, []);

  const handleRequestSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) {
      showToast(
        locale === "ar" ? "يرجى الموافقة على سياسة الخصوصية أولًا." : "Please accept the privacy policy first.",
        "error"
      );
      return;
    }

    setSubmitting(true);
    try {
      await submitPublicInquiry({
        type: "training",
        name,
        email,
        company,
        subject: topic || (locale === "ar" ? "طلب تدريب خاص / ورشة عمل" : "Private Training / Workshop Request"),
        message: details,
        locale,
        consentAccepted: true,
        honeypot: "",
        userId: user?.uid || null,
      });
      showToast(
        locale === "ar"
          ? "تم إرسال طلب التدريب بنجاح، وسيتم الرد عليك عبر لوحة التحكم."
          : "Training request submitted successfully.",
        "success"
      );
      setName("");
      setEmail("");
      setCompany("");
      setTopic("");
      setDetails("");
      setConsent(false);
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : "Failed to submit request.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeader
        as="h1"
        eyebrow={dict.home.trainingEyebrow}
        title={dict.nav.training}
        subtitle={
          locale === "ar"
            ? "مدرب محترف معتمد (TOT) وممارس Life Coaching — تقديم دورات تدريبية داخل الأكاديمية الدولية للتدريب والتطوير وكورسات متخصصة في التسويق."
            : "Certified TOT Trainer & Life Coach delivering practical courses inside the International Academy for Training and Development alongside specialized marketing programs."
        }
      />

      <div className="grid gap-6 md:grid-cols-2">
        {programs.map((prog) => (
          <GlassCard key={prog.id} strong className="space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <Badge variant="navy">{tText(prog.category)}</Badge>
                <h2 className="text-xl font-bold text-[#071F49]">{tText(prog.title)}</h2>
                <p className="text-sm font-semibold text-[#6682AA]">{tText(prog.institution)}</p>
              </div>
              <GraduationCap className="h-7 w-7 shrink-0 text-[#071F49]" />
            </div>

            <p className="text-sm leading-relaxed text-[#17243A]/85">{tText(prog.description)}</p>

            <div className="flex flex-wrap gap-2 text-xs">
              <Badge variant="silver">{tText(prog.format)}</Badge>
              <Badge variant="blue">{tText(prog.duration)}</Badge>
            </div>

            <ul className="space-y-2 border-t border-[#DCE2EA] pt-4">
              {tList(prog.topics).map((line, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-[#17243A]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#071F49]" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </GlassCard>
        ))}
      </div>

      {/* Private Workshop / Training Request Form */}
      <GlassCard strong className="p-6 sm:p-10">
        <div className="mb-6 space-y-2">
          <h2 className="text-2xl font-bold text-[#071F49]">
            {locale === "ar" ? "طلب تدريب خاص أو ورشة عمل" : "Request Private Training or Workshop"}
          </h2>
          <p className="text-sm text-[#17243A]/75">
            {locale === "ar"
              ? "أرسل تفاصيل الاحتياج التدريبي لفريقك أو مؤسستك أو للأكاديميات، وسيصلك الرد مباشرة."
              : "Share your team or institution's training objectives to receive a customized curriculum proposal."}
          </p>
        </div>

        <form onSubmit={handleRequestSubmit} className="grid gap-4 sm:grid-cols-2">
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
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder={dict.auth.company}
            className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-3 text-sm outline-none focus:border-[#071F49]"
          />
          <input
            type="text"
            required
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder={
              locale === "ar"
                ? "موضوع التدريب أو الورشة المطلوبة"
                : "Requested Training Topic / Workshop"
            }
            className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-3 text-sm outline-none focus:border-[#071F49]"
          />
          <textarea
            required
            rows={4}
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder={
              locale === "ar"
                ? "عدد المتدربين المتوقع، الأهداف، والموعد المفضل..."
                : "Expected attendees, learning goals, and preferred schedule..."
            }
            className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-3 text-sm outline-none focus:border-[#071F49] sm:col-span-2"
          />

          <label className="flex items-start gap-2.5 text-xs text-[#17243A]/85 sm:col-span-2 cursor-pointer">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-[#071F49]"
            />
            <span>{dict.common.consentLabel}</span>
          </label>

          <div className="sm:col-span-2">
            <Button type="submit" loading={submitting} size="lg">
              <Send className="h-4 w-4" />
              <span>{locale === "ar" ? "إرسال طلب التدريب" : "Submit Training Request"}</span>
            </Button>
          </div>
        </form>
      </GlassCard>
    </div>
  );
}
