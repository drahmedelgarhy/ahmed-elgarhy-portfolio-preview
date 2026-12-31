"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Capacitor } from "@capacitor/core";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Bookmark,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Clapperboard,
  Clock,
  Copy,
  Download,
  ExternalLink,
  Eye,
  Layers,
  Lock,
  Play,
  Radio,
  ShieldCheck,
  Smartphone,
  Terminal,
  Tv,
  X,
} from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { withBasePath } from "@/lib/base-path";
import {
  getCategoryById,
  type CourseAccessTier,
  type CourseDetail,
  type CourseLesson,
} from "@/data/courses";
import {
  isDirectVideoUrl,
  normalizeCourseVideoUrl,
  submitPublicInquiry,
  subscribePublishedCourses,
} from "@/lib/firebase/firestore-service";
import { getCourseRealMetrics, hasRealVideo } from "@/lib/courses/course-metrics";
import { trackLeadConversion, trackWhatsAppClick } from "@/lib/analytics/tracking";
import { cn } from "@/lib/utils";

type PreviewMode = "web" | "app_free" | "vip";

const WHATSAPP_URL = "https://wa.me/mrelgarhy";
const FACEBOOK_URL = "https://www.facebook.com/Dr.Ahmed.Elgarhy";

function isLessonUnlocked(access: CourseAccessTier, mode: PreviewMode): boolean {
  if (access === "web_free") return true;
  if (access === "app_free") return mode === "app_free" || mode === "vip";
  return mode === "vip";
}

