"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Capacitor } from "@capacitor/core";
import { Browser } from "@capacitor/browser";
import { StatusBar, Style } from "@capacitor/status-bar";
import { Haptics, ImpactStyle } from "@capacitor/haptics";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Bookmark,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Code2,
  Compass,
  Copy,
  ExternalLink,
  Film,
  Globe,
  Home,
  Layers,
  Lock,
  LogOut,
  Moon,
  Play,
  Radio,
  Search,
  ShieldCheck,
  Smartphone,
  Store,
  Sun,
  Terminal,
  Trash2,
  Upload,
  User,
  Wrench,
  X,
} from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { useTheme } from "@/components/theme/ThemeContext";
import { useAuth } from "@/lib/firebase/auth-context";
import {
  isDirectVideoUrl,
  normalizeCourseVideoUrl,
  subscribePublishedCourses,
} from "@/lib/firebase/firestore-service";
import {
  getCatalogRealMetrics,
  getCourseRealMetrics,
  hasRealVideo,
} from "@/lib/courses/course-metrics";
import { BrandWordmark } from "@/components/layout/BrandLogo";
import { FuturisticAuthPortal } from "@/components/auth/FuturisticAuthPortal";
import { withBasePath } from "@/lib/base-path";
import {
  COURSE_CATEGORIES,
  COURSES_CATALOG,
  FREE_CORE_TOOLS,
  NATIVE_WIDGET_CARDS,
  type CourseCategoryId,
  type CourseDetail,
  type CourseLesson,
} from "@/data/courses";
import { cn } from "@/lib/utils";

type AppTab = "home" | "courses" | "prompts" | "ecosystem" | "account";

const APP_DONE_KEY = "ae_native_app_done_v1";
const APP_BM_KEY = "ae_native_app_bm_v1";
const APP_LAST_COURSE_KEY = "ae_native_app_last_course_v1";
const WHATSAPP_URL = "https://wa.me/mr.elgarhy";

async function tapHaptic() {
  try {
    if (Capacitor.isNativePlatform()) {
      await Haptics.impact({ style: ImpactStyle.Light });
    }
  } catch {
    // Ignore on web
  }
}

