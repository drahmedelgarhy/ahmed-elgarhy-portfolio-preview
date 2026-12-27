"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUp,
  BookOpen,
  Cloud,
  ExternalLink,
  Film,
  Plus,
  RefreshCw,
  Save,
  Search,
  Trash2,
  Upload,
} from "lucide-react";
import { COURSE_CATEGORIES, type CourseAccessTier, type CourseCategoryId, type CourseLesson } from "@/data/courses";
import { useLocale } from "@/i18n/LocaleContext";
import { useAuth } from "@/lib/firebase/auth-context";
import {
  deleteAdminCourse,
  getAdminCourses,
  normalizeCourseVideoUrl,
  saveAdminCourse,
  type AdminCourseRecord,
} from "@/lib/firebase/firestore-service";
import { withBasePath } from "@/lib/base-path";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { useToast } from "@/components/ui/ToastProvider";
import { cn, slugify } from "@/lib/utils";

const VERIFIED_COURSE_ICONS: Array<{ path: string; labelAr: string; labelEn: string }> = [
  { path: "/brand/hero-icons/marketing.png", labelAr: "تسويق", labelEn: "Marketing" },
  { path: "/brand/hero-icons/media-buying.png", labelAr: "ميديا باينج", labelEn: "Media Buying" },
  { path: "/brand/hero-icons/software.png", labelAr: "برمجة وتطبيقات", labelEn: "Software" },
  { path: "/brand/hero-icons/design.png", labelAr: "تصميم UI/UX", labelEn: "Design" },
  { path: "/brand/hero-icons/ai.png", labelAr: "ذكاء اصطناعي", labelEn: "AI" },
  { path: "/brand/hero-icons/coaching.png", labelAr: "كوتشينج ومبيعات", labelEn: "Coaching" },
  { path: "/brand/expertise-icons/video-production.png", labelAr: "فيديو وموشن", labelEn: "Video & Motion" },
  { path: "/brand/expertise-icons/graphic-design.png", labelAr: "جرافيك ديزاين", labelEn: "Graphic Design" },
  { path: "/brand/expertise-icons/marketing-mgmt.png", labelAr: "إدارة تسويق", labelEn: "Marketing Mgmt" },
  { path: "/brand/expertise-icons/business-growth.png", labelAr: "متاجر ونمو", labelEn: "Business Growth" },
  { path: "/brand/expertise-icons/real-estate.png", labelAr: "عقارات", labelEn: "Real Estate" },
  { path: "/brand/expertise-icons/photography.png", labelAr: "تصوير", labelEn: "Photography" },
  { path: "/brand/expertise-icons/training-education.png", labelAr: "تعليم وكورسات", labelEn: "Training" },
  { path: "/brand/expertise-icons/leadership.png", labelAr: "قيادة وإدارة", labelEn: "Leadership" },
];

function createEmptyCourse(): AdminCourseRecord {
  return {
    slug: "",
    categoryId: "marketing-tracking",
    iconSrc: "/brand/hero-icons/media-buying.png",
    relatedServiceSlug: "media-buying",
    relatedServiceLabel: { ar: "خدمات أحمد الجارحي", en: "Ahmed Elgarhy Services" },
    title: { ar: "", en: "" },
    shortTitle: { ar: "", en: "" },
    seoTitle: { ar: "", en: "" },
    summary: { ar: "", en: "" },
    metaDescription: { ar: "", en: "" },
    keywords: [],
    level: { ar: "مبتدئ إلى متقدم", en: "Beginner to Pro" },
    totalDurationIso: "PT1H",
    totalDurationLabel: { ar: "ساعة واحدة", en: "1h" },
    accessBadge: {
      ar: "الحلقة الأولى مفتوحة · الباقي داخل التطبيق",
      en: "Episode 1 Open · Full Track in App",
    },
    toolsHighlight: [],
    aeoDirectAnswer: { ar: "", en: "" },
    geoFacts: [],
    teaches: [],
    faqs: [],
    status: "published",
    order: 0,
    isBuiltIn: false,
    isRemote: false,
    lessons: [
      {
        id: `ep-${Date.now()}`,
        slug: "lesson-1",
        access: "web_free",
        durationMinutes: 15,
        episodeLabel: { ar: "الدرس الافتتاحي", en: "Opening Lesson" },
        title: { ar: "مقدمة الكورس وخارطة التطبيق", en: "Course Intro & Action Roadmap" },
        summary: { ar: "", en: "" },
        outcome: { ar: "", en: "" },
        videoUrl: "",
        chapters: [],
        setupChecklist: [],
        tools: [],
        prompts: [],
      },
    ],
  };
}