export function CourseDetailClient({
  course,
  relatedCourses,
}: {
  course: CourseDetail;
  relatedCourses: CourseDetail[];
}) {
  const { locale, dir } = useLocale();
  const isAr = locale === "ar";
  const DirectionalArrow = isAr ? ArrowLeft : ArrowRight;
  const category = getCategoryById(course.categoryId);

  const completedKey = `ae_course_done_${course.slug}_v1`;
  const bookmarkKey = `ae_course_bm_${course.slug}_v1`;
  const checklistKey = `ae_course_chk_${course.slug}_v1`;

  // Deterministic initial state for SSR to prevent React #418 hydration mismatches
  const [liveCourse, setLiveCourse] = useState<CourseDetail>(course);
  const [isNativeRuntime, setIsNativeRuntime] = useState(false);
  const [viewMode, setViewMode] = useState<PreviewMode>("web");
  const [activeLessonId, setActiveLessonId] = useState<string>(course.lessons[0]?.id || "");
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [checkedTools, setCheckedTools] = useState<Record<string, boolean>>({});
  const [copiedPromptId, setCopiedPromptId] = useState<string | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);
  const [vipModalOpen, setVipModalOpen] = useState(false);
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");

  // Early-access registration state
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regDevice, setRegDevice] = useState<"android" | "ios" | "both">("both");
  const [regConsent, setRegConsent] = useState(true);
  const [regSubmitting, setRegSubmitting] = useState(false);
  const [regError, setRegError] = useState("");
  const [regSuccess, setRegSuccess] = useState(false);

  useEffect(() => {
    try {
      if (Capacitor.isNativePlatform()) {
        setIsNativeRuntime(true);
        setViewMode("app_free");
      }
    } catch {
      // Safe web fallback
    }

    try {
      const savedDone = window.localStorage.getItem(completedKey);
      if (savedDone) setCompletedIds(JSON.parse(savedDone) as string[]);

      const savedBm = window.localStorage.getItem(bookmarkKey);
      if (savedBm) setBookmarkedIds(JSON.parse(savedBm) as string[]);

      const savedChk = window.localStorage.getItem(checklistKey);
      if (savedChk) setCheckedTools(JSON.parse(savedChk) as Record<string, boolean>);
    } catch {
      // Ignore storage access restrictions
    }
  }, [completedKey, bookmarkKey, checklistKey]);

  useEffect(() => {
    const unsub = subscribePublishedCourses((all) => {
      const updated = all.find((c) => c.slug === course.slug);
      if (updated) setLiveCourse(updated);
    });
    return () => unsub();
  }, [course.slug]);

  const realMetrics = useMemo(() => getCourseRealMetrics(liveCourse), [liveCourse]);

  const activeLesson: CourseLesson = useMemo(() => {
    return liveCourse.lessons.find((l) => l.id === activeLessonId) || liveCourse.lessons[0];
  }, [liveCourse.lessons, activeLessonId]);

  const activeUnlocked = activeLesson ? isLessonUnlocked(activeLesson.access, viewMode) : false;
  const activeCompleted = activeLesson ? completedIds.includes(activeLesson.id) : false;
  const activeBookmarked = activeLesson ? bookmarkedIds.includes(activeLesson.id) : false;
  const progressPercent = liveCourse.lessons.length
    ? Math.round((completedIds.length / liveCourse.lessons.length) * 100)
    : 0;

  const toggleCompleted = (lessonId: string) => {
    setCompletedIds((prev) => {
      const next = prev.includes(lessonId)
        ? prev.filter((id) => id !== lessonId)
        : [...prev, lessonId];
      try {
        window.localStorage.setItem(completedKey, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const toggleBookmark = (lessonId: string) => {
    setBookmarkedIds((prev) => {
      const next = prev.includes(lessonId)
        ? prev.filter((id) => id !== lessonId)
        : [...prev, lessonId];
      try {
        window.localStorage.setItem(bookmarkKey, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const toggleChecklistItem = (key: string) => {
    setCheckedTools((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      try {
        window.localStorage.setItem(checklistKey, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const handleCopyPrompt = async (promptId: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
    }
    setCopiedPromptId(promptId);
    window.setTimeout(() => {
      setCopiedPromptId((curr) => (curr === promptId ? null : curr));
    }, 2200);
  };

  const scrollToWaitlist = () => {
    document.getElementById("course-waitlist")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleWaitlistSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegError("");

    if (!regName.trim() || !regEmail.trim()) {
      setRegError(
        isAr
          ? "يرجى إدخال الاسم والبريد الإلكتروني لإرسال رابط التطبيق."
          : "Please enter your name and email address."
      );
      return;
    }
    if (!regConsent) {
      setRegError(
        isAr
          ? "يرجى الموافقة على إشعار الإطلاق وسياسة الخصوصية."
          : "Please accept the launch notification consent."
      );
      return;
    }

    setRegSubmitting(true);
    try {
      await submitPublicInquiry({
        type: "training",
        name: regName.trim(),
        email: regEmail.trim(),
        phone: regPhone.trim(),
        subject: `Course App Waitlist: ${course.slug} (${regDevice.toUpperCase()})`,
        message: `Requested app access for course "${course.title.en}" (${course.slug}). Device: ${regDevice}. Mode: ${viewMode}.`,
        desiredRole: `device:${regDevice}`,
        budgetOrValue: "app_free_or_vip_0.99",
        locale,
        consentAccepted: true,
      });

      trackLeadConversion({
        serviceSlug: `course-${course.slug}`,
        serviceName: course.title.en,
        packageName: regDevice,
        email: regEmail.trim(),
        phone: regPhone.trim(),
        locale,
        source: "course_detail_waitlist",
      });

      setRegSuccess(true);
      setRegName("");
      setRegEmail("");
      setRegPhone("");
    } catch (err) {
      setRegError(
        err instanceof Error
          ? err.message
          : isAr
            ? "تعذر تسجيل الطلب حالياً. حاول مرة أخرى أو تواصل عبر واتساب."
            : "Unable to submit right now. Please retry or contact us via WhatsApp."
      );
    } finally {
      setRegSubmitting(false);
    }
  };

  const getAccessLabel = (access: CourseAccessTier) => {
    if (access === "web_free") return isAr ? "مفتوح على الويب" : "Open on Web";
    if (access === "app_free") return isAr ? "مجاني داخل التطبيق" : "App-Exclusive Free";
    return isAr ? "VIP · $0.99/شهرياً" : "VIP · $0.99/mo";
  };

  return (
    <div dir={dir} className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 lg:px-8">
      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#4A6284]">
        <Link href="/" className="hover:text-[#071F49]">
          {isAr ? "الرئيسية" : "Home"}
        </Link>
        <span aria-hidden="true">/</span>
        <Link href="/courses" className="hover:text-[#071F49]">
          {isAr ? "الكورسات" : "Courses"}
        </Link>
        {category && (
          <>
            <span aria-hidden="true">/</span>
            <span>{isAr ? category.title.ar : category.title.en}</span>
          </>
        )}
        <span aria-hidden="true">/</span>
        <span className="text-[#071F49]">
          {isAr ? course.shortTitle.ar : course.shortTitle.en}
        </span>
      </nav>

      {/* Executive Course Hero */}
      <section className="rounded-3xl border border-[#C8D4E6] border-t-[4px] border-t-[#071F49] bg-white p-6 shadow-[0_6px_0_-1px_#DCE5F2,0_22px_48px_-22px_rgba(7,31,73,0.2)] sm:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-5 lg:col-span-9">
            <div className="flex flex-wrap items-center gap-4">
              <div className="relative flex h-16 w-16 shrink-0 items-center justify-center sm:h-20 sm:w-20">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-1 rounded-full border border-[#C6D3E6]/70"
                />
                <img
                  src={withBasePath(course.iconSrc)}
                  alt={isAr ? course.shortTitle.ar : course.shortTitle.en}
                  className="relative z-10 h-14 w-14 object-contain drop-shadow-[0_10px_16px_rgba(7,31,73,0.22)] sm:h-16 sm:w-16"
                />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#4A6284]">
                  {category ? (isAr ? category.title.ar : category.title.en) : ""}
                </p>
                <p className="mt-1 text-xs font-semibold text-[#071F49]">
                  {isAr ? course.accessBadge.ar : course.accessBadge.en}
                </p>
              </div>
            </div>

            <h1 className="font-[family-name:var(--font-arabic-display)] text-2xl font-black leading-tight text-[#071F49] sm:text-4xl">
              {isAr ? course.title.ar : course.title.en}
            </h1>

            <p className="max-w-3xl text-sm leading-relaxed text-[#253652]/85 sm:text-base">
              {isAr ? course.summary.ar : course.summary.en}
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[#DCE4F0] pt-4 text-xs font-bold text-[#071F49]">
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="h-4 w-4 text-[#4A6284]" />
                {realMetrics.isLive
                  ? `${realMetrics.uploadedVideoCount} ${isAr ? "فيديو متاح الآن" : "video(s) live"}`
                  : `${liveCourse.lessons.length} ${isAr ? "دروس في الخطة" : "planned lessons"}`}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#4A6284]" />
                {realMetrics.isLive
                  ? isAr
                    ? realMetrics.durationLabelAr
                    : realMetrics.durationLabelEn
                  : isAr
                    ? "قريباً"
                    : "Coming Soon"}
              </span>
              <span>{isAr ? liveCourse.level.ar : liveCourse.level.en}</span>
            </div>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-3">
            <button
              type="button"
              onClick={() =>
                document.getElementById("lesson-workspace")?.scrollIntoView({ behavior: "smooth" })
              }
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#071F49] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0A2858]"
            >
              <Play className="h-4 w-4" />
              <span>{isAr ? "ابدأ الدرس الأول مجاناً" : "Start Lesson 1 Free"}</span>
            </button>
            <button
              type="button"
              onClick={scrollToWaitlist}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#C8D4E6] bg-[#F7F9FC] px-5 py-3 text-xs font-bold text-[#071F49] transition hover:border-[#071F49]"
            >
              <Smartphone className="h-4 w-4" />
              <span>{isAr ? "إشعار إطلاق التطبيق" : "Get App Launch Alert"}</span>
            </button>
            <Link
              href={`/services/${course.relatedServiceSlug}`}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#DCE2EA] px-4 py-2.5 text-xs font-semibold text-[#4A6284] transition hover:border-[#071F49] hover:text-[#071F49]"
            >
              <span>
                {isAr ? course.relatedServiceLabel.ar : course.relatedServiceLabel.en}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* GEO & AEO Direct Answer Executive Summary Box */}
      <section
        aria-label={isAr ? "ملخص تنفيذي مباشر" : "Quick Direct Answer"}
        className="rounded-3xl border border-[#C8D4E6] bg-[#F7F9FC] p-6 sm:p-8"
      >
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#4A6284]">
          {isAr
            ? "ملخص تنفيذي مباشر — إجابة سريعة"
            : "DIRECT ANSWER · COURSE OVERVIEW"}
        </p>
        <p className="mt-2.5 max-w-4xl text-sm font-medium leading-relaxed text-[#17243A] sm:text-base">
          {isAr ? course.aeoDirectAnswer.ar : course.aeoDirectAnswer.en}
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {course.geoFacts.map((fact, idx) => (
            <div
              key={`${course.slug}-fact-${idx}`}
              className="rounded-2xl border border-[#C8D4E6] bg-white p-4"
            >
              <p className="text-[11px] font-bold text-[#4A6284]">
                {isAr ? fact.label.ar : fact.label.en}
              </p>
              <p className="mt-1 text-sm font-extrabold text-[#071F49]">
                {isAr ? fact.value.ar : fact.value.en}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 border-t border-[#DCE4F0] pt-5">
          <h2 className="text-sm font-black text-[#071F49]">
            {isAr ? "ماذا ستتعلم وتبني عملياً في هذا الكورس؟" : "What You Will Learn & Build"}
          </h2>
          <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {course.teaches.map((item, idx) => (
              <li
                key={`${course.slug}-teach-${idx}`}
                className="flex items-start gap-2.5 text-sm text-[#17243A]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#071F49]" />
                <span>{isAr ? item.ar : item.en}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Interactive Preview Mode Switcher + Scoped Curriculum Workspace */}
      <section id="lesson-workspace" className="space-y-5">
        <div className="flex flex-col gap-3 rounded-2xl border border-[#DCE2EA] bg-white p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#C8D4E6] bg-[#F7F9FC] text-[#071F49]">
              <Eye className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#071F49]">
                {isNativeRuntime
                  ? isAr
                    ? "تم اكتشاف التطبيق الأصلي"
                    : "Native App Runtime Active"
                  : isAr
                    ? "معاينة أوضاع الوصول داخل هذا الكورس"
                    : "Preview Access Modes for This Course"}
              </p>
              <p className="text-[11px] text-[#4A6284]">
                {isAr
                  ? "اختبر بوابة التطبيق وموضع إعلانات AdMob الآمن وتجربة VIP ($0.99)."
                  : "Test the app gate, policy-safe AdMob zone, and VIP ($0.99) experience."}
              </p>
            </div>
          </div>

          <div role="tablist" className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:flex">
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "web"}
              onClick={() => setViewMode("web")}
              className={cn(
                "cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-bold transition whitespace-nowrap",
                viewMode === "web"
                  ? "border-[#071F49] bg-[#071F49] text-white"
                  : "border-[#DCE2EA] bg-[#F7F9FC] text-[#17243A] hover:border-[#6682AA]"
              )}
            >
              {isAr ? "زائر الويب" : "Web Visitor"}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "app_free"}
              onClick={() => setViewMode("app_free")}
              className={cn(
                "cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-bold transition whitespace-nowrap",
                viewMode === "app_free"
                  ? "border-[#071F49] bg-[#071F49] text-white"
                  : "border-[#DCE2EA] bg-[#F7F9FC] text-[#17243A] hover:border-[#6682AA]"
              )}
            >
              {isAr ? "تطبيق الموبايل (مجاني)" : "App Free (Ads)"}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === "vip"}
              onClick={() => setViewMode("vip")}
              className={cn(
                "cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-bold transition whitespace-nowrap",
                viewMode === "vip"
                  ? "border-[#071F49] bg-[#071F49] text-white"
                  : "border-[#DCE2EA] bg-[#F7F9FC] text-[#17243A] hover:border-[#6682AA]"
              )}
            >
              {isAr ? "VIP بدون إعلانات ($0.99)" : "VIP Ad-Free ($0.99)"}
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Active Lesson Stage */}
          <div className="space-y-6 lg:col-span-8">
            {activeLesson && (
              <div className="overflow-hidden rounded-3xl border border-[#C8D4E6] bg-white shadow-[0_14px_40px_-28px_rgba(7,31,73,0.22)]">
                {activeUnlocked ? (
                  activeLesson.videoUrl ? (
                    <div className="aspect-video w-full bg-[#04122B]">
                      {isDirectVideoUrl(activeLesson.videoUrl) ? (
                        <video
                          key={activeLesson.videoUrl}
                          src={activeLesson.videoUrl}
                          poster={
                            activeLesson.videoUrl.startsWith("https://media.ahmedelgarhy.com/") &&
                            /\/ep\d+\.mp4$/i.test(activeLesson.videoUrl)
                              ? activeLesson.videoUrl.replace(/\.mp4$/i, "-poster.jpg")
                              : undefined
                          }
                          controls
                          playsInline
                          preload="metadata"
                          className="h-full w-full bg-[#04122B] object-contain"
                        />
                      ) : (
                        <iframe
                          src={normalizeCourseVideoUrl(activeLesson.videoUrl)}
                          title={isAr ? activeLesson.title.ar : activeLesson.title.en}
                          className="h-full w-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      )}
                    </div>
                  ) : (
                    <div className="relative flex aspect-video w-full flex-col justify-between overflow-hidden bg-[#071F49] p-6 text-white sm:p-8">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -end-16 -top-16 h-64 w-64 rounded-full border border-[#C8D4E6]/15"
                      />
                      <div className="relative flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#C8D4E6]/35 px-3 py-1 text-xs font-semibold text-[#C8D4E6]">
                          <Tv className="h-3.5 w-3.5" />
                          {isAr ? activeLesson.episodeLabel.ar : activeLesson.episodeLabel.en}
                        </span>
                        <span className="text-xs font-semibold text-[#C8D4E6]">
                          {hasRealVideo(activeLesson)
                            ? `${activeLesson.durationMinutes} ${isAr ? "دقيقة" : "min"}`
                            : isAr
                              ? "قريباً"
                              : "Coming Soon"}
                        </span>
                      </div>

                      <div className="relative max-w-2xl space-y-2.5">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C8D4E6]">
                          {isAr
                            ? "جاهز للبث — YouTube / Bunny Stream"
                            : "READY TO STREAM — YOUTUBE / BUNNY STREAM"}
                        </p>
                        <h3 className="text-xl font-black leading-snug text-white sm:text-2xl">
                          {isAr ? activeLesson.title.ar : activeLesson.title.en}
                        </h3>
                        <p className="text-xs leading-relaxed text-[#DCE6F4] sm:text-sm">
                          {isAr ? activeLesson.outcome.ar : activeLesson.outcome.en}
                        </p>
                      </div>

                      <div className="relative flex flex-wrap items-center justify-between gap-2 text-xs text-[#C8D4E6]">
                        <span className="inline-flex items-center gap-1.5">
                          <Clapperboard className="h-4 w-4" />
                          {activeLesson.chapters.length}{" "}
                          {isAr ? "محاور تطبيقية" : "chapters"}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#C8D4E6]/30 bg-[#0A2858] px-3 py-1 font-semibold text-white">
                          <Radio className="h-3.5 w-3.5 text-[#C8D4E6]" />
                          {isAr ? "يُضاف البث فور رفع الفيديو" : "Video links upon upload"}
                        </span>
                      </div>
                    </div>
                  )
                ) : (
                  <div className="flex aspect-video w-full flex-col items-center justify-center bg-[#071F49] px-6 py-10 text-center text-white">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#C8D4E6]/40 bg-[#0A2858]">
                      <Lock className="h-6 w-6 text-[#C8D4E6]" />
                    </div>
                    <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#C8D4E6]">
                      {activeLesson.access === "vip_exclusive"
                        ? isAr
                          ? "ماستر كلاس حصري لعضوية VIP"
                          : "VIP MASTERCLASS EXCLUSIVE"
                        : isAr
                          ? "محتوى حصري داخل تطبيق الهاتف"
                          : "APP-EXCLUSIVE FREE LESSON"}
                    </p>
                    <h3 className="mt-2 max-w-xl text-xl font-black leading-snug text-white">
                      {isAr ? activeLesson.title.ar : activeLesson.title.en}
                    </h3>
                    <p className="mt-3 max-w-lg text-xs leading-relaxed text-[#DCE6F4] sm:text-sm">
                      {activeLesson.access === "vip_exclusive"
                        ? isAr
                          ? "متاح مع إزالة الإعلانات نهائياً عبر اشتراك VIP بقيمة $0.99 شهرياً (أو $7.99 سنوياً) داخل App Store و Google Play."
                          : "Unlock with zero ads for $0.99/mo (or $7.99/yr) via App Store & Google Play."
                        : isAr
                          ? "هذا الدرس مجاني 100% لكنه حصري داخل تطبيق أحمد الجارحي (Android و iOS) مع مزامنة تقدمك وويدجت الشاشة الرئيسية."
                          : "100% free exclusively inside the Ahmed Elgarhy iOS & Android app with progress sync."}
                    </p>
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                      {activeLesson.access === "vip_exclusive" ? (
                        <>
                          <button
                            type="button"
                            onClick={() => setVipModalOpen(true)}
                            className="cursor-pointer rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-[#071F49]"
                          >
                            {isAr ? "تفاصيل VIP — $0.99" : "View VIP — $0.99"}
                          </button>
                          <button
                            type="button"
                            onClick={() => setViewMode("vip")}
                            className="cursor-pointer rounded-xl border border-[#C8D4E6]/45 px-5 py-2.5 text-sm font-bold text-white"
                          >
                            {isAr ? "معاينة VIP الآن" : "Preview VIP Now"}
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={scrollToWaitlist}
                            className="cursor-pointer rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-[#071F49]"
                          >
                            {isAr ? "إشعار إطلاق التطبيق" : "Notify Me on Launch"}
                          </button>
                          <button
                            type="button"
                            onClick={() => setViewMode("app_free")}
                            className="cursor-pointer rounded-xl border border-[#C8D4E6]/45 px-5 py-2.5 text-sm font-bold text-white"
                          >
                            {isAr ? "معاينة وضع التطبيق" : "Preview App Mode"}
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                )}

                <div className="border-t border-[#DCE2EA] p-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#4A6284]">
                        <span>{getAccessLabel(activeLesson.access)}</span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {activeLesson.durationMinutes} {isAr ? "دقيقة" : "min"}
                        </span>
                      </div>
                      <h3 className="text-xl font-black text-[#071F49]">
                        {isAr ? activeLesson.title.ar : activeLesson.title.en}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#17243A]/80">
                        {isAr ? activeLesson.summary.ar : activeLesson.summary.en}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleBookmark(activeLesson.id)}
                        className={cn(
                          "inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition",
                          activeBookmarked
                            ? "border-[#071F49] bg-[#071F49] text-white"
                            : "border-[#DCE2EA] bg-[#F7F9FC] text-[#17243A]"
                        )}
                      >
                        <Bookmark className="h-3.5 w-3.5" />
                        <span>
                          {activeBookmarked
                            ? isAr
                              ? "محفوظ"
                              : "Saved"
                            : isAr
                              ? "حفظ"
                              : "Save"}
                        </span>
                      </button>

                      {activeUnlocked && (
                        <button
                          type="button"
                          onClick={() => toggleCompleted(activeLesson.id)}
                          className={cn(
                            "inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition",
                            activeCompleted
                              ? "border-[#071F49] bg-[#071F49] text-white"
                              : "border-[#071F49] bg-white text-[#071F49]"
                          )}
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>
                            {activeCompleted
                              ? isAr
                                ? "مكتمل"
                                : "Done"
                              : isAr
                                ? "علّم كمكتمل"
                                : "Mark Done"}
                          </span>
                        </button>
                      )}
                    </div>
                  </div>

                  {activeLesson.chapters.length > 0 && (
                    <div className="mt-5 border-t border-[#DCE2EA] pt-4">
                      <h4 className="text-sm font-bold text-[#071F49]">
                        {isAr ? "محاور الدرس" : "Lesson Chapters"}
                      </h4>
                      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                        {activeLesson.chapters.map((ch) => (
                          <li
                            key={`${activeLesson.id}-${ch.time}`}
                            className="flex items-start gap-3 rounded-xl border border-[#DCE2EA] bg-[#F7F9FC] px-3.5 py-2.5 text-xs"
                          >
                            <span className="font-mono font-bold text-[#071F49]">{ch.time}</span>
                            <span className="text-[#17243A]/85">
                              {isAr ? ch.label.ar : ch.label.en}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Setup Checklist & Tools */}
            {activeUnlocked &&
              activeLesson &&
              (activeLesson.setupChecklist.length > 0 || activeLesson.tools.length > 0) && (
                <div className="rounded-3xl border border-[#C8D4E6] bg-white p-6">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-lg font-black text-[#071F49]">
                      {isAr ? "الأدوات المجانية وقائمة التطبيق" : "Free Tools & Setup Checklist"}
                    </h4>
                    <Terminal className="h-5 w-5 text-[#4A6284]" />
                  </div>

                  {activeLesson.setupChecklist.length > 0 && (
                    <ul className="mt-4 space-y-2.5">
                      {activeLesson.setupChecklist.map((step, idx) => {
                        const key = `${activeLesson.id}-chk-${idx}`;
                        const checked = Boolean(checkedTools[key]);
                        return (
                          <li key={key}>
                            <button
                              type="button"
                              onClick={() => toggleChecklistItem(key)}
                              className={cn(
                                "flex w-full cursor-pointer items-start gap-3 rounded-xl border px-4 py-3 text-start text-sm transition",
                                checked
                                  ? "border-[#071F49] bg-[#F7F9FC] text-[#071F49]"
                                  : "border-[#DCE2EA] bg-white text-[#17243A]"
                              )}
                            >
                              <span
                                className={cn(
                                  "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border",
                                  checked
                                    ? "border-[#071F49] bg-[#071F49] text-white"
                                    : "border-[#94A7C2] bg-white"
                                )}
                              >
                                {checked && <Check className="h-3.5 w-3.5" />}
                              </span>
                              <span className={cn(checked && "line-through opacity-80")}>
                                {isAr ? step.ar : step.en}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}

                  {activeLesson.tools.length > 0 && (
                    <div className="mt-5 grid gap-3 border-t border-[#DCE2EA] pt-5 sm:grid-cols-2 lg:grid-cols-3">
                      {activeLesson.tools.map((tool) => (
                        <a
                          key={tool.id}
                          href={tool.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex flex-col justify-between rounded-2xl border border-[#DCE2EA] bg-[#F7F9FC] p-3.5 transition hover:border-[#071F49] hover:bg-white"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-sm font-bold text-[#071F49]">{tool.name}</span>
                            <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#4A6284]" />
                          </div>
                          <p className="mt-1 text-xs font-medium text-[#4A6284]">
                            {isAr ? tool.category.ar : tool.category.en}
                          </p>
                          <p className="mt-2 text-[11px] text-[#17243A]/75">
                            {isAr ? tool.freePlanNote.ar : tool.freePlanNote.en}
                          </p>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              )}

            {/* 1-Click Prompt Vault */}
            {activeUnlocked && activeLesson && activeLesson.prompts.length > 0 && (
              <div className="rounded-3xl border border-[#C8D4E6] bg-white p-6">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h4 className="text-lg font-black text-[#071F49]">
                      {isAr ? "برومبتات الدرس (نسخ بضغطة واحدة)" : "Lesson Prompt Vault"}
                    </h4>
                    <p className="mt-0.5 text-xs text-[#4A6284]">
                      {isAr
                        ? "جاهزة للنسخ والتطبيق الفوري بدون تعديل."
                        : "Copy and run directly inside your AI tool."}
                    </p>
                  </div>
                  <Layers className="h-5 w-5 text-[#4A6284]" />
                </div>

                <div className="mt-4 space-y-4">
                  {activeLesson.prompts.map((prompt) => {
                    const copied = copiedPromptId === prompt.id;
                    return (
                      <article
                        key={prompt.id}
                        className="rounded-2xl border border-[#DCE2EA] bg-[#F7F9FC] p-4"
                      >
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                          <div>
                            <h5 className="text-sm font-bold text-[#071F49]">
                              {isAr ? prompt.title.ar : prompt.title.en}
                            </h5>
                            <p className="mt-0.5 text-xs text-[#4A6284]">
                              {prompt.targetTool} —{" "}
                              {isAr ? prompt.usageNote.ar : prompt.usageNote.en}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleCopyPrompt(prompt.id, prompt.promptText)}
                            className={cn(
                              "inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition",
                              copied
                                ? "border-[#071F49] bg-[#071F49] text-white"
                                : "border-[#071F49] bg-white text-[#071F49] hover:bg-[#071F49] hover:text-white"
                            )}
                          >
                            {copied ? (
                              <>
                                <Check className="h-3.5 w-3.5" />
                                <span>{isAr ? "تم النسخ" : "Copied"}</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" />
                                <span>{isAr ? "نسخ البرومبت" : "Copy Prompt"}</span>
                              </>
                            )}
                          </button>
                        </div>
                        <pre
                          dir="auto"
                          className="mt-3 max-h-56 overflow-auto rounded-xl border border-[#DCE2EA] bg-white p-3.5 font-mono text-xs leading-relaxed text-[#17243A] whitespace-pre-wrap"
                        >
                          {prompt.promptText}
                        </pre>
                      </article>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Course Curriculum Sidebar */}
          <aside className="rounded-3xl border border-[#C8D4E6] bg-white p-5 lg:sticky lg:top-24 lg:col-span-4">
            <div className="mb-4 flex items-center justify-between gap-2 border-b border-[#DCE2EA] pb-3">
              <div>
                <h2 className="text-base font-black text-[#071F49]">
                  {isAr ? "منهج هذا الكورس" : "Course Syllabus"}
                </h2>
                <p className="text-xs text-[#4A6284]">
                  {completedIds.length} / {course.lessons.length}{" "}
                  {isAr ? "دروس مكتملة" : "completed"}
                </p>
              </div>
              <span className="text-xs font-bold text-[#071F49]">{progressPercent}%</span>
            </div>

            <div className="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-[#DCE4F0]">
              <div
                className="h-full rounded-full bg-[#071F49] transition-all duration-300"
                style={{ width: `${Math.max(progressPercent, 3)}%` }}
              />
            </div>

            <div className="space-y-2.5">
              {course.lessons.map((lesson) => {
                const unlocked = isLessonUnlocked(lesson.access, viewMode);
                const selected = activeLesson?.id === lesson.id;
                const done = completedIds.includes(lesson.id);

                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => setActiveLessonId(lesson.id)}
                    className={cn(
                      "flex w-full cursor-pointer items-start justify-between gap-3 rounded-2xl border p-3.5 text-start transition",
                      selected
                        ? "border-[#071F49] bg-[#071F49] text-white"
                        : "border-[#DCE2EA] bg-[#F7F9FC] text-[#17243A] hover:border-[#6682AA] hover:bg-white"
                    )}
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
                        <span className={selected ? "text-[#C8D4E6]" : "text-[#4A6284]"}>
                          {getAccessLabel(lesson.access)}
                        </span>
                        <span className={selected ? "text-[#C8D4E6]/60" : "text-[#94A7C2]"}>
                          ·
                        </span>
                        <span className={selected ? "text-[#C8D4E6]" : "text-[#4A6284]"}>
                          {lesson.durationMinutes} {isAr ? "د" : "m"}
                        </span>
                      </div>
                      <p
                        className={cn(
                          "line-clamp-2 text-xs font-bold leading-snug",
                          selected ? "text-white" : "text-[#071F49]"
                        )}
                      >
                        {isAr ? lesson.title.ar : lesson.title.en}
                      </p>
                    </div>
                    <span
                      className={cn(
                        "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border",
                        selected
                          ? "border-[#C8D4E6]/40 bg-[#0A2858] text-white"
                          : "border-[#DCE2EA] bg-white text-[#071F49]"
                      )}
                    >
                      {done ? (
                        <CheckCircle2 className="h-4 w-4" />
                      ) : unlocked ? (
                        <Play className="h-3.5 w-3.5" />
                      ) : (
                        <Lock className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>
        </div>

        {/* Policy-Safe AdMob Native Banner (App Free Mode ONLY, strictly outside player) */}
        {viewMode === "app_free" && (
          <div
            aria-label={isAr ? "موضع إعلان AdMob الآمن" : "Policy-Safe AdMob Placement"}
            className="rounded-2xl border border-dashed border-[#94A7C2] bg-[#F7F9FC] p-5"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#4A6284]">
                  {isAr
                    ? "موضع إعلان AdMob آمن (خارج مشغل الفيديو تماماً)"
                    : "AD PLACEMENT · ADMOB NATIVE BANNER (OUTSIDE PLAYER)"}
                </p>
                <p className="text-sm font-bold text-[#071F49]">
                  {isAr
                    ? "النسخة المجانية في التطبيق مدعومة بإعلانات غير مزعجة خارج مشغل الفيديو لضمان الامتثال الكامل لسياسات YouTube وAdMob."
                    : "Non-intrusive AdMob slots appear strictly outside video players for policy compliance."}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setVipModalOpen(true)}
                className="shrink-0 cursor-pointer rounded-xl bg-[#071F49] px-4 py-2.5 text-xs font-bold text-white"
              >
                {isAr ? "إزالة الإعلانات بـ $0.99/شهرياً" : "Remove Ads — $0.99/mo"}
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Course-Specific AEO FAQ Section */}
      <section className="space-y-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#4A6284]">
            {isAr ? "الأسئلة الشائعة · SEO & AEO" : "COURSE FAQ · DIRECT ANSWERS"}
          </p>
          <h2 className="mt-1 text-2xl font-black text-[#071F49]">
            {isAr
              ? `إجابات سريعة حول ${course.shortTitle.ar}`
              : `Quick Answers About ${course.shortTitle.en}`}
          </h2>
        </div>

        <div className="space-y-3">
          {course.faqs.map((item, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={`${course.slug}-faq-${idx}`}
                className="rounded-2xl border border-[#C8D4E6] bg-white shadow-[0_3px_0_-1px_#DCE5F2]"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-start"
                >
                  <span className="text-sm font-bold text-[#071F49]">
                    {isAr ? item.question.ar : item.question.en}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 shrink-0 text-[#4A6284] transition-transform",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[#DCE4F0] px-5 pb-4 pt-3 text-sm leading-relaxed text-[#17243A]/85">
                    {isAr ? item.answer.ar : item.answer.en}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Early Access Waitlist Form */}
      <section
        id="course-waitlist"
        className="rounded-3xl border border-[#C8D4E6] bg-white p-6 shadow-[0_18px_48px_-32px_rgba(7,31,73,0.22)] sm:p-10"
      >
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#C8D4E6] bg-[#F7F9FC] text-[#071F49]">
              <Bell className="h-5 w-5" />
            </div>
            <h2 className="text-2xl font-black text-[#071F49]">
              {isAr
                ? "احصل على رابط تطبيق الأكاديمية لمتابعة هذا الكورس كاملاً"
                : "Get the Official App Link for Full Course Access"}
            </h2>
            <p className="text-sm leading-relaxed text-[#4A6284]">
              {isAr
                ? "سجّل بياناتك ليصلك رابط التحميل على Google Play وApp Store فور الإطلاق مع إشعار تحديثات الدروس الجديدة."
                : "Receive the Google Play & App Store download link plus lesson updates as soon as the app launches."}
            </p>
            <div className="space-y-2 pt-1 text-xs font-semibold text-[#17243A]">
              <p className="flex items-center gap-2">
                <Download className="h-4 w-4 text-[#071F49]" />
                <span>Android Google Play · iOS App Store</span>
              </p>
              <p className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#071F49]" />
                <span>
                  {isAr
                    ? "محتوى مجاني + خيار VIP اختياري بـ $0.99 شهرياً بدون إعلانات"
                    : "Free app access + optional $0.99/mo ad-free VIP tier"}
                </span>
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#C8D4E6] bg-[#F7F9FC] px-4 py-2.5 text-xs font-bold text-[#071F49] transition hover:border-[#071F49]"
              >
                <span>{isAr ? "فيسبوك: @Dr.Ahmed.Elgarhy" : "Facebook: @Dr.Ahmed.Elgarhy"}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackWhatsAppClick({
                    source: `course_${course.slug}`,
                    serviceSlug: `course-${course.slug}`,
                    label: "course_detail_whatsapp",
                  })
                }
                className="inline-flex items-center gap-2 rounded-xl border border-[#C8D4E6] bg-[#F7F9FC] px-4 py-2.5 text-xs font-bold text-[#071F49] transition hover:border-[#071F49]"
              >
                <span>{isAr ? "واتساب: @mrelgarhy" : "WhatsApp: @mrelgarhy"}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            {regSuccess ? (
              <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-[#071F49] bg-[#F7F9FC] p-8 text-center">
                <CheckCircle2 className="h-10 w-10 text-[#071F49]" />
                <h3 className="mt-4 text-xl font-black text-[#071F49]">
                  {isAr ? "تم تسجيلك بنجاح!" : "You're registered!"}
                </h3>
                <p className="mt-2 max-w-md text-sm text-[#4A6284]">
                  {isAr
                    ? "سيصلك رابط تطبيق الأكاديمية على بريدك الإلكتروني فور الإطلاق."
                    : "We'll email your official app download link on launch day."}
                </p>
              </div>
            ) : (
              <form onSubmit={handleWaitlistSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="course-reg-name"
                      className="mb-1.5 block text-xs font-bold text-[#071F49]"
                    >
                      {isAr ? "الاسم الكامل *" : "Full Name *"}
                    </label>
                    <input
                      id="course-reg-name"
                      type="text"
                      required
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      placeholder={isAr ? "أحمد محمد" : "Your name"}
                      className="w-full rounded-xl border border-[#DCE2EA] bg-[#F7F9FC] px-3.5 py-2.5 text-sm text-[#17243A] outline-none focus:border-[#071F49] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="course-reg-email"
                      className="mb-1.5 block text-xs font-bold text-[#071F49]"
                    >
                      {isAr ? "البريد الإلكتروني *" : "Email Address *"}
                    </label>
                    <input
                      id="course-reg-email"
                      type="email"
                      required
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full rounded-xl border border-[#DCE2EA] bg-[#F7F9FC] px-3.5 py-2.5 text-sm text-[#17243A] outline-none focus:border-[#071F49] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="course-reg-phone"
                      className="mb-1.5 block text-xs font-bold text-[#071F49]"
                    >
                      {isAr ? "رقم الواتساب (اختياري)" : "WhatsApp (Optional)"}
                    </label>
                    <input
                      id="course-reg-phone"
                      type="tel"
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value)}
                      placeholder="+20 10..."
                      className="w-full rounded-xl border border-[#DCE2EA] bg-[#F7F9FC] px-3.5 py-2.5 text-sm text-[#17243A] outline-none focus:border-[#071F49] focus:bg-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="course-reg-device"
                      className="mb-1.5 block text-xs font-bold text-[#071F49]"
                    >
                      {isAr ? "نظام هاتفك" : "Phone OS"}
                    </label>
                    <select
                      id="course-reg-device"
                      value={regDevice}
                      onChange={(e) =>
                        setRegDevice(e.target.value as "android" | "ios" | "both")
                      }
                      className="w-full rounded-xl border border-[#DCE2EA] bg-[#F7F9FC] px-3.5 py-2.5 text-sm text-[#17243A] outline-none focus:border-[#071F49] focus:bg-white"
                    >
                      <option value="both">Android & iOS</option>
                      <option value="android">Android (Google Play)</option>
                      <option value="ios">iPhone (App Store)</option>
                    </select>
                  </div>
                </div>

                <label className="flex cursor-pointer items-start gap-2.5 text-xs text-[#4A6284]">
                  <input
                    type="checkbox"
                    checked={regConsent}
                    onChange={(e) => setRegConsent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-[#94A7C2] accent-[#071F49]"
                  />
                  <span>
                    {isAr
                      ? "أوافق على استلام رابط إطلاق تطبيق الأكاديمية وتحديثات الدروس."
                      : "I agree to receive the app launch link and lesson updates."}
                  </span>
                </label>

                {regError && (
                  <p className="rounded-xl border border-[#071F49]/30 bg-[#F7F9FC] px-3.5 py-2 text-xs font-semibold text-[#071F49]">
                    {regError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={regSubmitting}
                  className="w-full cursor-pointer rounded-xl bg-[#071F49] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#0A2858] disabled:opacity-60"
                >
                  {regSubmitting
                    ? isAr
                      ? "جاري التسجيل..."
                      : "Submitting..."
                    : isAr
                      ? "احجز رابط التطبيق لهذا الكورس"
                      : "Reserve App Access Link"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Related Courses Cross-Linking */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#4A6284]">
              {isAr ? "كورسات مرتبطة" : "RELATED COURSES"}
            </p>
            <h2 className="mt-1 text-2xl font-black text-[#071F49]">
              {isAr ? "استكشف باقي المسارات المتخصصة" : "Explore More Specialized Courses"}
            </h2>
          </div>
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#071F49] hover:text-[#1250C2]"
          >
            <span>{isAr ? "عرض جميع الكورسات" : "View All Courses"}</span>
            <DirectionalArrow className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {relatedCourses.map((item) => (
            <Link
              key={item.slug}
              href={`/courses/${item.slug}`}
              className="group flex h-full flex-col justify-between rounded-2xl border border-[#C8D4E6] border-t-[3px] border-t-[#071F49] bg-white p-5 shadow-[0_5px_0_-1px_#DCE5F2,0_16px_32px_-18px_rgba(7,31,73,0.2)] transition hover:-translate-y-1"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <img
                    src={withBasePath(item.iconSrc)}
                    alt={isAr ? item.shortTitle.ar : item.shortTitle.en}
                    className="h-12 w-12 object-contain drop-shadow-[0_8px_12px_rgba(7,31,73,0.2)]"
                  />
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D4DFEE] text-[#4A6284] transition group-hover:border-[#071F49] group-hover:bg-[#071F49] group-hover:text-white">
                    <DirectionalArrow className="h-3.5 w-3.5" />
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-[#071F49]">
                  {isAr ? item.shortTitle.ar : item.shortTitle.en}
                </h3>
                <p className="line-clamp-2 text-xs leading-relaxed text-[#253652]/80">
                  {isAr ? item.summary.ar : item.summary.en}
                </p>
              </div>
              <p className="mt-4 border-t border-[#DCE4F0] pt-3 text-[11px] font-semibold text-[#5B7294]">
                {item.toolsHighlight.slice(0, 3).join("  ·  ")}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* VIP Upgrade Modal */}
      {vipModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="course-vip-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071F49]/70 p-4 backdrop-blur-sm"
          onClick={() => setVipModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-3xl border border-[#DCE2EA] bg-white p-6 text-[#17243A] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#4A6284]">
                  {isAr ? "اشتراك التطبيق الأصلي" : "NATIVE IN-APP SUBSCRIPTION"}
                </p>
                <h3 id="course-vip-modal-title" className="mt-1 text-xl font-black text-[#071F49]">
                  {isAr ? "عضوية VIP بدون إعلانات" : "VIP Ad-Free Pass"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setVipModalOpen(false)}
                aria-label={isAr ? "إغلاق" : "Close"}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#DCE2EA] text-[#071F49]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setBillingCycle("monthly")}
                className={cn(
                  "cursor-pointer rounded-xl border p-3 text-center transition",
                  billingCycle === "monthly"
                    ? "border-[#071F49] bg-[#071F49] text-white"
                    : "border-[#DCE2EA] bg-[#F7F9FC] text-[#071F49]"
                )}
              >
                <p className="text-xs font-bold">{isAr ? "شهري" : "Monthly"}</p>
                <p className="mt-1 text-lg font-black">$0.99</p>
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle("yearly")}
                className={cn(
                  "cursor-pointer rounded-xl border p-3 text-center transition",
                  billingCycle === "yearly"
                    ? "border-[#071F49] bg-[#071F49] text-white"
                    : "border-[#DCE2EA] bg-[#F7F9FC] text-[#071F49]"
                )}
              >
                <p className="text-xs font-bold">
                  {isAr ? "سنوي (توفير 33%)" : "Yearly (Save 33%)"}
                </p>
                <p className="mt-1 text-lg font-black">$7.99</p>
              </button>
            </div>

            <div className="mt-6 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setViewMode("vip");
                  setVipModalOpen(false);
                }}
                className="w-full cursor-pointer rounded-xl bg-[#071F49] px-5 py-3 text-sm font-bold text-white"
              >
                {isAr
                  ? "تفعيل معاينة VIP الآن (بدون دفع في الويب)"
                  : "Preview VIP Now (No Web Charge)"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setVipModalOpen(false);
                  scrollToWaitlist();
                }}
                className="w-full cursor-pointer rounded-xl border border-[#DCE2EA] bg-[#F7F9FC] px-5 py-2.5 text-xs font-bold text-[#071F49]"
              >
                {isAr ? "أرسل لي إشعار إطلاق التطبيق" : "Notify Me on App Launch"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