export function NativeAppShellClient() {
  const { locale, dir, toggleLocale } = useLocale();
  const { theme, toggleTheme } = useTheme();
  const { user, isAdmin, logout, deleteOwnAccount } = useAuth();
  const isAr = locale === "ar";
  const isDark = theme === "dark";
  const BackIcon = isAr ? ChevronRight : ChevronLeft;
  const NextArrow = isAr ? ArrowLeft : ArrowRight;

  // Deterministic SSR defaults to prevent React #418 hydration mismatches
  const [courses, setCourses] = useState<CourseDetail[]>(COURSES_CATALOG);
  const [homeCategory, setHomeCategory] = useState<"all" | CourseCategoryId>("all");
  const [activeTab, setActiveTab] = useState<AppTab>("home");
  const [isNative, setIsNative] = useState(false);
  const [selectedCourseSlug, setSelectedCourseSlug] = useState<string | null>(null);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
  const [courseInnerTab, setCourseInnerTab] = useState<"episodes" | "prompts" | "overview">("episodes");
  const videoRef = React.useRef<HTMLVideoElement | null>(null);
  const [lastCourseSlug, setLastCourseSlug] = useState<string>(COURSES_CATALOG[0].slug);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [bookmarkedSlugs, setBookmarkedSlugs] = useState<string[]>([]);
  const [courseSearch, setCourseSearch] = useState("");
  const [courseCategory, setCourseCategory] = useState<"all" | CourseCategoryId>("all");
  const [promptSearch, setPromptSearch] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [deleteSheetOpen, setDeleteSheetOpen] = useState(false);
  const [deletePassword, setDeletePassword] = useState("");
  const [deleteBusy, setDeleteBusy] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [pendingQueryCourse, setPendingQueryCourse] = useState<string | null>(null);

  // Native In-App Auth Sheet state (never leaves /app to website!)
  const [authSheetOpen, setAuthSheetOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register" | "reset">("login");

  const openAuthSheet = (mode: "login" | "register" | "reset" = "login") => {
    tapHaptic();
    setAuthMode(mode);
    setAuthSheetOpen(true);
  };

  const openWebOrExternal = async (pathOrUrl: string) => {
    tapHaptic();
    const targetUrl = pathOrUrl.startsWith("http")
      ? pathOrUrl
      : `https://ahmedelgarhy.com${pathOrUrl}`;
    if (isNative) {
      try {
        await Browser.open({ url: targetUrl });
        return;
      } catch {
        // Fallback below
      }
    }
    window.open(targetUrl, "_blank", "noopener,noreferrer");
  };

  useEffect(() => {
    const unsub = subscribePublishedCourses((liveCourses) => {
      setCourses(liveCourses);
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    try {
      const slugParam = new URLSearchParams(window.location.search).get("course");
      if (slugParam) setPendingQueryCourse(slugParam);
    } catch {
      // Ignore query parsing errors
    }
  }, []);

  useEffect(() => {
    if (!pendingQueryCourse) return;
    const match = courses.find((c) => c.slug === pendingQueryCourse);
    if (match) {
      setSelectedCourseSlug(match.slug);
      setSelectedLessonId(match.lessons[0]?.id || null);
      setLastCourseSlug(match.slug);
      setPendingQueryCourse(null);
    }
  }, [pendingQueryCourse, courses]);

  useEffect(() => {
    try {
      const native = Capacitor.isNativePlatform();
      setIsNative(native);
      if (native) {
        StatusBar.setStyle({ style: isDark ? Style.Dark : Style.Light }).catch(() => undefined);
      }
    } catch {
      // Safe web fallback
    }
  }, [isDark]);

  useEffect(() => {
    try {
      const savedDone = window.localStorage.getItem(APP_DONE_KEY);
      if (savedDone) setCompletedIds(JSON.parse(savedDone) as string[]);

      const savedBm = window.localStorage.getItem(APP_BM_KEY);
      if (savedBm) setBookmarkedSlugs(JSON.parse(savedBm) as string[]);

      const savedLast = window.localStorage.getItem(APP_LAST_COURSE_KEY);
      if (savedLast) {
        setLastCourseSlug(savedLast);
      }
    } catch {
      // Ignore storage access restrictions
    }
  }, []);

  const catalogMetrics = useMemo(() => getCatalogRealMetrics(courses), [courses]);

  const totalLessons = useMemo(
    () => courses.reduce((acc, c) => acc + c.lessons.length, 0),
    [courses]
  );

  const firstLiveCourse: CourseDetail | null = useMemo(() => {
    return courses.find((c) => getCourseRealMetrics(c).isLive) || null;
  }, [courses]);

  const overallProgress = catalogMetrics.liveVideosCount
    ? Math.round((completedIds.length / catalogMetrics.liveVideosCount) * 100)
    : 0;

  const lastCourse: CourseDetail = useMemo(() => {
    return courses.find((c) => c.slug === lastCourseSlug) || firstLiveCourse || courses[0] || COURSES_CATALOG[0];
  }, [courses, lastCourseSlug, firstLiveCourse]);

  const selectedCourse: CourseDetail | null = useMemo(() => {
    if (!selectedCourseSlug) return null;
    return courses.find((c) => c.slug === selectedCourseSlug) || null;
  }, [courses, selectedCourseSlug]);

  const selectedCourseMetrics = useMemo(
    () => (selectedCourse ? getCourseRealMetrics(selectedCourse) : null),
    [selectedCourse]
  );

  const activeLesson: CourseLesson | null = useMemo(() => {
    if (!selectedCourse) return null;
    return (
      selectedCourse.lessons.find((l) => l.id === selectedLessonId) ||
      selectedCourse.lessons[0] ||
      null
    );
  }, [selectedCourse, selectedLessonId]);

  const homeFeaturedCourses = useMemo(() => {
    const base =
      homeCategory === "all"
        ? courses
        : courses.filter((c) => c.categoryId === homeCategory);
    return [...base].sort((a, b) => {
      const aLive = getCourseRealMetrics(a).isLive ? 1 : 0;
      const bLive = getCourseRealMetrics(b).isLive ? 1 : 0;
      return bLive - aLive;
    });
  }, [courses, homeCategory]);

  const filteredCourses = useMemo(() => {
    const q = courseSearch.trim().toLowerCase();
    const base = courses.filter((course) => {
      if (courseCategory !== "all" && course.categoryId !== courseCategory) return false;
      if (!q) return true;
      return [
        course.title.ar,
        course.title.en,
        course.shortTitle.ar,
        course.shortTitle.en,
        course.summary.ar,
        ...course.keywords,
        ...course.toolsHighlight,
      ]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
    return [...base].sort((a, b) => {
      const aLive = getCourseRealMetrics(a).isLive ? 1 : 0;
      const bLive = getCourseRealMetrics(b).isLive ? 1 : 0;
      return bLive - aLive;
    });
  }, [courses, courseSearch, courseCategory]);

  const allPrompts = useMemo(() => {
    const list: Array<{
      id: string;
      courseSlug: string;
      courseTitle: string;
      title: string;
      targetTool: string;
      usageNote: string;
      promptText: string;
    }> = [];
    for (const c of courses) {
      for (const l of c.lessons) {
        for (const p of l.prompts) {
          list.push({
            id: `${c.slug}-${p.id}`,
            courseSlug: c.slug,
            courseTitle: isAr ? c.shortTitle.ar : c.shortTitle.en,
            title: isAr ? p.title.ar : p.title.en,
            targetTool: p.targetTool,
            usageNote: isAr ? p.usageNote.ar : p.usageNote.en,
            promptText: p.promptText,
          });
        }
      }
    }
    const q = promptSearch.trim().toLowerCase();
    if (!q) return list;
    return list.filter((item) =>
      [item.title, item.courseTitle, item.targetTool, item.usageNote, item.promptText]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [courses, isAr, promptSearch]);

  const openCourse = (slug: string) => {
    tapHaptic();
    const course = courses.find((c) => c.slug === slug);
    if (!course) return;
    setSelectedCourseSlug(slug);
    setSelectedLessonId(course.lessons[0]?.id || null);
    setCourseInnerTab("episodes");
    setLastCourseSlug(slug);
    try {
      window.localStorage.setItem(APP_LAST_COURSE_KEY, slug);
    } catch {
      // Ignore storage error
    }
  };

  const seekVideoTo = (timeStr: string) => {
    const parts = timeStr.split(":").map((n) => parseInt(n, 10));
    if (parts.some((n) => Number.isNaN(n))) return;
    const secs =
      parts.length === 3
        ? parts[0] * 3600 + parts[1] * 60 + parts[2]
        : parts.length === 2
          ? parts[0] * 60 + parts[1]
          : parts[0];
    if (videoRef.current) {
      videoRef.current.currentTime = secs;
      videoRef.current.play().catch(() => undefined);
    }
  };

  const getLessonPoster = (lesson: CourseLesson): string | undefined => {
    if (
      lesson.videoUrl &&
      lesson.videoUrl.startsWith("https://media.ahmedelgarhy.com/") &&
      /\/ep\d+\.mp4$/i.test(lesson.videoUrl)
    ) {
      return lesson.videoUrl.replace(/\.mp4$/i, "-poster.jpg");
    }
    return undefined;
  };

  const toggleLessonDone = (lessonId: string) => {
    tapHaptic();
    setCompletedIds((prev) => {
      const next = prev.includes(lessonId)
        ? prev.filter((id) => id !== lessonId)
        : [...prev, lessonId];
      try {
        window.localStorage.setItem(APP_DONE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
  };

  const toggleCourseBookmark = (slug: string) => {
    tapHaptic();
    setBookmarkedSlugs((prev) => {
      const next = prev.includes(slug)
        ? prev.filter((s) => s !== slug)
        : [...prev, slug];
      try {
        window.localStorage.setItem(APP_BM_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
  };

  const handleDeleteAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    setDeleteError(null);
    setDeleteBusy(true);
    try {
      await deleteOwnAccount(deletePassword.trim() || undefined);
      setDeletePassword("");
      setDeleteSheetOpen(false);
    } catch (err: unknown) {
      const code =
        typeof err === "object" && err && "code" in err
          ? String((err as { code: string }).code)
          : "";
      if (code === "auth/requires-recent-login") {
        setDeleteError(
          isAr
            ? "لأمان حسابك، أدخل كلمة المرور الحالية لتأكيد الحذف النهائي."
            : "For security, please enter your current password to confirm account deletion."
        );
      } else if (code === "auth/wrong-password" || code === "auth/invalid-credential") {
        setDeleteError(
          isAr ? "كلمة المرور غير صحيحة. حاول مرة أخرى." : "Incorrect password. Please try again."
        );
      } else {
        setDeleteError(
          isAr
            ? "تعذر حذف الحساب حالياً. جرّب تسجيل الخروج والدخول مجدداً ثم إعادة المحاولة."
            : "Could not delete account right now. Please sign out, sign back in, and try again."
        );
      }
    } finally {
      setDeleteBusy(false);
    }
  };

  const handleCopy = async (id: string, text: string) => {
    tapHaptic();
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
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((curr) => (curr === id ? null : curr));
    }, 2000);
  };

  const navTabs: Array<{ key: AppTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { key: "home", label: isAr ? "الرئيسية" : "Home", icon: Home },
    { key: "courses", label: isAr ? "الأكاديمية" : "Courses", icon: BookOpen },
    { key: "prompts", label: isAr ? "البرومبتات" : "Prompts", icon: Terminal },
    { key: "ecosystem", label: isAr ? "الخدمات" : "Services", icon: Compass },
    { key: "account", label: isAr ? "حسابي" : "Profile", icon: User },
  ];

  // Clean surface tokens respecting both Light & Dark modes
  const shellBg = isDark ? "bg-[#04122B] text-white" : "bg-[#EEF2F7] text-[#17243A]";
  const frameBg = isDark ? "bg-[#071F49]" : "bg-[#F7F9FC]";
  const cardBg = isDark
    ? "bg-[#0A2858] border-[#C8D4E6]/20 text-white"
    : "bg-white border-[#D6E0EC] text-[#071F49]";
  const mutedText = isDark ? "text-[#C8D4E6]" : "text-[#4A6284]";

  return (
    <div
      data-native-app-shell="true"
      dir={dir}
      className={cn("min-h-screen w-full transition-colors", shellBg)}
    >
      {/* Centered sleek phone frame on desktop; full edge-to-edge native viewport on iPhone/Android */}
      <div
        className={cn(
          "relative mx-auto flex min-h-screen w-full flex-col md:max-w-[460px] md:shadow-[0_30px_90px_-20px_rgba(4,18,43,0.45)]",
          frameBg
        )}
      >
        {/* Sticky Safe-Area Top Header (prevents status bar / clock / 5G overlap) */}
        {!selectedCourse && (
          <header
            className={cn(
              "sticky top-0 z-30 border-b backdrop-blur-xl transition-colors",
              isDark
                ? "border-[#C8D4E6]/15 bg-[#071F49]/95"
                : "border-[#DCE4F0] bg-[#F7F9FC]/95"
            )}
            style={{ paddingTop: "max(env(safe-area-inset-top), 12px)" }}
          >
            <div className="flex h-14 items-center justify-between gap-1.5 px-3">
              <button
                type="button"
                onClick={() => {
                  tapHaptic();
                  setActiveTab("home");
                }}
                aria-label="Ahmed Elgarhy"
                className="flex shrink-0 cursor-pointer items-center"
              >
                <span
                  className={cn(
                    "relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-[13px] border transition-transform active:scale-95",
                    isDark
                      ? "border-[#C8D4E6]/35 bg-[#071F49] shadow-[0_8px_22px_-8px_rgba(59,130,246,0.55),inset_0_1px_0_rgba(255,255,255,0.28)]"
                      : "border-[#071F49]/20 bg-[#071F49] shadow-[0_10px_22px_-10px_rgba(7,31,73,0.45),inset_0_1px_0_rgba(200,212,230,0.4)]"
                  )}
                >
                  <img
                    src={withBasePath("/brand/ae-infinity.png")}
                    alt="Ahmed Elgarhy"
                    className="h-7 w-7 object-contain"
                  />
                </span>
              </button>

              <div className="flex shrink-0 items-center gap-1.5">
                {user ? (
                  <button
                    type="button"
                    onClick={() => {
                      tapHaptic();
                      setActiveTab("account");
                    }}
                    className={cn(
                      "inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border px-2.5 text-[10px] font-extrabold transition",
                      cardBg
                    )}
                  >
                    <User className="h-3.5 w-3.5 shrink-0 text-[#60A5FA]" />
                    <span className="whitespace-nowrap">{isAr ? "حسابي" : "Account"}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => openAuthSheet("login")}
                    className="ae-btn-primary inline-flex h-8 cursor-pointer items-center gap-1 rounded-full bg-[#071F49] px-3 text-[11px] font-extrabold text-white transition"
                  >
                    <User className="h-3.5 w-3.5 shrink-0" />
                    <span className="whitespace-nowrap">{isAr ? "دخول" : "Sign In"}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    tapHaptic();
                    toggleTheme();
                  }}
                  aria-label={isAr ? "تبديل المظهر" : "Toggle Theme"}
                  className={cn(
                    "flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border",
                    cardBg
                  )}
                >
                  {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    tapHaptic();
                    setNotificationsOpen(true);
                  }}
                  aria-label={isAr ? "الإشعارات" : "Notifications"}
                  className={cn(
                    "relative flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border",
                    cardBg
                  )}
                >
                  <Bell className="h-3.5 w-3.5" />
                  <span className="absolute end-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
                </button>
              </div>
            </div>
          </header>
        )}

        {/* Main Scroll Area */}
        <main className="flex-1 overflow-y-auto pb-24">
          {/* FULL-SCREEN COURSE VIDEO PLAYER VIEW */}
          {selectedCourse && activeLesson ? (
            <div className="min-h-full">
              {/* Sticky Top Cinema Video Stage (stays pinned while scrolling episodes/prompts) */}
              {(() => {
                const lessonsList = selectedCourse.lessons;
                const activeIdx = Math.max(
                  0,
                  lessonsList.findIndex((l) => l.id === activeLesson.id)
                );
                const prevLesson = activeIdx > 0 ? lessonsList[activeIdx - 1] : null;
                const nextLesson = activeIdx < lessonsList.length - 1 ? lessonsList[activeIdx + 1] : null;
                const doneInCourse = lessonsList.filter((l) => completedIds.includes(l.id)).length;
                const coursePct = lessonsList.length
                  ? Math.round((doneInCourse / lessonsList.length) * 100)
                  : 0;
                const activePoster = getLessonPoster(activeLesson);

                return (
                  <>
                    <div
                      className="sticky top-0 z-30 bg-[#04122B] text-white shadow-[0_12px_32px_-12px_rgba(4,18,43,0.65)]"
                      style={{ paddingTop: "max(env(safe-area-inset-top), 6px)" }}
                    >
                      {/* Clean Top Navigation Bar (never overlaps video controls!) */}
                      <div className="flex h-11 items-center justify-between gap-2 px-3">
                        <button
                          type="button"
                          onClick={() => {
                            tapHaptic();
                            setSelectedCourseSlug(null);
                          }}
                          aria-label={isAr ? "رجوع" : "Back"}
                          className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
                        >
                          <BackIcon className="h-4 w-4" />
                        </button>
                        <p className="min-w-0 flex-1 truncate text-center text-xs font-extrabold text-white/95">
                          {isAr ? selectedCourse.shortTitle.ar : selectedCourse.shortTitle.en}
                        </p>
                        <button
                          type="button"
                          onClick={() => toggleCourseBookmark(selectedCourse.slug)}
                          aria-label={isAr ? "حفظ" : "Bookmark"}
                          className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
                        >
                          <Bookmark
                            className={cn(
                              "h-3.5 w-3.5",
                              bookmarkedSlugs.includes(selectedCourse.slug)
                                ? "fill-white text-white"
                                : "text-white"
                            )}
                          />
                        </button>
                      </div>

                      {/* 16:9 Cinema Video Player */}
                      <div className="relative aspect-video w-full overflow-hidden bg-[#020B1C]">
                        {activeLesson.videoUrl ? (
                          isDirectVideoUrl(activeLesson.videoUrl) ? (
                            <video
                              ref={videoRef}
                              key={activeLesson.videoUrl}
                              src={activeLesson.videoUrl}
                              poster={activePoster}
                              controls
                              playsInline
                              preload="metadata"
                              className="h-full w-full bg-[#020B1C] object-contain"
                            />
                          ) : (
                            <iframe
                              src={normalizeCourseVideoUrl(activeLesson.videoUrl)}
                              title={isAr ? activeLesson.title.ar : activeLesson.title.en}
                              className="h-full w-full"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                            />
                          )
                        ) : (
                          <div className="flex h-full flex-col items-center justify-center gap-2.5 bg-gradient-to-br from-[#071F49] via-[#04122B] to-[#020B1C] px-6 text-center">
                            <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#C8D4E6]/30 bg-white/10 text-white">
                              <Clock className="h-5 w-5 text-[#60A5FA]" />
                            </span>
                            <p className="text-xs font-black text-white">
                              {isAr ? "جاري تجهيز ورفع فيديو هذه الحلقة" : "Episode video is being produced"}
                            </p>
                            <p className="text-[11px] text-[#C8D4E6]">
                              {isAr
                                ? "يمكنك تصفح البرومبتات والأدوات والملخص بالأسفل الآن"
                                : "Prompts, tools & syllabus are already available below"}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Thin Course Progress Line */}
                      <div className="h-1 w-full bg-white/10">
                        <div
                          className="h-full bg-[#60A5FA] transition-all duration-300"
                          style={{ width: `${coursePct}%` }}
                        />
                      </div>
                    </div>

                    {/* Course Meta + Active Episode Header + Controls */}
                    <div className={cn("space-y-4 px-4 pb-8 pt-4", frameBg)}>
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={cn(
                              "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-extrabold",
                              isDark ? "bg-[#0A2858] text-[#60A5FA]" : "bg-[#071F49] text-white"
                            )}
                          >
                            <Film className="h-3 w-3" />
                            <span>
                              {isAr
                                ? `الحلقة ${activeIdx + 1} من ${lessonsList.length}`
                                : `Episode ${activeIdx + 1} of ${lessonsList.length}`}
                            </span>
                          </span>
                          <span className={cn("text-[11px] font-bold", mutedText)}>
                            {selectedCourseMetrics?.isLive
                              ? `${selectedCourseMetrics.uploadedVideoCount} ${isAr ? "فيديو متاح" : "live"} · ${coursePct}% ${isAr ? "مكتمل" : "done"}`
                              : `${coursePct}% ${isAr ? "مكتمل" : "done"}`}
                          </span>
                        </div>

                        <h1 className={cn("text-base font-black leading-snug", isDark ? "text-white" : "text-[#071F49]")}>
                          {isAr ? activeLesson.title.ar : activeLesson.title.en}
                        </h1>

                        {/* Quick Action Row: Prev / Next / Mark Done */}
                        <div className="flex items-center gap-2 pt-0.5">
                          <button
                            type="button"
                            onClick={() => toggleLessonDone(activeLesson.id)}
                            className={cn(
                              "inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-[11px] font-extrabold transition",
                              completedIds.includes(activeLesson.id)
                                ? isDark
                                  ? "border-white bg-white text-[#071F49]"
                                  : "border-[#071F49] bg-[#071F49] text-white"
                                : cardBg
                            )}
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>
                              {completedIds.includes(activeLesson.id)
                                ? isAr
                                  ? "تم إكمال الحلقة"
                                  : "Completed"
                                : isAr
                                  ? "تحديد كمكتمل"
                                  : "Mark Done"}
                            </span>
                          </button>

                          <button
                            type="button"
                            disabled={!prevLesson}
                            onClick={() => {
                              if (!prevLesson) return;
                              tapHaptic();
                              setSelectedLessonId(prevLesson.id);
                            }}
                            className={cn(
                              "inline-flex cursor-pointer items-center gap-1 rounded-xl border px-3 py-2 text-[11px] font-bold transition disabled:opacity-35",
                              cardBg
                            )}
                          >
                            <span>{isAr ? "السابقة" : "Prev"}</span>
                          </button>

                          <button
                            type="button"
                            disabled={!nextLesson}
                            onClick={() => {
                              if (!nextLesson) return;
                              tapHaptic();
                              setSelectedLessonId(nextLesson.id);
                            }}
                            className={cn(
                              "inline-flex cursor-pointer items-center gap-1 rounded-xl border px-3 py-2 text-[11px] font-bold transition disabled:opacity-35",
                              cardBg
                            )}
                          >
                            <span>{isAr ? "التالية" : "Next"}</span>
                          </button>
                        </div>
                      </div>

                      {/* Clean 3-Tab Segmented Switcher (Episodes FIRST!) */}
                      <div
                        className={cn(
                          "grid grid-cols-3 gap-1 rounded-2xl border p-1",
                          isDark ? "border-[#C8D4E6]/20 bg-[#04122B]" : "border-[#DCE4F0] bg-[#E8EEF6]"
                        )}
                      >
                        {(
                          [
                            {
                              id: "episodes",
                              label: isAr ? `الحلقات (${lessonsList.length})` : `Episodes (${lessonsList.length})`,
                            },
                            {
                              id: "prompts",
                              label: isAr
                                ? `البرومبتات (${activeLesson.prompts.length})`
                                : `Prompts (${activeLesson.prompts.length})`,
                            },
                            {
                              id: "overview",
                              label: isAr ? "الفصول والملخص" : "Chapters",
                            },
                          ] as const
                        ).map((t) => {
                          const active = courseInnerTab === t.id;
                          return (
                            <button
                              key={t.id}
                              type="button"
                              onClick={() => {
                                tapHaptic();
                                setCourseInnerTab(t.id);
                              }}
                              className={cn(
                                "cursor-pointer rounded-xl px-2 py-2 text-[11px] font-extrabold transition",
                                active
                                  ? isDark
                                    ? "bg-white text-[#071F49] shadow-xs"
                                    : "bg-[#071F49] text-white shadow-xs"
                                  : mutedText
                              )}
                            >
                              {t.label}
                            </button>
                          );
                        })}
                      </div>

                      {/* TAB 1: STRUCTURED EPISODE PLAYLIST (Thumbnail + Episode # + Status + Duration) */}
                      {courseInnerTab === "episodes" && (
                        <div className="space-y-2.5">
                          {lessonsList.map((lesson, idx) => {
                            const isCurrent = lesson.id === activeLesson.id;
                            const done = completedIds.includes(lesson.id);
                            const live = hasRealVideo(lesson);
                            const poster = getLessonPoster(lesson);
                            const num = String(idx + 1).padStart(2, "0");

                            return (
                              <button
                                key={lesson.id}
                                type="button"
                                onClick={() => {
                                  tapHaptic();
                                  setSelectedLessonId(lesson.id);
                                }}
                                className={cn(
                                  "flex w-full cursor-pointer items-center gap-3 rounded-2xl border p-2.5 text-start transition active:scale-[0.99]",
                                  isCurrent
                                    ? isDark
                                      ? "border-[#60A5FA] bg-[#0A2858] ring-1 ring-[#60A5FA]/50"
                                      : "border-[#071F49] bg-[#EEF4FC] ring-1 ring-[#071F49]/20"
                                    : cardBg
                                )}
                              >
                                {/* 16:9 Mini Thumbnail / Episode Stage */}
                                <div className="relative h-[62px] w-[108px] shrink-0 overflow-hidden rounded-xl bg-[#071F49]">
                                  {poster ? (
                                    <img
                                      src={poster}
                                      alt={isAr ? lesson.title.ar : lesson.title.en}
                                      className="h-full w-full object-cover"
                                    />
                                  ) : (
                                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B2D6B] to-[#04122B] text-white">
                                      <span className="font-mono text-base font-black text-[#60A5FA]">{num}</span>
                                      <span className="text-[9px] font-bold text-[#C8D4E6]">
                                        {live ? (isAr ? "فيديو" : "VIDEO") : isAr ? "قريباً" : "SOON"}
                                      </span>
                                    </div>
                                  )}
                                  {/* Play / Playing / Done Overlay */}
                                  <div className="absolute inset-0 flex items-center justify-center bg-[#04122B]/30">
                                    <span
                                      className={cn(
                                        "flex h-7 w-7 items-center justify-center rounded-full shadow-md",
                                        done
                                          ? "bg-emerald-500 text-white"
                                          : isCurrent
                                            ? "bg-[#60A5FA] text-[#04122B]"
                                            : "bg-white/90 text-[#071F49]"
                                      )}
                                    >
                                      {done ? (
                                        <Check className="h-3.5 w-3.5" />
                                      ) : (
                                        <Play className="ms-0.5 h-3.5 w-3.5 fill-current" />
                                      )}
                                    </span>
                                  </div>
                                  {/* Duration Pill */}
                                  <span
                                    dir="ltr"
                                    className="absolute bottom-1 end-1 rounded bg-[#04122B]/85 px-1.5 py-0.5 font-mono text-[9px] font-bold text-white"
                                  >
                                    {live ? `${lesson.durationMinutes}:00` : isAr ? "قريباً" : "Soon"}
                                  </span>
                                </div>

                                {/* Episode Details */}
                                <div className="min-w-0 flex-1 space-y-1">
                                  <div className="flex items-center gap-1.5">
                                    <span
                                      className={cn(
                                        "rounded-md px-1.5 py-0.5 font-mono text-[9px] font-black",
                                        isCurrent
                                          ? "bg-[#071F49] text-white"
                                          : isDark
                                            ? "bg-[#04122B] text-[#60A5FA]"
                                            : "bg-[#F0F4FA] text-[#071F49]"
                                      )}
                                    >
                                      EP {num}
                                    </span>
                                    {isCurrent && (
                                      <span className="text-[10px] font-extrabold text-[#3B82F6]">
                                        {isAr ? "● قيد التشغيل" : "● Playing"}
                                      </span>
                                    )}
                                    {!isCurrent && live && (
                                      <span className="text-[10px] font-bold text-emerald-600">
                                        {isAr ? "متاح الآن" : "Available"}
                                      </span>
                                    )}
                                  </div>

                                  <p
                                    className={cn(
                                      "line-clamp-2 text-xs font-extrabold leading-snug",
                                      isDark ? "text-white" : "text-[#071F49]"
                                    )}
                                  >
                                    {isAr ? lesson.title.ar : lesson.title.en}
                                  </p>

                                  <p className={cn("text-[10px] font-semibold", mutedText)}>
                                    {lesson.chapters.length > 0
                                      ? `${lesson.chapters.length} ${isAr ? "فصل" : "chapters"}`
                                      : isAr
                                        ? "مجاني"
                                        : "Free"}
                                    {lesson.prompts.length > 0
                                      ? ` · ${lesson.prompts.length} ${isAr ? "برومبت" : "prompts"}`
                                      : ""}
                                  </p>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {/* TAB 2: PROMPTS & FREE TOOLS */}
                      {courseInnerTab === "prompts" && (
                        <div className="space-y-4">
                          {activeLesson.prompts.length > 0 ? (
                            <div className="space-y-2.5">
                              <h2 className={cn("text-xs font-black", isDark ? "text-white" : "text-[#071F49]")}>
                                {isAr ? "برومبتات هذه الحلقة (نسخ فوري)" : "Episode Prompt Vault"}
                              </h2>
                              {activeLesson.prompts.map((p) => {
                                const copied = copiedId === p.id;
                                return (
                                  <div key={p.id} className={cn("rounded-2xl border p-3.5 space-y-2", cardBg)}>
                                    <div className="flex items-start justify-between gap-2">
                                      <p className="text-xs font-bold">{isAr ? p.title.ar : p.title.en}</p>
                                      <button
                                        type="button"
                                        onClick={() => handleCopy(p.id, p.promptText)}
                                        className={cn(
                                          "shrink-0 cursor-pointer rounded-lg px-2.5 py-1 text-[10px] font-bold",
                                          isDark ? "bg-white text-[#071F49]" : "bg-[#071F49] text-white"
                                        )}
                                      >
                                        {copied ? (isAr ? "تم النسخ ✓" : "Copied ✓") : isAr ? "نسخ" : "Copy"}
                                      </button>
                                    </div>
                                    <pre
                                      dir="auto"
                                      className={cn(
                                        "max-h-36 overflow-auto rounded-xl p-2.5 font-mono text-[10px] leading-relaxed whitespace-pre-wrap",
                                        isDark ? "bg-[#04122B] text-[#DCE6F4]" : "bg-[#F7F9FC] text-[#17243A]"
                                      )}
                                    >
                                      {p.promptText}
                                    </pre>
                                  </div>
                                );
                              })}
                            </div>
                          ) : (
                            <div className={cn("rounded-2xl border p-5 text-center text-xs", cardBg, mutedText)}>
                              {isAr ? "لا توجد برومبتات مضافة لهذه الحلقة بعد." : "No prompts added for this episode yet."}
                            </div>
                          )}

                          {activeLesson.tools.length > 0 && (
                            <div className="space-y-2">
                              <h2 className={cn("text-xs font-black", isDark ? "text-white" : "text-[#071F49]")}>
                                {isAr
                                  ? `روابط الأدوات المجانية (${activeLesson.tools.length})`
                                  : `Free Tool Links (${activeLesson.tools.length})`}
                              </h2>
                              <div className="grid grid-cols-2 gap-2">
                                {activeLesson.tools.map((tool) => (
                                  <a
                                    key={tool.id}
                                    href={tool.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={cn("rounded-xl border p-2.5 transition", cardBg)}
                                  >
                                    <div className="flex items-start justify-between gap-1">
                                      <p className="text-[11px] font-bold leading-snug">{tool.name}</p>
                                      <ExternalLink className="h-3 w-3 shrink-0 opacity-70" />
                                    </div>
                                    <p className={cn("mt-0.5 text-[10px] leading-snug", mutedText)}>
                                      {isAr ? tool.freePlanNote.ar : tool.freePlanNote.en}
                                    </p>
                                  </a>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {/* TAB 3: INTERACTIVE CHAPTERS, OVERVIEW & CHECKLIST */}
                      {courseInnerTab === "overview" && (
                        <div className="space-y-4">
                          <div className={cn("rounded-2xl border p-3.5 space-y-1.5", cardBg)}>
                            <h2 className={cn("text-xs font-black", isDark ? "text-white" : "text-[#071F49]")}>
                              {isAr ? "ملخص الحلقة" : "Episode Overview"}
                            </h2>
                            <p className={cn("text-xs leading-relaxed", mutedText)}>
                              {isAr ? activeLesson.summary.ar : activeLesson.summary.en}
                            </p>
                          </div>

                          {activeLesson.chapters.length > 0 && (
                            <div className="space-y-1.5">
                              <h2 className={cn("text-xs font-black", isDark ? "text-white" : "text-[#071F49]")}>
                                {isAr
                                  ? "فصول الحلقة (اضغط للانتقال داخل الفيديو)"
                                  : "Interactive Chapters (Tap to jump)"}
                              </h2>
                              {activeLesson.chapters.map((ch) => (
                                <button
                                  key={`${activeLesson.id}-${ch.time}`}
                                  type="button"
                                  onClick={() => {
                                    tapHaptic();
                                    seekVideoTo(ch.time);
                                  }}
                                  className={cn(
                                    "flex w-full cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2 text-start text-xs transition active:scale-[0.99]",
                                    cardBg
                                  )}
                                >
                                  <span
                                    dir="ltr"
                                    className={cn(
                                      "shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold",
                                      isDark ? "bg-[#04122B] text-[#60A5FA]" : "bg-[#EEF4FC] text-[#071F49]"
                                    )}
                                  >
                                    {ch.time}
                                  </span>
                                  <span className="flex-1 leading-snug">{isAr ? ch.label.ar : ch.label.en}</span>
                                  <Play className="h-3 w-3 shrink-0 opacity-60" />
                                </button>
                              ))}
                            </div>
                          )}

                          {activeLesson.setupChecklist.length > 0 && (
                            <div className="space-y-1.5">
                              <h2 className={cn("text-xs font-black", isDark ? "text-white" : "text-[#071F49]")}>
                                {isAr ? "خطوات التطبيق وتحدي الحلقة" : "Action Checklist"}
                              </h2>
                              {activeLesson.setupChecklist.map((step, idx) => (
                                <div
                                  key={`${activeLesson.id}-chk-${idx}`}
                                  className={cn("flex items-start gap-2.5 rounded-xl border px-3 py-2.5 text-xs", cardBg)}
                                >
                                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#60A5FA]" />
                                  <span className="leading-snug">{isAr ? step.ar : step.en}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </>
                );
              })()}
            </div>
          ) : (
            <>
              {/* TAB 1: HOME DASHBOARD */}
              {activeTab === "home" && (
                <div className="space-y-4 px-4 pt-4">

                  {/* Signature Executive Flagship Hero Widget (Mesh Gradient + Blueprint Grid + Integrated Live Metrics) */}
                  <div
                    className="relative overflow-hidden rounded-[28px] border border-[#C8D4E6]/30 p-5 text-white shadow-[0_24px_54px_-18px_rgba(4,18,43,0.65)]"
                    style={{
                      background:
                        "radial-gradient(120% 90% at 15% 0%, #14438F 0%, #071F49 52%, #030E24 100%)",
                    }}
                  >
                    {/* Top 1px Specular Platinum Rim */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-8 top-0 h-px"
                      style={{
                        background:
                          "linear-gradient(90deg, transparent, rgba(200,212,230,0.85), transparent)",
                      }}
                    />

                    {/* Subtle Architectural Blueprint Grid */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-[0.14]"
                      style={{
                        backgroundImage:
                          "linear-gradient(rgba(200,212,230,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(200,212,230,0.5) 1px, transparent 1px)",
                        backgroundSize: "26px 26px",
                        maskImage:
                          "radial-gradient(ellipse 90% 85% at 50% 25%, black 20%, transparent 100%)",
                        WebkitMaskImage:
                          "radial-gradient(ellipse 90% 85% at 50% 25%, black 20%, transparent 100%)",
                      }}
                    />

                    {/* Ambient Sapphire Glow Orbs */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -end-12 -top-12 h-44 w-44 rounded-full bg-[#3B82F6]/30 blur-3xl"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-16 -start-10 h-36 w-36 rounded-full bg-[#60A5FA]/18 blur-3xl"
                    />

                    {/* Top Live Status & $0 Trust Badge */}
                    <div className="relative flex items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.08] px-2.5 py-1 backdrop-blur-md">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                        <span className="text-[10px] font-bold tracking-wide text-[#DCE6F4]">
                          {isAr ? "أكاديمية أحمد الجارحي · بث سحابي" : "AHMED ELGARHY · CLOUD ACADEMY"}
                        </span>
                      </div>
                      <span
                        dir="ltr"
                        className="inline-flex items-center rounded-full border border-[#60A5FA]/45 bg-[#60A5FA]/15 px-2.5 py-1 font-mono text-[10px] font-black text-[#93C5FD]"
                      >
                        $0 FREE
                      </span>
                    </div>

                    {/* Bold Editorial Headline */}
                    <div className="relative mt-4 space-y-2">
                      <h1 className="text-[23px] font-black leading-[1.25] tracking-tight text-white">
                        {isAr ? (
                          <>
                            تعلّم الذكاء الاصطناعي
                            <span className="block text-[#7DD3FC]">
                              مجاناً بأدوات{" "}
                              <span dir="ltr" className="inline-block font-mono">
                                $0
                              </span>
                            </span>
                          </>
                        ) : (
                          <>
                            Master AI Practically
                            <span className="block text-[#7DD3FC]">With $0 Free Tools</span>
                          </>
                        )}
                      </h1>
                      <p className="text-[11.5px] leading-relaxed text-[#C8D4E6]">
                        {isAr
                          ? "فيديو وموشن جرافيك 4K، برمجة مواقع وتطبيقات، متاجر إلكترونية وميديا باينج — خطوة بخطوة."
                          : "4K motion video, apps, stores & media buying — practical step-by-step episodes."}
                      </p>
                    </div>

                    {/* Primary + Secondary Action Buttons */}
                    <div className="relative mt-4 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          tapHaptic();
                          if (firstLiveCourse) {
                            openCourse(firstLiveCourse.slug);
                          } else {
                            setActiveTab("courses");
                          }
                        }}
                        className="ae-btn-primary inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 text-xs font-black text-[#071F49] shadow-[0_12px_28px_-8px_rgba(255,255,255,0.45)] transition active:scale-[0.98]"
                      >
                        <Play className="h-3.5 w-3.5 fill-current" />
                        <span>
                          {firstLiveCourse
                            ? isAr
                              ? "ابدأ المشاهدة الآن"
                              : "Start Watching"
                            : isAr
                              ? "استكشف الكورسات"
                              : "Explore Courses"}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          tapHaptic();
                          setActiveTab("prompts");
                        }}
                        className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-2xl border border-white/20 bg-white/[0.09] px-3.5 py-3 text-xs font-bold text-white backdrop-blur-md transition hover:bg-white/15 active:scale-[0.98]"
                      >
                        <Terminal className="h-3.5 w-3.5 text-[#7DD3FC]" />
                        <span>{isAr ? "البرومبتات" : "Prompts"}</span>
                      </button>
                    </div>

                    {/* Integrated Frosted Glass Live Metrics Dock */}
                    <div className="relative mt-4 rounded-2xl border border-white/14 bg-white/[0.07] p-3 backdrop-blur-md">
                      <div className="grid grid-cols-3 text-center">
                        <div>
                          <p className="font-mono text-lg font-black text-white">
                            {catalogMetrics.liveCoursesCount}
                          </p>
                          <p className="mt-0.5 text-[10px] font-semibold text-[#C8D4E6]">
                            {isAr ? "كورس متاح" : "Live Courses"}
                          </p>
                        </div>
                        <div className="border-x border-white/14">
                          <p className="font-mono text-lg font-black text-[#7DD3FC]">
                            {catalogMetrics.liveVideosCount}
                          </p>
                          <p className="mt-0.5 text-[10px] font-semibold text-[#C8D4E6]">
                            {isAr ? "فيديو 4K" : "4K Videos"}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm font-black leading-7 text-white">
                            {isAr
                              ? catalogMetrics.totalDurationLabelAr
                              : catalogMetrics.totalDurationLabelEn}
                          </p>
                          <p className="mt-0.5 text-[10px] font-semibold text-[#C8D4E6]">
                            {isAr ? "محتوى عملي" : "Runtime"}
                          </p>
                        </div>
                      </div>

                      {/* Sleek Academy Progress Bar + Roadmap Counter */}
                      <div className="mt-2.5 border-t border-white/12 pt-2.5">
                        <div className="flex items-center justify-between text-[10px] font-semibold text-[#C8D4E6]">
                          <span>
                            {isAr
                              ? `${courses.length} مساراً في الخطة · تحديث تلقائي`
                              : `${courses.length} tracks · auto-updating`}
                          </span>
                          <span className="font-mono font-bold text-[#7DD3FC]">
                            {overallProgress}% {isAr ? "مكتمل" : "done"}
                          </span>
                        </div>
                        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/12">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#60A5FA] to-[#7DD3FC] transition-all duration-300"
                            style={{ width: `${Math.max(4, overallProgress)}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Quick Access 4 Circular Icons */}
                  <div>
                    <h2 className={cn("mb-3 text-sm font-black", isDark ? "text-white" : "text-[#071F49]")}>
                      {isAr ? "وصول سريع" : "Quick Access"}
                    </h2>
                    <div className="grid grid-cols-4 gap-2.5 text-center">
                      {[
                        { label: isAr ? "الكورسات" : "Courses", icon: BookOpen, action: () => setActiveTab("courses") },
                        { label: isAr ? "البرومبتات" : "Prompts", icon: Terminal, action: () => setActiveTab("prompts") },
                        { label: isAr ? "أدوات $0" : "Free Tools", icon: Wrench, action: () => setActiveTab("prompts") },
                        { label: isAr ? "الخدمات" : "Services", icon: Store, action: () => setActiveTab("ecosystem") },
                      ].map((q) => {
                        const Icon = q.icon;
                        return (
                          <button
                            key={q.label}
                            type="button"
                            onClick={() => {
                              tapHaptic();
                              q.action();
                            }}
                            className="flex cursor-pointer flex-col items-center gap-2"
                          >
                            <span
                              className={cn(
                                "flex h-13 w-13 items-center justify-center rounded-full border shadow-xs",
                                cardBg
                              )}
                            >
                              <Icon className="h-5 w-5 text-[#60A5FA]" />
                            </span>
                            <span className="text-[11px] font-bold">{q.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Featured Courses — ALL Courses Displayed with Filter Pills */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h2 className={cn("text-sm font-black", isDark ? "text-white" : "text-[#071F49]")}>
                        {isAr
                          ? `أبرز الكورسات (${courses.length})`
                          : `All Featured Courses (${courses.length})`}
                      </h2>
                      <button
                        type="button"
                        onClick={() => setActiveTab("courses")}
                        className={cn("cursor-pointer text-xs font-bold", mutedText)}
                      >
                        {isAr ? "البحث والتصفية" : "Search & Filter"}
                      </button>
                    </div>

                    <div className="flex gap-2 overflow-x-auto pb-1">
                      <button
                        type="button"
                        onClick={() => setHomeCategory("all")}
                        className={cn(
                          "shrink-0 cursor-pointer rounded-full border px-3 py-1.5 text-[11px] font-bold transition",
                          homeCategory === "all"
                            ? isDark
                              ? "border-white bg-white text-[#071F49]"
                              : "border-[#071F49] bg-[#071F49] text-white"
                            : cardBg
                        )}
                      >
                        {isAr ? `الكل (${courses.length})` : `All (${courses.length})`}
                      </button>
                      {COURSE_CATEGORIES.map((cat) => {
                        const catCount = courses.filter((c) => c.categoryId === cat.id).length;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => setHomeCategory(cat.id)}
                            className={cn(
                              "shrink-0 cursor-pointer rounded-full border px-3 py-1.5 text-[11px] font-bold transition",
                              homeCategory === cat.id
                                ? isDark
                                  ? "border-white bg-white text-[#071F49]"
                                  : "border-[#071F49] bg-[#071F49] text-white"
                                : cardBg
                            )}
                          >
                            {isAr ? cat.title.ar.split("،")[0] : cat.title.en.split(",")[0]} ({catCount})
                          </button>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-2 gap-3" data-featured-courses-grid="true">
                      {homeFeaturedCourses.map((course) => {
                        const cm = getCourseRealMetrics(course);
                        return (
                          <button
                            key={course.slug}
                            type="button"
                            onClick={() => openCourse(course.slug)}
                            data-featured-course-card="true"
                            className={cn(
                              "flex h-full cursor-pointer flex-col justify-between rounded-2xl border p-3.5 text-start transition",
                              cardBg
                            )}
                          >
                            <div>
                              <div className="flex items-start justify-between gap-2">
                                <img
                                  src={withBasePath(course.iconSrc)}
                                  alt={isAr ? course.shortTitle.ar : course.shortTitle.en}
                                  className="h-11 w-11 rounded-xl bg-[#F7F9FC] object-contain p-1.5"
                                />
                                <span
                                  className={cn(
                                    "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border",
                                    isDark ? "border-[#C8D4E6]/30" : "border-[#D4DFEE]"
                                  )}
                                >
                                  <NextArrow className="h-3 w-3" />
                                </span>
                              </div>
                              <p className="mt-2.5 line-clamp-2 text-xs font-extrabold leading-snug">
                                {isAr ? course.shortTitle.ar : course.shortTitle.en}
                              </p>
                            </div>
                            <p className={cn("mt-2 inline-flex items-center gap-1.5 text-[10px] font-semibold", mutedText)}>
                              {cm.isLive ? (
                                <>
                                  <span className="h-1.5 w-1.5 rounded-full bg-[#60A5FA]" />
                                  <span>
                                    {cm.uploadedVideoCount} {isAr ? "فيديو" : "vid"} ·{" "}
                                    {isAr ? cm.durationLabelAr : cm.durationLabelEn}
                                  </span>
                                </>
                              ) : (
                                <span>{isAr ? "قريباً · برومبتات جاهزة" : "Coming Soon"}</span>
                              )}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Home Screen Widget Preview Card */}
                  <div className="rounded-3xl border border-[#C8D4E6]/30 bg-[#0A2858] p-4 text-white">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#C8D4E6]">
                      {NATIVE_WIDGET_CARDS[0].platform}
                    </p>
                    <div className="mt-2 flex items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-black">{isAr ? "ويدجت برومبت اليوم" : "Daily AI Prompt Widget"}</p>
                        <p className="mt-0.5 text-[11px] text-[#DCE6F4]">
                          {isAr
                            ? "جاهز للظهور على شاشة هاتفك الرئيسية iOS وAndroid"
                            : "Pinned directly to your iOS & Android home screen"}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(
                            "daily-widget",
                            courses[0]?.lessons[0]?.prompts[0]?.promptText ||
                              COURSES_CATALOG[0].lessons[0].prompts[0]?.promptText ||
                              ""
                          )
                        }
                        className="shrink-0 cursor-pointer rounded-xl bg-white px-3 py-2 text-[11px] font-bold text-[#071F49]"
                      >
                        {copiedId === "daily-widget" ? (isAr ? "تم ✓" : "Copied ✓") : isAr ? "نسخ" : "Copy"}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: COURSES & VIDEO HUB (Royal Navy Curved Header matching Reference 1 & 2) */}
              {activeTab === "courses" && (
                <div>
                  <div className="rounded-b-[32px] bg-[#071F49] px-4 pb-6 pt-4 text-white shadow-lg">
                    <p className="text-[11px] font-semibold text-[#C8D4E6]">
                      {isAr
                        ? `أكاديمية الفيديوهات · ${courses.length} كورساً`
                        : `VIDEO ACADEMY · ${courses.length} COURSES`}
                    </p>
                    <h1 className="mt-1 text-2xl font-black leading-tight">
                      {isAr
                        ? "استكشف كورسات الذكاء الاصطناعي"
                        : "Explore Free AI Courses"}
                    </h1>

                    <div className="relative mt-4">
                      <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4A6284]" />
                      <input
                        type="search"
                        value={courseSearch}
                        onChange={(e) => setCourseSearch(e.target.value)}
                        placeholder={isAr ? "ابحث عن كورس أو أداة..." : "Search courses, tools..."}
                        className="w-full rounded-full bg-white py-2.5 pe-4 ps-10 text-xs font-medium text-[#17243A] outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-4 px-4 pt-4">
                    {/* Department Filter Pills */}
                    <div className="flex gap-2 overflow-x-auto pb-1">
                      <button
                        type="button"
                        onClick={() => setCourseCategory("all")}
                        className={cn(
                          "shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-[11px] font-bold transition",
                          courseCategory === "all"
                            ? isDark
                              ? "border-white bg-white text-[#071F49]"
                              : "border-[#071F49] bg-[#071F49] text-white"
                            : cardBg
                        )}
                      >
                        {isAr ? `الكل (${courses.length})` : `All (${courses.length})`}
                      </button>
                      {COURSE_CATEGORIES.map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => setCourseCategory(cat.id)}
                          className={cn(
                            "shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-[11px] font-bold transition",
                            courseCategory === cat.id
                              ? isDark
                                ? "border-white bg-white text-[#071F49]"
                                : "border-[#071F49] bg-[#071F49] text-white"
                              : cardBg
                          )}
                        >
                          {isAr ? cat.title.ar.split("،")[0] : cat.title.en.split(",")[0]}
                        </button>
                      ))}
                    </div>

                    {/* Courses Grid */}
                    <div className="space-y-3">
                      {filteredCourses.map((course) => {
                        const cm = getCourseRealMetrics(course);
                        return (
                          <button
                            key={course.slug}
                            type="button"
                            onClick={() => openCourse(course.slug)}
                            className={cn(
                              "flex w-full cursor-pointer items-center gap-3.5 rounded-2xl border p-3.5 text-start shadow-xs transition",
                              cardBg
                            )}
                          >
                            <img
                              src={withBasePath(course.iconSrc)}
                              alt={isAr ? course.shortTitle.ar : course.shortTitle.en}
                              className="h-14 w-14 shrink-0 rounded-xl bg-[#F7F9FC] p-2 object-contain"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="line-clamp-2 text-xs font-extrabold leading-snug">
                                {isAr ? course.title.ar : course.title.en}
                              </p>
                              <div className={cn("mt-1.5 flex items-center gap-3 text-[10px] font-semibold", mutedText)}>
                                {cm.isLive ? (
                                  <>
                                    <span className="inline-flex items-center gap-1">
                                      <BookOpen className="h-3 w-3 text-[#60A5FA]" />
                                      {cm.uploadedVideoCount} {isAr ? "فيديو" : "vid"}
                                    </span>
                                    <span className="inline-flex items-center gap-1">
                                      <Clock className="h-3 w-3 text-[#60A5FA]" />
                                      {isAr ? cm.durationLabelAr : cm.durationLabelEn}
                                    </span>
                                  </>
                                ) : (
                                  <span>{isAr ? "قريباً · المنهج والبرومبتات جاهزة" : "Coming Soon · Prompts Ready"}</span>
                                )}
                              </div>
                            </div>
                            <span
                              className={cn(
                                "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border",
                                isDark ? "border-[#C8D4E6]/30" : "border-[#D4DFEE]"
                              )}
                            >
                              <NextArrow className="h-3.5 w-3.5" />
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: PROMPT VAULT & FREE TOOLS */}
              {activeTab === "prompts" && (
                <div className="space-y-5 px-4 pt-2">
                  <div>
                    <p className={cn("text-[11px] font-bold uppercase tracking-[0.14em]", mutedText)}>
                      {isAr ? "خزنة التطبيق" : "NATIVE VAULT"}
                    </p>
                    <h1 className={cn("mt-1 text-2xl font-black", isDark ? "text-white" : "text-[#071F49]")}>
                      {isAr ? "البرومبتات والأدوات المجانية" : "Prompt Vault & $0 Tools"}
                    </h1>
                  </div>

                  <div className="relative">
                    <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4A6284]" />
                    <input
                      type="search"
                      value={promptSearch}
                      onChange={(e) => setPromptSearch(e.target.value)}
                      placeholder={isAr ? "ابحث في البرومبتات..." : "Search prompts..."}
                      className={cn(
                        "w-full rounded-2xl border py-2.5 pe-4 ps-10 text-xs outline-none",
                        cardBg
                      )}
                    />
                  </div>

                  <div className="space-y-3">
                    {allPrompts.slice(0, 10).map((item) => {
                      const copied = copiedId === item.id;
                      return (
                        <article key={item.id} className={cn("rounded-2xl border p-4 space-y-2", cardBg)}>
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className={cn("text-[10px] font-bold", mutedText)}>{item.courseTitle}</p>
                              <h2 className="text-xs font-extrabold">{item.title}</h2>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleCopy(item.id, item.promptText)}
                              className={cn(
                                "shrink-0 cursor-pointer rounded-xl px-3 py-1.5 text-[10px] font-bold",
                                isDark ? "bg-white text-[#071F49]" : "bg-[#071F49] text-white"
                              )}
                            >
                              {copied ? (isAr ? "تم النسخ ✓" : "Copied ✓") : isAr ? "نسخ" : "Copy"}
                            </button>
                          </div>
                          <pre
                            dir="auto"
                            className={cn(
                              "max-h-28 overflow-auto rounded-xl p-2.5 font-mono text-[10px] leading-relaxed whitespace-pre-wrap",
                              isDark ? "bg-[#04122B] text-[#DCE6F4]" : "bg-[#F7F9FC] text-[#17243A]"
                            )}
                          >
                            {item.promptText}
                          </pre>
                        </article>
                      );
                    })}
                  </div>

                  <div className="space-y-2.5">
                    <h2 className={cn("text-sm font-black", isDark ? "text-white" : "text-[#071F49]")}>
                      {isAr ? "رادار الأدوات المجانية ($0)" : "Free Tool Radar ($0)"}
                    </h2>
                    <div className="grid grid-cols-2 gap-2.5">
                      {FREE_CORE_TOOLS.map((tool) => (
                        <a
                          key={tool.id}
                          href={tool.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn("rounded-2xl border p-3 transition", cardBg)}
                        >
                          <div className="flex items-start justify-between gap-1">
                            <p className="text-xs font-bold">{tool.name}</p>
                            <ExternalLink className="h-3 w-3 shrink-0 opacity-70" />
                          </div>
                          <p className={cn("mt-1 text-[10px]", mutedText)}>
                            {isAr ? tool.category.ar : tool.category.en}
                          </p>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 4: ECOSYSTEM (Stores, Services & Expansion Hub) */}
              {activeTab === "ecosystem" && (
                <div className="space-y-4 px-4 pt-2">
                  <div>
                    <p className={cn("text-[11px] font-bold uppercase tracking-[0.14em]", mutedText)}>
                      {isAr ? "منظومة التوسّع" : "EXPANSION MODULES"}
                    </p>
                    <h1 className={cn("mt-1 text-2xl font-black", isDark ? "text-white" : "text-[#071F49]")}>
                      {isAr ? "المتاجر والخدمات الرقمية" : "Stores & Executive Services"}
                    </h1>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {[
                      {
                        title: isAr ? "متاجر جاهزة 48 ساعة" : "Turnkey Stores",
                        sub: isAr ? "عمولة 0% · $199+" : "0% fee · $199+",
                        href: "/stores",
                        icon: Store,
                      },
                      {
                        title: isAr ? "ميديا باينج" : "Media Buying",
                        sub: isAr ? "مصر والخليج" : "Egypt & GCC",
                        href: "/services/media-buying",
                        icon: Layers,
                      },
                      {
                        title: isAr ? "برمجة مواقع وتطبيقات" : "Web & Apps",
                        sub: isAr ? "iOS · Android · Web" : "iOS · Android · Web",
                        href: "/services/mobile-apps",
                        icon: Code2,
                      },
                      {
                        title: isAr ? "معاينة متجر الأزياء" : "AURA 2035 Demo",
                        sub: "clothes.ahmedelgarhy.com",
                        href: "https://clothes.ahmedelgarhy.com",
                        icon: Smartphone,
                        external: true,
                      },
                    ].map((mod) => {
                      const Icon = mod.icon;
                      return (
                        <button
                          key={mod.title}
                          type="button"
                          onClick={() => openWebOrExternal(mod.href)}
                          className={cn("flex h-full cursor-pointer flex-col justify-between rounded-2xl border p-4 text-start", cardBg)}
                        >
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#071F49] text-white">
                            <Icon className="h-5 w-5" />
                          </div>
                          <div className="mt-4">
                            <p className="text-xs font-black">{mod.title}</p>
                            <p className={cn("mt-1 text-[10px]", mutedText)}>{mod.sub}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => openWebOrExternal(WHATSAPP_URL)}
                    className="flex w-full cursor-pointer items-center justify-between rounded-2xl border border-[#C8D4E6]/25 bg-[#071F49] px-5 py-4 text-start text-white"
                  >
                    <div>
                      <p className="text-sm font-black">
                        {isAr ? "تواصل مباشر عبر واتساب" : "Direct WhatsApp Consultation"}
                      </p>
                      <p className="text-[11px] text-[#C8D4E6]">
                        {isAr ? "للمتاجر، الحملات الإعلانية، والتطبيقات" : "Stores, paid ads & app builds"}
                      </p>
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-[#C8D4E6]" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      if (!user) {
                        openAuthSheet("login");
                      } else {
                        openWebOrExternal("/portal");
                      }
                    }}
                    className={cn("flex w-full cursor-pointer items-center justify-between rounded-2xl border px-5 py-4 text-start", cardBg)}
                  >
                    <div>
                      <p className="text-sm font-black">
                        {isAr ? "بوابة العملاء والمشاريع" : "Client Portal"}
                      </p>
                      <p className={cn("text-[11px]", mutedText)}>
                        {isAr ? "متابعة الطلبات والمواعيد والرسائل" : "Track requests, calls & messages"}
                      </p>
                    </div>
                    <NextArrow className="h-4 w-4" />
                  </button>
                </div>
              )}

              {/* TAB 5: ACCOUNT & SETTINGS */}
              {activeTab === "account" && (
                <div className="space-y-4 px-4 pt-2">
                  <div>
                    <h1 className={cn("text-2xl font-black", isDark ? "text-white" : "text-[#071F49]")}>
                      {isAr ? "حسابي وإعدادات التطبيق" : "Profile & App Settings"}
                    </h1>
                    <p className={cn("text-xs", mutedText)}>
                      {isNative
                        ? isAr
                          ? "تطبيق أحمد الجارحي · الإصدار 1.0"
                          : "Ahmed Elgarhy App · Version 1.0"
                        : isAr
                          ? "أكاديمية أحمد الجارحي · معاينة التطبيق"
                          : "Ahmed Elgarhy Academy · App Preview"}
                    </p>
                  </div>

                  {/* Prominent Account / Sign-In Card at the VERY TOP */}
                  <div className={cn("rounded-3xl border p-5", cardBg)}>
                    {user ? (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex min-w-0 items-center gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#071F49] text-white border border-[#C8D4E6]/25">
                              <User className="h-5 w-5 text-[#60A5FA]" />
                            </div>
                            <div className="min-w-0">
                              <p className="truncate text-sm font-black">
                                {user.displayName || (isAr ? "مستخدم مسجل" : "Signed-in User")}
                              </p>
                              <p className={cn("truncate text-[11px]", mutedText)}>{user.email}</p>
                            </div>
                          </div>
                          {isAdmin && (
                            <span className="shrink-0 rounded-full border border-[#60A5FA]/40 px-2.5 py-1 text-[10px] font-bold">
                              Admin
                            </span>
                          )}
                        </div>

                        {isAdmin && (
                          <button
                            type="button"
                            onClick={() => openWebOrExternal("/admin/courses")}
                            className="ae-btn-primary flex w-full cursor-pointer items-center justify-between rounded-xl bg-[#071F49] px-4 py-3 text-xs font-black text-white"
                          >
                            <span className="inline-flex items-center gap-2">
                              <Upload className="h-4 w-4" />
                              {isAr ? "لوحة إدارة الكورسات ورفع الفيديوهات" : "Admin Courses & Video Upload"}
                            </span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => {
                            tapHaptic();
                            logout().catch(() => undefined);
                          }}
                          className={cn(
                            "flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold",
                            isDark ? "border-[#C8D4E6]/30 text-white" : "border-[#C8D4E6] text-[#071F49]"
                          )}
                        >
                          <LogOut className="h-3.5 w-3.5" />
                          <span>{isAr ? "تسجيل الخروج" : "Sign Out"}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            tapHaptic();
                            setDeleteError(null);
                            setDeletePassword("");
                            setDeleteSheetOpen(true);
                          }}
                          className={cn(
                            "flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition",
                            isDark
                              ? "border-red-400/35 bg-red-500/10 text-red-200 hover:bg-red-500/20"
                              : "border-red-200 bg-red-50/70 text-red-700 hover:bg-red-50"
                          )}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>{isAr ? "حذف حسابي نهائياً" : "Delete My Account"}</span>
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-3.5">
                        <div className="flex items-start gap-3">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#C8D4E6]/25 bg-[#071F49] text-[#60A5FA]">
                            <User className="h-5 w-5" />
                          </div>
                          <div className="min-w-0">
                            <h2 className="text-sm font-black">
                              {isAr ? "تسجيل الدخول أو إنشاء حساب" : "Sign In or Create Account"}
                            </h2>
                            <p className={cn("mt-0.5 text-[11px] leading-relaxed", mutedText)}>
                              {isAr
                                ? "احفظ تقدمك في الكورسات وادخل لحسابك مباشرة من التطبيق."
                                : "Save course progress and access your account right inside the app."}
                            </p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2.5">
                          <button
                            type="button"
                            onClick={() => openAuthSheet("login")}
                            className="ae-btn-primary min-h-11 w-full cursor-pointer rounded-xl bg-[#071F49] px-3 py-2.5 text-xs font-black text-white transition"
                          >
                            {isAr ? "تسجيل الدخول" : "Sign In"}
                          </button>
                          <button
                            type="button"
                            onClick={() => openAuthSheet("register")}
                            className={cn(
                              "min-h-11 w-full cursor-pointer rounded-xl border px-3 py-2.5 text-xs font-black transition",
                              isDark ? "border-[#C8D4E6]/35 bg-[#04122B] text-white" : "border-[#C8D4E6] bg-[#F7F9FC] text-[#071F49]"
                            )}
                          >
                            {isAr ? "حساب جديد" : "Create Account"}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Controls */}
                  <div className={cn("divide-y rounded-2xl border", cardBg, isDark ? "divide-[#C8D4E6]/15" : "divide-[#DCE4F0]")}>
                    <button
                      type="button"
                      onClick={toggleTheme}
                      className="flex w-full cursor-pointer items-center justify-between px-4 py-3.5 text-xs font-bold"
                    >
                      <span className="flex items-center gap-2.5">
                        {isDark ? <Sun className="h-4 w-4 text-[#60A5FA]" /> : <Moon className="h-4 w-4 text-[#071F49]" />}
                        {isAr ? "المظهر الداكن / الفاتح" : "Appearance (Dark / Light)"}
                      </span>
                      <span className={mutedText}>{isDark ? (isAr ? "داكن" : "Dark") : (isAr ? "فاتح" : "Light")}</span>
                    </button>

                    <button
                      type="button"
                      onClick={toggleLocale}
                      className="flex w-full cursor-pointer items-center justify-between px-4 py-3.5 text-xs font-bold"
                    >
                      <span className="flex items-center gap-2.5">
                        <Globe className="h-4 w-4 text-[#60A5FA]" />
                        {isAr ? "لغة التطبيق" : "Language"}
                      </span>
                      <span className={mutedText}>{isAr ? "العربية" : "English"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => openWebOrExternal("/privacy")}
                      className="flex w-full cursor-pointer items-center justify-between px-4 py-3.5 text-xs font-bold"
                    >
                      <span className="flex items-center gap-2.5">
                        <ShieldCheck className="h-4 w-4 text-[#60A5FA]" />
                        {isAr ? "سياسة الخصوصية" : "Privacy Policy"}
                      </span>
                      <ExternalLink className={cn("h-3.5 w-3.5", mutedText)} />
                    </button>
                  </div>

                  {/* Bookmarks Summary */}
                  <div className={cn("rounded-2xl border p-4", cardBg)}>
                    <p className="text-xs font-black">
                      {isAr ? `الكورسات المحفوظة (${bookmarkedSlugs.length})` : `Bookmarked Courses (${bookmarkedSlugs.length})`}
                    </p>
                    {bookmarkedSlugs.length === 0 ? (
                      <p className={cn("mt-1.5 text-[11px]", mutedText)}>
                        {isAr
                          ? "اضغط أيقونة الحفظ داخل أي كورس للرجوع إليه بسرعة."
                          : "Tap the bookmark icon inside any course for quick access."}
                      </p>
                    ) : (
                      <div className="mt-2.5 space-y-2">
                        {bookmarkedSlugs.map((slug) => {
                          const c = courses.find((x) => x.slug === slug);
                          if (!c) return null;
                          return (
                            <button
                              key={slug}
                              type="button"
                              onClick={() => openCourse(slug)}
                              className="flex w-full cursor-pointer items-center justify-between text-start text-xs font-semibold"
                            >
                              <span>{isAr ? c.shortTitle.ar : c.shortTitle.en}</span>
                              <NextArrow className="h-3.5 w-3.5" />
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </main>

        {/* FLUSH NATIVE iOS BOTTOM TAB BAR (Zero floating gap, sits right above home indicator) */}
        <nav
          aria-label={isAr ? "التنقل الرئيسي للتطبيق" : "App Bottom Navigation"}
          className={cn(
            "fixed bottom-0 left-1/2 z-40 w-full -translate-x-1/2 border-t backdrop-blur-xl transition-colors md:max-w-[460px]",
            isDark
              ? "border-[#C8D4E6]/15 bg-[#04122B]/96"
              : "border-[#DCE4F0] bg-white/96"
          )}
          style={{ paddingBottom: "max(env(safe-area-inset-bottom), 10px)" }}
        >
          <div className="flex items-center justify-between px-3 pt-2">
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.key && !selectedCourse;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    tapHaptic();
                    setSelectedCourseSlug(null);
                    setActiveTab(tab.key);
                  }}
                  className={cn(
                    "flex cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 py-2 text-[11px] font-bold transition-all",
                    active
                      ? isDark
                        ? "bg-white px-3.5 text-[#071F49]"
                        : "bg-[#071F49] px-3.5 text-white"
                      : isDark
                        ? "text-[#C8D4E6]"
                        : "text-[#4A6284]"
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {active && <span className="whitespace-nowrap">{tab.label}</span>}
                </button>
              );
            })}
          </div>
        </nav>

        {/* Futuristic Executive AI Access Portal (Full-screen inside the app — zero website chrome!) */}
        {authSheetOpen && (
          <FuturisticAuthPortal
            variant="fullscreen-sheet"
            initialMode={authMode}
            isNativeOverride={isNative}
            onClose={() => setAuthSheetOpen(false)}
            onSuccess={() => setAuthSheetOpen(false)}
          />
        )}

        {/* Notifications Sheet */}
        {notificationsOpen && (
          <div
            className="fixed inset-0 z-50 flex items-end justify-center bg-[#04122B]/60 p-3 backdrop-blur-xs"
            onClick={() => setNotificationsOpen(false)}
          >
            <div
              className={cn("w-full max-w-[440px] rounded-3xl border p-5 space-y-3", cardBg)}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-black">{isAr ? "الإشعارات" : "Notifications"}</h3>
                <button
                  type="button"
                  onClick={() => setNotificationsOpen(false)}
                  aria-label="Close"
                  className="cursor-pointer p-1"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className={cn("rounded-2xl border p-3.5 text-xs space-y-1", isDark ? "border-[#C8D4E6]/20 bg-[#04122B]" : "border-[#DCE4F0] bg-[#F7F9FC]")}>
                <p className="font-bold">{isAr ? "أهلاً بك في تطبيق أحمد الجارحي" : "Welcome to Ahmed Elgarhy App"}</p>
                <p className={mutedText}>
                  {isAr
                    ? "الحلقة الأولى والثانية من كورس صناعة الفيديو والموشن جرافيك بالذكاء الاصطناعي متاحتان مجاناً الآن."
                    : "Episodes 1 & 2 of the Free AI Video & Motion Graphics course are now available for free."}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Delete Account Confirmation Modal (Apple App Store & Google Play Mandatory) */}
        {deleteSheetOpen && user && (
          <div
            className="fixed inset-0 z-50 flex items-end justify-center bg-[#04122B]/65 p-3 backdrop-blur-xs"
            onClick={() => !deleteBusy && setDeleteSheetOpen(false)}
          >
            <form
              onSubmit={handleDeleteAccount}
              className={cn("w-full max-w-[440px] rounded-3xl border p-5 space-y-4", cardBg)}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-sm font-black text-red-500">
                    {isAr ? "حذف الحساب نهائياً" : "Permanently Delete Account"}
                  </h3>
                  <p className={cn("mt-1 text-xs leading-relaxed", mutedText)}>
                    {isAr
                      ? "سيتم حذف بيانات حسابك وتسجيل خروجك نهائياً ولا يمكن التراجع عن هذا الإجراء."
                      : "Your account profile and credentials will be permanently deleted. This action cannot be undone."}
                  </p>
                </div>
                <button
                  type="button"
                  disabled={deleteBusy}
                  onClick={() => setDeleteSheetOpen(false)}
                  aria-label="Close"
                  className="cursor-pointer p-1"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="space-y-1.5">
                <label className="block text-[11px] font-bold">
                  {isAr ? "كلمة المرور (للتأكيد عند الحاجة)" : "Password (for security verification)"}
                </label>
                <input
                  type="password"
                  value={deletePassword}
                  onChange={(e) => setDeletePassword(e.target.value)}
                  placeholder={isAr ? "أدخل كلمة المرور الحالية" : "Enter current password"}
                  className={cn(
                    "w-full rounded-xl border px-3.5 py-2.5 text-xs outline-none",
                    isDark
                      ? "border-[#C8D4E6]/25 bg-[#04122B] text-white placeholder:text-[#C8D4E6]/50"
                      : "border-[#DCE4F0] bg-[#F7F9FC] text-[#071F49]"
                  )}
                />
              </div>

              {deleteError && (
                <p className="rounded-xl border border-red-400/40 bg-red-500/10 px-3 py-2 text-[11px] font-semibold text-red-400">
                  {deleteError}
                </p>
              )}

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  disabled={deleteBusy}
                  onClick={() => setDeleteSheetOpen(false)}
                  className={cn(
                    "min-h-11 cursor-pointer rounded-xl border px-3 py-2.5 text-xs font-bold",
                    isDark ? "border-[#C8D4E6]/30 text-white" : "border-[#DCE4F0] text-[#071F49]"
                  )}
                >
                  {isAr ? "إلغاء" : "Cancel"}
                </button>
                <button
                  type="submit"
                  disabled={deleteBusy}
                  className="min-h-11 cursor-pointer rounded-xl bg-red-600 px-3 py-2.5 text-xs font-black text-white disabled:opacity-60"
                >
                  {deleteBusy
                    ? isAr
                      ? "جاري الحذف..."
                      : "Deleting..."
                    : isAr
                      ? "تأكيد الحذف"
                      : "Confirm Delete"}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