export default function AdminCoursesPage() {
  const { locale, dir } = useLocale();
  const { user } = useAuth();
  const { showToast } = useToast();
  const isAr = locale === "ar";

  const [courses, setCourses] = useState<AdminCourseRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState<"all" | CourseCategoryId>("all");

  const [editing, setEditing] = useState<AdminCourseRecord>(createEmptyCourse());
  const [toolsInput, setToolsInput] = useState("");
  const [isNewMode, setIsNewMode] = useState(true);
  const [slugLocked, setSlugLocked] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<Record<number, number | null>>({});
  const [uploadErrors, setUploadErrors] = useState<Record<number, string>>({});

  const readVideoDurationMinutes = (file: File): Promise<number | null> =>
    new Promise((resolve) => {
      try {
        const objectUrl = URL.createObjectURL(file);
        const video = document.createElement("video");
        video.preload = "metadata";
        video.onloadedmetadata = () => {
          const secs = Number(video.duration);
          URL.revokeObjectURL(objectUrl);
          if (Number.isFinite(secs) && secs > 0) {
            resolve(Math.max(1, Math.round(secs / 60)));
          } else {
            resolve(null);
          }
        };
        video.onerror = () => {
          URL.revokeObjectURL(objectUrl);
          resolve(null);
        };
        video.src = objectUrl;
      } catch {
        resolve(null);
      }
    });

  const handleUploadLessonVideo = async (idx: number, file: File) => {
    if (!user) {
      showToast(isAr ? "يجب تسجيل الدخول كمسؤول أولاً" : "Admin sign-in required", "error");
      return;
    }

    const cleanSlug = slugify(editing.slug || editing.title.en || editing.title.ar || "general-course");
    const lesson = editing.lessons[idx];
    const lessonSlug = slugify(lesson?.slug || lesson?.title?.en || `lesson-${idx + 1}`) || `ep-${idx + 1}`;
    const ext = (file.name.split(".").pop() || "mp4").toLowerCase();

    if (!["mp4", "webm", "mov"].includes(ext)) {
      const msg = isAr ? "يرجى اختيار ملف فيديو بصيغة MP4 أو WebM أو MOV" : "Please choose an MP4, WebM, or MOV video file.";
      setUploadErrors((p) => ({ ...p, [idx]: msg }));
      showToast(msg, "error");
      return;
    }

    setUploadErrors((p) => ({ ...p, [idx]: "" }));
    setUploadProgress((p) => ({ ...p, [idx]: 1 }));

    const detectedMinutes = await readVideoDurationMinutes(file);
    if (detectedMinutes) {
      updateLesson(idx, { durationMinutes: detectedMinutes });
    }

    try {
      const idToken = await user.getIdToken();
      await new Promise<void>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open("POST", "/api/admin/upload-course-video", true);
        xhr.setRequestHeader("Authorization", `Bearer ${idToken}`);
        xhr.setRequestHeader("Content-Type", file.type || "video/mp4");
        xhr.setRequestHeader("x-course-slug", cleanSlug);
        xhr.setRequestHeader("x-lesson-slug", lessonSlug);
        xhr.setRequestHeader("x-file-ext", ext);

        xhr.upload.onprogress = (ev) => {
          if (ev.lengthComputable) {
            const pct = Math.min(99, Math.max(1, Math.round((ev.loaded / ev.total) * 100)));
            setUploadProgress((p) => ({ ...p, [idx]: pct }));
          }
        };

        xhr.onload = () => {
          try {
            const data = JSON.parse(xhr.responseText || "{}") as { ok?: boolean; url?: string; error?: string };
            if (xhr.status >= 200 && xhr.status < 300 && data.ok && data.url) {
              updateLesson(idx, {
                videoUrl: data.url,
                ...(detectedMinutes ? { durationMinutes: detectedMinutes } : {}),
              });
              setUploadProgress((p) => ({ ...p, [idx]: 100 }));
              showToast(
                isAr
                  ? `تم رفع الفيديو بنجاح${detectedMinutes ? ` (${detectedMinutes} دقيقة)` : ""} — اضغط «حفظ ونشر فوري» ليظهر داخل التطبيق`
                  : `Video uploaded${detectedMinutes ? ` (${detectedMinutes} min)` : ""} — click Save & Publish Live`,
                "success"
              );
              resolve();
            } else {
              reject(new Error(data.error || `Upload failed (HTTP ${xhr.status})`));
            }
          } catch {
            reject(new Error(`Upload failed (HTTP ${xhr.status})`));
          }
        };

        xhr.onerror = () => reject(new Error(isAr ? "انقطع الاتصال أثناء رفع الفيديو" : "Network error during upload"));
        xhr.send(file);
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Upload failed";
      setUploadErrors((p) => ({ ...p, [idx]: msg }));
      setUploadProgress((p) => ({ ...p, [idx]: null }));
      showToast(msg, "error");
    }
  };

  const loadCourses = useCallback(async () => {
    setLoading(true);
    try {
      const list = await getAdminCourses();
      setCourses(list);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCourses();
  }, [loadCourses]);

  const selectCourseForEdit = (course: AdminCourseRecord) => {
    setEditing({
      ...course,
      lessons: (course.lessons || []).map((l) => ({
        ...l,
        prompts: l.prompts ? [...l.prompts] : [],
      })),
    });
    setToolsInput((course.toolsHighlight || []).join(", "));
    setIsNewMode(false);
    setSlugLocked(true);
  };

  const startNewCourse = () => {
    const fresh = createEmptyCourse();
    setEditing(fresh);
    setToolsInput("");
    setIsNewMode(true);
    setSlugLocked(false);
  };

  const filteredList = useMemo(() => {
    const q = search.trim().toLowerCase();
    return courses.filter((c) => {
      if (filterCat !== "all" && c.categoryId !== filterCat) return false;
      if (!q) return true;
      return [c.title.ar, c.title.en, c.shortTitle.ar, c.slug, ...(c.toolsHighlight || [])]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [courses, filterCat, search]);

  const handleTitleEnOrArChange = (lang: "ar" | "en", val: string) => {
    setEditing((prev) => {
      const next = { ...prev, title: { ...prev.title, [lang]: val } };
      if (!slugLocked && lang === "en" && val.trim()) {
        next.slug = slugify(val);
      }
      return next;
    });
  };

  const updateLesson = (idx: number, patch: Partial<CourseLesson>) => {
    setEditing((prev) => {
      const lessons = [...(prev.lessons || [])];
      lessons[idx] = { ...lessons[idx], ...patch };
      return { ...prev, lessons };
    });
  };

  const updateLessonPrompt = (
    lessonIdx: number,
    patch: { titleAr?: string; targetTool?: string; promptText?: string }
  ) => {
    setEditing((prev) => {
      const lessons = [...(prev.lessons || [])];
      const currentPrompts = lessons[lessonIdx].prompts || [];
      const first = currentPrompts[0] || {
        id: `${prev.slug || "course"}-prompt-${lessonIdx + 1}`,
        title: { ar: "", en: "" },
        targetTool: "Google AI Studio",
        usageNote: { ar: "جاهز للنسخ داخل التطبيق", en: "Ready to copy in app" },
        promptText: "",
      };
      const updated = {
        ...first,
        title: {
          ar: patch.titleAr !== undefined ? patch.titleAr : first.title.ar,
          en: first.title.en || (patch.titleAr !== undefined ? patch.titleAr : first.title.ar),
        },
        targetTool: patch.targetTool !== undefined ? patch.targetTool : first.targetTool,
        promptText: patch.promptText !== undefined ? patch.promptText : first.promptText,
      };
      lessons[lessonIdx] = {
        ...lessons[lessonIdx],
        prompts: updated.promptText.trim() || updated.title.ar.trim() ? [updated] : [],
      };
      return { ...prev, lessons };
    });
  };

  const addLesson = () => {
    setEditing((prev) => {
      const num = (prev.lessons || []).length + 1;
      const nextLesson: CourseLesson = {
        id: `${prev.slug || "course"}-ep-${Date.now()}`,
        slug: `lesson-${num}`,
        access: num === 1 ? "web_free" : "app_free",
        durationMinutes: 15,
        episodeLabel: {
          ar: num === 1 ? "الدرس الافتتاحي" : "درس عملي",
          en: num === 1 ? "Opening Lesson" : "Hands-On Lesson",
        },
        title: { ar: "", en: "" },
        summary: { ar: "", en: "" },
        outcome: { ar: "", en: "" },
        videoUrl: "",
        chapters: [],
        setupChecklist: [],
        tools: [],
        prompts: [],
      };
      return { ...prev, lessons: [...(prev.lessons || []), nextLesson] };
    });
  };

  const removeLesson = (idx: number) => {
    setEditing((prev) => ({
      ...prev,
      lessons: (prev.lessons || []).filter((_, i) => i !== idx),
    }));
  };

  const moveLesson = (idx: number, direction: -1 | 1) => {
    setEditing((prev) => {
      const arr = [...(prev.lessons || [])];
      const target = idx + direction;
      if (target < 0 || target >= arr.length) return prev;
      [arr[idx], arr[target]] = [arr[target], arr[idx]];
      return { ...prev, lessons: arr };
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.email) {
      showToast(isAr ? "يجب تسجيل الدخول كمسؤول" : "Admin sign-in required", "error");
      return;
    }

    const cleanSlug = slugify(editing.slug || editing.title.en || editing.title.ar);
    if (!editing.title.ar.trim()) {
      showToast(isAr ? "أدخل اسم الكورس بالعربية" : "Enter Arabic course title", "error");
      return;
    }
    if (!cleanSlug || cleanSlug.length < 2) {
      showToast(isAr ? "أدخل رابط Slug إنجليزي صالح" : "Enter a valid English slug", "error");
      return;
    }

    const toolsHighlight = toolsInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    setSaving(true);
    try {
      await saveAdminCourse(
        {
          ...editing,
          slug: cleanSlug,
          shortTitle: {
            ar: editing.shortTitle.ar.trim() || editing.title.ar.trim(),
            en: editing.shortTitle.en.trim() || editing.title.en.trim() || editing.title.ar.trim(),
          },
          summary: {
            ar: editing.summary.ar.trim() || editing.title.ar.trim(),
            en: editing.summary.en.trim() || editing.summary.ar.trim() || editing.title.en.trim(),
          },
          toolsHighlight,
        },
        { uid: user.uid, email: user.email }
      );
      showToast(
        isAr
          ? "تم الحفظ والنشر الفوري داخل التطبيق والموقع بنجاح"
          : "Saved & published live to App and Web",
        "success"
      );
      setSlugLocked(true);
      setIsNewMode(false);
      await loadCourses();
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to save course";
      showToast(msg, "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteCloud = async (course: AdminCourseRecord) => {
    if (!user?.email || !course.isRemote) return;
    const confirmed = window.confirm(
      course.isBuiltIn
        ? isAr
          ? `هل تريد حذف التعديل السحابي والعودة للنسخة المدمجة من "${course.shortTitle.ar}"؟`
          : `Remove cloud override and revert "${course.shortTitle.en}" to built-in version?`
        : isAr
          ? `هل تريد حذف الكورس السحابي "${course.shortTitle.ar}" نهائياً؟`
          : `Permanently delete cloud course "${course.shortTitle.en}"?`
    );
    if (!confirmed) return;

    try {
      await deleteAdminCourse(course.slug, { uid: user.uid, email: user.email });
      showToast(
        course.isBuiltIn
          ? isAr
            ? "تم حذف التعديل السحابي والعودة للنسخة المدمجة"
            : "Reverted to built-in course"
          : isAr
            ? "تم حذف الكورس من السحابة"
            : "Cloud course deleted",
        "success"
      );
      await loadCourses();
      if (editing.slug === course.slug) {
        startNewCourse();
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Delete failed", "error");
    }
  };

  return (
    <div dir={dir} className="space-y-6">
      {/* Live Cloud Sync Banner */}
      <div className="rounded-3xl border border-[#C8D4E6]/40 bg-[#071F49] p-6 text-white shadow-lg">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1.5">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#C8D4E6]">
              <Cloud className="h-4 w-4 text-[#60A5FA]" />
              {isAr ? "مزامنة سحابية فورية مع التطبيق والموقع" : "REAL-TIME CLOUD COURSES CMS"}
            </p>
            <h1 className="text-2xl font-black text-white">
              {isAr ? "إدارة الكورسات والحلقات والبرومبتات" : "Courses, Episodes & Prompt Manager"}
            </h1>
            <p className="max-w-2xl text-xs leading-relaxed text-[#DCE6F4] sm:text-sm">
              {isAr
                ? "أي كورس أو حلقة أو رابط فيديو يوتيوب تضيفه هنا يظهر مباشرة داخل تطبيق iOS و Android والموقع بدون الحاجة لإعادة بناء التطبيق أو رفع نسخة جديدة إلى TestFlight أو App Store."
                : "Any course, episode, or YouTube/Bunny video URL saved here appears live inside the iOS/Android app and website without rebuilding or re-uploading a store binary."}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="secondary" onClick={loadCourses} disabled={loading}>
              <RefreshCw className={cn("h-4 w-4", loading && "animate-spin")} />
              <span>{isAr ? "تحديث" : "Refresh"}</span>
            </Button>
            <Button type="button" variant="primary" onClick={startNewCourse} className="bg-white text-[#071F49] hover:bg-[#F7F9FC]">
              <Plus className="h-4 w-4" />
              <span>{isAr ? "إضافة كورس جديد" : "New Course"}</span>
            </Button>
          </div>
        </div>

        {/* Simple 3-Step Arabic Walkthrough */}
        <div className="mt-5 grid gap-2.5 border-t border-[#C8D4E6]/20 pt-4 text-xs sm:grid-cols-3">
          {[
            {
              title: isAr ? "اختر كورس أو أضف جديداً" : "Pick or create a course",
              desc: isAr
                ? "اضغط على أي كورس من القائمة أو «إضافة كورس جديد»."
                : "Click an existing course or hit New Course.",
            },
            {
              title: isAr ? "ارفع MP4 أو الصق رابط يوتيوب" : "Upload MP4 or paste URL",
              desc: isAr
                ? "ارفع الفيديو مباشرة من جهازك فتُحسب مدته تلقائياً، أو الصق رابط يوتيوب."
                : "Upload MP4 directly (auto-measures duration) or paste YouTube.",
            },
            {
              title: isAr ? "اضغط «حفظ ونشر فوري»" : "Hit Save & Publish Live",
              desc: isAr
                ? "يظهر الفيديو وتزيد عدد الساعات تلقائياً في الآيفون والموقع خلال ثانية."
                : "Goes live in iOS, Android & web immediately — zero store update.",
            },
          ].map((step) => (
            <div key={step.title} className="rounded-2xl border border-[#C8D4E6]/20 bg-[#0A2858]/80 p-3">
              <p className="font-black text-white">{step.title}</p>
              <p className="mt-1 text-[11px] leading-relaxed text-[#DCE6F4]">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-12">
        {/* Left: Courses Catalog Browser */}
        <div className="space-y-4 xl:col-span-5">
          <GlassCard className="space-y-4 p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-black text-[#071F49]">
                {isAr ? `جميع الكورسات (${courses.length})` : `All Courses (${courses.length})`}
              </h2>
              <Link
                href="/app"
                target="_blank"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#071F49] hover:underline"
              >
                <span>{isAr ? "معاينة التطبيق" : "Preview App"}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="relative">
              <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4A6284]" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={isAr ? "ابحث في الكورسات..." : "Search courses..."}
                className="w-full rounded-xl border border-[#C8D4E6] bg-white py-2 pe-3 ps-9 text-xs text-[#17243A] outline-none focus:border-[#071F49]"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setFilterCat("all")}
                className={cn(
                  "cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] font-bold transition",
                  filterCat === "all"
                    ? "border-[#071F49] bg-[#071F49] text-white"
                    : "border-[#C8D4E6] bg-white text-[#17243A]"
                )}
              >
                {isAr ? "الكل" : "All"}
              </button>
              {COURSE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setFilterCat(cat.id)}
                  className={cn(
                    "cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] font-bold transition",
                    filterCat === cat.id
                      ? "border-[#071F49] bg-[#071F49] text-white"
                      : "border-[#C8D4E6] bg-white text-[#17243A]"
                  )}
                >
                  {isAr ? cat.title.ar.split("،")[0] : cat.title.en.split(",")[0]}
                </button>
              ))}
            </div>

            <div className="max-h-[680px] space-y-2.5 overflow-y-auto pe-1">
              {filteredList.map((course) => {
                const selected = !isNewMode && editing.slug === course.slug;
                return (
                  <div
                    key={course.slug}
                    className={cn(
                      "rounded-2xl border p-3 transition",
                      selected
                        ? "border-[#071F49] bg-[#F7F9FC] shadow-xs"
                        : "border-[#DCE4F0] bg-white hover:border-[#94A7C2]"
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <img
                        src={withBasePath(course.iconSrc)}
                        alt={course.shortTitle.ar}
                        className="h-11 w-11 shrink-0 rounded-xl bg-[#F7F9FC] object-contain p-1.5"
                      />
                      <button
                        type="button"
                        onClick={() => selectCourseForEdit(course)}
                        className="min-w-0 flex-1 cursor-pointer text-start"
                      >
                        <p className="truncate text-xs font-extrabold text-[#071F49]">
                          {isAr ? course.shortTitle.ar : course.shortTitle.en}
                        </p>
                        <p className="mt-0.5 truncate text-[11px] text-[#4A6284]">
                          {course.lessons.length} {isAr ? "دروس" : "lessons"} · {course.slug}
                        </p>
                        <div className="mt-1.5 flex flex-wrap gap-1.5 text-[10px] font-bold">
                          <span
                            className={cn(
                              "rounded-md border px-1.5 py-0.5",
                              course.status === "draft"
                                ? "border-[#94A7C2] bg-[#F7F9FC] text-[#4A6284]"
                                : course.isRemote
                                  ? "border-[#071F49] bg-[#071F49] text-white"
                                  : "border-[#C8D4E6] bg-white text-[#071F49]"
                            )}
                          >
                            {course.status === "draft"
                              ? isAr
                                ? "مسودة"
                                : "Draft"
                              : course.isRemote
                                ? isAr
                                  ? "سحابي منشور"
                                  : "Cloud Live"
                                : isAr
                                  ? "مدمج"
                                  : "Built-in"}
                          </span>
                        </div>
                      </button>

                      {course.isRemote && (
                        <button
                          type="button"
                          onClick={() => handleDeleteCloud(course)}
                          aria-label={isAr ? "حذف النسخة السحابية" : "Delete cloud record"}
                          className="cursor-pointer rounded-lg border border-[#DCE4F0] p-1.5 text-[#4A6284] hover:border-[#071F49] hover:text-[#071F49]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </GlassCard>
        </div>

        {/* Right: Course & Lessons Editor */}
        <div className="xl:col-span-7">
          <GlassCard className="p-5 sm:p-6">
            <form onSubmit={handleSave} className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DCE4F0] pb-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#4A6284]">
                    {isNewMode
                      ? isAr
                        ? "إنشاء كورس سحابي جديد"
                        : "CREATE CLOUD COURSE"
                      : isAr
                        ? "تعديل الكورس وإضافة روابط الفيديو"
                        : "EDIT COURSE & VIDEO LINKS"}
                  </p>
                  <h2 className="mt-0.5 text-lg font-black text-[#071F49]">
                    {editing.shortTitle.ar || editing.title.ar || (isAr ? "كورس جديد" : "New Course")}
                  </h2>
                </div>

                <Button type="submit" variant="primary" disabled={saving}>
                  <Save className="h-4 w-4" />
                  <span>
                    {saving
                      ? isAr
                        ? "جارٍ الحفظ..."
                        : "Saving..."
                      : isAr
                        ? "حفظ ونشر فوري في التطبيق والموقع"
                        : "Save & Publish Live"}
                  </span>
                </Button>
              </div>

              {/* Core Metadata */}
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-1 text-xs font-bold text-[#17243A]">
                  <span>{isAr ? "عنوان الكورس (عربي) *" : "Title (Arabic) *"}</span>
                  <input
                    required
                    value={editing.title.ar}
                    onChange={(e) => handleTitleEnOrArChange("ar", e.target.value)}
                    placeholder={isAr ? "مثال: كورس إعلانات لينكد إن للشركات" : "Course Arabic title"}
                    className="w-full rounded-xl border border-[#C8D4E6] bg-white px-3 py-2 text-xs font-medium outline-none focus:border-[#071F49]"
                  />
                </label>

                <label className="space-y-1 text-xs font-bold text-[#17243A]">
                  <span>{isAr ? "عنوان الكورس (إنجليزي)" : "Title (English)"}</span>
                  <input
                    value={editing.title.en}
                    onChange={(e) => handleTitleEnOrArChange("en", e.target.value)}
                    placeholder="e.g. LinkedIn B2B Ads Mastery"
                    className="w-full rounded-xl border border-[#C8D4E6] bg-white px-3 py-2 text-xs font-medium outline-none focus:border-[#071F49]"
                  />
                </label>

                <label className="space-y-1 text-xs font-bold text-[#17243A]">
                  <span>{isAr ? "الاسم المختصر (عربي)" : "Short Title (AR)"}</span>
                  <input
                    value={editing.shortTitle.ar}
                    onChange={(e) =>
                      setEditing((p) => ({ ...p, shortTitle: { ...p.shortTitle, ar: e.target.value } }))
                    }
                    className="w-full rounded-xl border border-[#C8D4E6] bg-white px-3 py-2 text-xs font-medium outline-none focus:border-[#071F49]"
                  />
                </label>

                <label className="space-y-1 text-xs font-bold text-[#17243A]">
                  <span>{isAr ? "الاسم المختصر (إنجليزي)" : "Short Title (EN)"}</span>
                  <input
                    value={editing.shortTitle.en}
                    onChange={(e) =>
                      setEditing((p) => ({ ...p, shortTitle: { ...p.shortTitle, en: e.target.value } }))
                    }
                    className="w-full rounded-xl border border-[#C8D4E6] bg-white px-3 py-2 text-xs font-medium outline-none focus:border-[#071F49]"
                  />
                </label>

                <label className="space-y-1 text-xs font-bold text-[#17243A]">
                  <span>{isAr ? "الرابط المعرّف (Slug) *" : "Slug *"}</span>
                  <input
                    required
                    disabled={slugLocked}
                    value={editing.slug}
                    onChange={(e) => setEditing((p) => ({ ...p, slug: slugify(e.target.value) }))}
                    placeholder="linkedin-b2b-ads"
                    className={cn(
                      "w-full rounded-xl border border-[#C8D4E6] px-3 py-2 font-mono text-xs outline-none focus:border-[#071F49]",
                      slugLocked ? "bg-[#F7F9FC] text-[#4A6284]" : "bg-white text-[#17243A]"
                    )}
                  />
                </label>

                <label className="space-y-1 text-xs font-bold text-[#17243A]">
                  <span>{isAr ? "القسم" : "Department"}</span>
                  <select
                    value={editing.categoryId}
                    onChange={(e) =>
                      setEditing((p) => ({ ...p, categoryId: e.target.value as CourseCategoryId }))
                    }
                    className="w-full rounded-xl border border-[#C8D4E6] bg-white px-3 py-2 text-xs font-medium outline-none focus:border-[#071F49]"
                  >
                    {COURSE_CATEGORIES.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {isAr ? cat.title.ar : cat.title.en}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="space-y-1 text-xs font-bold text-[#17243A]">
                  <span>{isAr ? "حالة النشر" : "Status"}</span>
                  <select
                    value={editing.status}
                    onChange={(e) =>
                      setEditing((p) => ({
                        ...p,
                        status: e.target.value === "draft" ? "draft" : "published",
                      }))
                    }
                    className="w-full rounded-xl border border-[#C8D4E6] bg-white px-3 py-2 text-xs font-medium outline-none focus:border-[#071F49]"
                  >
                    <option value="published">
                      {isAr ? "منشور (يظهر فوراً في التطبيق والموقع)" : "Published (Live Now)"}
                    </option>
                    <option value="draft">{isAr ? "مسودة (مخفي)" : "Draft (Hidden)"}</option>
                  </select>
                </label>

                <label className="space-y-1 text-xs font-bold text-[#17243A]">
                  <span>{isAr ? "المدة الإجمالية (عربي)" : "Total Duration Label"}</span>
                  <input
                    value={editing.totalDurationLabel.ar}
                    onChange={(e) =>
                      setEditing((p) => ({
                        ...p,
                        totalDurationLabel: { ...p.totalDurationLabel, ar: e.target.value },
                      }))
                    }
                    placeholder={isAr ? "مثال: ساعة و20 دقيقة" : "1h 20m"}
                    className="w-full rounded-xl border border-[#C8D4E6] bg-white px-3 py-2 text-xs font-medium outline-none focus:border-[#071F49]"
                  />
                </label>

                <label className="space-y-1 text-xs font-bold text-[#17243A]">
                  <span>{isAr ? "المستوى (عربي)" : "Level"}</span>
                  <input
                    value={editing.level.ar}
                    onChange={(e) =>
                      setEditing((p) => ({ ...p, level: { ...p.level, ar: e.target.value } }))
                    }
                    className="w-full rounded-xl border border-[#C8D4E6] bg-white px-3 py-2 text-xs font-medium outline-none focus:border-[#071F49]"
                  />
                </label>

                <label className="space-y-1 text-xs font-bold text-[#17243A]">
                  <span>{isAr ? "ترتيب العرض" : "Display Order"}</span>
                  <input
                    type="number"
                    value={editing.order ?? 0}
                    onChange={(e) => setEditing((p) => ({ ...p, order: Number(e.target.value) || 0 }))}
                    className="w-full rounded-xl border border-[#C8D4E6] bg-white px-3 py-2 text-xs font-medium outline-none focus:border-[#071F49]"
                  />
                </label>
              </div>

              {/* Summaries */}
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-1 text-xs font-bold text-[#17243A]">
                  <span>{isAr ? "ملخص الكورس (عربي)" : "Summary (AR)"}</span>
                  <textarea
                    rows={3}
                    value={editing.summary.ar}
                    onChange={(e) =>
                      setEditing((p) => ({ ...p, summary: { ...p.summary, ar: e.target.value } }))
                    }
                    className="w-full rounded-xl border border-[#C8D4E6] bg-white px-3 py-2 text-xs font-medium outline-none focus:border-[#071F49]"
                  />
                </label>
                <label className="space-y-1 text-xs font-bold text-[#17243A]">
                  <span>{isAr ? "ملخص الكورس (إنجليزي)" : "Summary (EN)"}</span>
                  <textarea
                    rows={3}
                    value={editing.summary.en}
                    onChange={(e) =>
                      setEditing((p) => ({ ...p, summary: { ...p.summary, en: e.target.value } }))
                    }
                    className="w-full rounded-xl border border-[#C8D4E6] bg-white px-3 py-2 text-xs font-medium outline-none focus:border-[#071F49]"
                  />
                </label>
              </div>

              <label className="block space-y-1 text-xs font-bold text-[#17243A]">
                <span>
                  {isAr
                    ? "الأدوات البارزة (مفصولة بفاصلة ,)"
                    : "Highlighted Tools (comma-separated)"}
                </span>
                <input
                  value={toolsInput}
                  onChange={(e) => setToolsInput(e.target.value)}
                  placeholder="Meta Ads, Google Ads, Remotion, GA4"
                  className="w-full rounded-xl border border-[#C8D4E6] bg-white px-3 py-2 text-xs font-medium outline-none focus:border-[#071F49]"
                />
              </label>

              {/* Verified 3D Icon Picker */}
              <div className="space-y-2">
                <p className="text-xs font-bold text-[#17243A]">
                  {isAr ? "أيقونة الكورس (3D المعتمدة)" : "Course 3D Icon"}
                </p>
                <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
                  {VERIFIED_COURSE_ICONS.map((icon) => {
                    const active = editing.iconSrc === icon.path;
                    return (
                      <button
                        key={icon.path}
                        type="button"
                        onClick={() => setEditing((p) => ({ ...p, iconSrc: icon.path }))}
                        title={isAr ? icon.labelAr : icon.labelEn}
                        className={cn(
                          "flex cursor-pointer flex-col items-center gap-1 rounded-xl border p-2 transition",
                          active
                            ? "border-[#071F49] bg-[#F7F9FC] ring-2 ring-[#071F49]/20"
                            : "border-[#DCE4F0] bg-white hover:border-[#94A7C2]"
                        )}
                      >
                        <img
                          src={withBasePath(icon.path)}
                          alt={icon.labelEn}
                          className="h-9 w-9 object-contain"
                        />
                        <span className="line-clamp-1 text-[9px] font-bold text-[#4A6284]">
                          {isAr ? icon.labelAr : icon.labelEn}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Lessons & YouTube Video URLs Manager */}
              <div className="space-y-3 border-t border-[#DCE4F0] pt-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="inline-flex items-center gap-2 text-sm font-black text-[#071F49]">
                      <Film className="h-4 w-4" />
                      {isAr
                        ? `الدروس وروابط الفيديو (${editing.lessons.length})`
                        : `Lessons & Video URLs (${editing.lessons.length})`}
                    </h3>
                    <p className="text-[11px] text-[#4A6284]">
                      {isAr
                        ? "ضع رابط YouTube أو Bunny Stream مباشرة — يتم تحويله للتشغيل المدمج تلقائياً."
                        : "Paste any YouTube or Bunny Stream URL — auto-converted to embed player."}
                    </p>
                  </div>
                  <Button type="button" variant="secondary" onClick={addLesson}>
                    <Plus className="h-4 w-4" />
                    <span>{isAr ? "إضافة درس" : "Add Lesson"}</span>
                  </Button>
                </div>

                <div className="space-y-3">
                  {editing.lessons.map((lesson, idx) => {
                    const previewEmbed = normalizeCourseVideoUrl(lesson.videoUrl);
                    const firstPrompt = lesson.prompts?.[0];
                    return (
                      <div
                        key={lesson.id || idx}
                        className="space-y-3 rounded-2xl border border-[#C8D4E6] bg-[#F7F9FC] p-4"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 text-xs font-black text-[#071F49]">
                            <BookOpen className="h-3.5 w-3.5" />
                            {isAr ? `درس: ${lesson.title.ar || "جديد"}` : `Lesson: ${lesson.title.en || "New"}`}
                          </span>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => moveLesson(idx, -1)}
                              disabled={idx === 0}
                              aria-label="Move up"
                              className="cursor-pointer rounded-lg border border-[#C8D4E6] bg-white p-1 text-[#071F49] disabled:opacity-40"
                            >
                              <ArrowUp className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => moveLesson(idx, 1)}
                              disabled={idx === editing.lessons.length - 1}
                              aria-label="Move down"
                              className="cursor-pointer rounded-lg border border-[#C8D4E6] bg-white p-1 text-[#071F49] disabled:opacity-40"
                            >
                              <ArrowDown className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => removeLesson(idx)}
                              aria-label="Remove lesson"
                              className="cursor-pointer rounded-lg border border-[#C8D4E6] bg-white p-1 text-[#4A6284] hover:border-[#071F49] hover:text-[#071F49]"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">
                          <input
                            value={lesson.title.ar}
                            onChange={(e) =>
                              updateLesson(idx, { title: { ...lesson.title, ar: e.target.value } })
                            }
                            placeholder={isAr ? "عنوان الدرس بالعربي" : "Lesson Arabic title"}
                            className="rounded-xl border border-[#C8D4E6] bg-white px-3 py-2 text-xs outline-none focus:border-[#071F49]"
                          />
                          <input
                            value={lesson.title.en}
                            onChange={(e) =>
                              updateLesson(idx, { title: { ...lesson.title, en: e.target.value } })
                            }
                            placeholder={isAr ? "عنوان الدرس بالإنجليزي" : "Lesson English title"}
                            className="rounded-xl border border-[#C8D4E6] bg-white px-3 py-2 text-xs outline-none focus:border-[#071F49]"
                          />

                          <div className="sm:col-span-2 space-y-2 rounded-xl border border-dashed border-[#94A7C2] bg-white p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-[11px] font-bold text-[#071F49]">
                                {isAr
                                  ? "رفع ملف فيديو MP4 مباشرة (يُرفع لسيرفرك media.ahmedelgarhy.com)"
                                  : "Upload MP4 directly to media.ahmedelgarhy.com"}
                              </span>
                              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#071F49] px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#0A2858]">
                                <Upload className="h-3.5 w-3.5" />
                                <span>
                                  {uploadProgress[idx] !== null &&
                                  uploadProgress[idx] !== undefined &&
                                  uploadProgress[idx]! < 100
                                    ? isAr
                                      ? `جارٍ الرفع ${uploadProgress[idx]}%`
                                      : `Uploading ${uploadProgress[idx]}%`
                                    : isAr
                                      ? "اختر ملف فيديو"
                                      : "Choose Video File"}
                                </span>
                                <input
                                  type="file"
                                  accept="video/mp4,video/webm,video/quicktime"
                                  className="hidden"
                                  onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) handleUploadLessonVideo(idx, file);
                                    e.target.value = "";
                                  }}
                                />
                              </label>
                            </div>

                            {uploadProgress[idx] !== null && uploadProgress[idx] !== undefined && (
                              <div className="h-2 w-full overflow-hidden rounded-full bg-[#DCE4F0]">
                                <div
                                  className="h-full rounded-full bg-[#071F49] transition-all duration-200"
                                  style={{ width: `${uploadProgress[idx]}%` }}
                                />
                              </div>
                            )}

                            {uploadErrors[idx] && (
                              <p className="text-[11px] font-semibold text-[#071F49]">{uploadErrors[idx]}</p>
                            )}

                            <input
                              value={lesson.videoUrl || ""}
                              onChange={(e) => updateLesson(idx, { videoUrl: e.target.value })}
                              placeholder="https://media.ahmedelgarhy.com/... or YouTube / Bunny URL"
                              dir="ltr"
                              className="w-full rounded-lg border border-[#C8D4E6] bg-[#F7F9FC] px-3 py-2 font-mono text-base sm:text-xs outline-none focus:border-[#071F49]"
                            />
                          </div>

                          <select
                            value={lesson.access}
                            onChange={(e) =>
                              updateLesson(idx, { access: e.target.value as CourseAccessTier })
                            }
                            className="rounded-xl border border-[#C8D4E6] bg-white px-3 py-2 text-xs outline-none focus:border-[#071F49]"
                          >
                            <option value="web_free">
                              {isAr ? "مفتوح على الويب والتطبيق" : "Web & App Free"}
                            </option>
                            <option value="app_free">
                              {isAr ? "مجاني داخل التطبيق فقط" : "App Free"}
                            </option>
                            <option value="vip_exclusive">
                              {isAr ? "ماستر كلاس VIP ($0.99)" : "VIP Exclusive ($0.99)"}
                            </option>
                          </select>

                          <input
                            type="number"
                            min={1}
                            value={lesson.durationMinutes}
                            onChange={(e) =>
                              updateLesson(idx, { durationMinutes: Number(e.target.value) || 15 })
                            }
                            placeholder={isAr ? "المدة بالدقائق" : "Duration (min)"}
                            className="rounded-xl border border-[#C8D4E6] bg-white px-3 py-2 text-xs outline-none focus:border-[#071F49]"
                          />
                        </div>

                        {previewEmbed && previewEmbed !== lesson.videoUrl && (
                          <p className="truncate font-mono text-[10px] text-[#4A6284]">
                            {isAr ? "رابط التشغيل المدمج: " : "Embed URL: "}
                            {previewEmbed}
                          </p>
                        )}

                        <textarea
                          rows={2}
                          value={lesson.summary.ar}
                          onChange={(e) =>
                            updateLesson(idx, { summary: { ...lesson.summary, ar: e.target.value } })
                          }
                          placeholder={isAr ? "ملخص قصير للدرس..." : "Short lesson summary..."}
                          className="w-full rounded-xl border border-[#C8D4E6] bg-white px-3 py-2 text-xs outline-none focus:border-[#071F49]"
                        />

                        {/* Optional Prompt Box */}
                        <div className="space-y-2 rounded-xl border border-[#DCE4F0] bg-white p-3">
                          <p className="text-[11px] font-bold text-[#071F49]">
                            {isAr ? "برومبت اختياري جاهز للنسخ داخل الدرس" : "Optional Copyable Prompt"}
                          </p>
                          <div className="grid gap-2 sm:grid-cols-2">
                            <input
                              value={firstPrompt?.title.ar || ""}
                              onChange={(e) => updateLessonPrompt(idx, { titleAr: e.target.value })}
                              placeholder={isAr ? "عنوان البرومبت" : "Prompt title"}
                              className="rounded-lg border border-[#C8D4E6] px-2.5 py-1.5 text-xs outline-none focus:border-[#071F49]"
                            />
                            <input
                              value={firstPrompt?.targetTool || ""}
                              onChange={(e) => updateLessonPrompt(idx, { targetTool: e.target.value })}
                              placeholder="Google AI Studio / Meta Ads"
                              className="rounded-lg border border-[#C8D4E6] px-2.5 py-1.5 text-xs outline-none focus:border-[#071F49]"
                            />
                          </div>
                          <textarea
                            rows={2}
                            value={firstPrompt?.promptText || ""}
                            onChange={(e) => updateLessonPrompt(idx, { promptText: e.target.value })}
                            placeholder={isAr ? "نص البرومبت الكامل..." : "Full prompt text..."}
                            className="w-full rounded-lg border border-[#C8D4E6] px-2.5 py-1.5 font-mono text-[11px] outline-none focus:border-[#071F49]"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </form>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
