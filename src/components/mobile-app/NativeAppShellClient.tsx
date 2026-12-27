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
  Eye,
  EyeOff,
  ExternalLink,
  Film,
  Globe,
  Home,
  Layers,
  Lock,
  LogOut,
  Mail,
  Moon,
  Play,
  Radio,
  Search,
  ShieldCheck,
  Smartphone,
  Store,
  Sun,
  Terminal,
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
const APP_VIP_KEY = "ae_native_app_vip_preview_v1";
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
  const { user, isAdmin, signInEmail, signUpEmail, signInGoogle, signInApple, sendResetEmail, logout } = useAuth();
  const isAr = locale === "ar";
  const isDark = theme === "dark";
  const BackIcon = isAr ? ChevronRight : ChevronLeft;
  const NextArrow = isAr ? ArrowLeft : ArrowRight;

  // Deterministic SSR defaults to prevent React #418 hydration mismatches
  const [courses, setCourses] = useState<CourseDetail[]>(COURSES_CATALOG);
  const [homeCategory, setHomeCategory] = useState<"all" | CourseCategoryId>("all");
  const [activeTab, setActiveTab] = useState<AppTab>("home");
  const [isNative, setIsNative] = useState(false);
  const [isVip, setIsVip] = useState(false);
  const [selectedCourseSlug, setSelectedCourseSlug] = useState<string | null>(null);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);
  const [lastCourseSlug, setLastCourseSlug] = useState<string>(COURSES_CATALOG[0].slug);
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [bookmarkedSlugs, setBookmarkedSlugs] = useState<string[]>([]);
  const [courseSearch, setCourseSearch] = useState("");
  const [courseCategory, setCourseCategory] = useState<"all" | CourseCategoryId>("all");
  const [promptSearch, setPromptSearch] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [vipSheetOpen, setVipSheetOpen] = useState(false);
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");
  const [pendingQueryCourse, setPendingQueryCourse] = useState<string | null>(null);

  // Native In-App Auth Sheet state (never leaves /app to website!)
  const [authSheetOpen, setAuthSheetOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register" | "reset">("login");
  const [authName, setAuthName] = useState("");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authShowPass, setAuthShowPass] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState("");
  const [authInfo, setAuthInfo] = useState("");

  const openAuthSheet = (mode: "login" | "register" | "reset" = "login") => {
    tapHaptic();
    setAuthError("");
    setAuthInfo("");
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

  const formatAppAuthError = (err: unknown): string => {
    const code =
      typeof err === "object" && err && "code" in err
        ? String((err as { code: string }).code)
        : "";
    if (code === "auth/invalid-credential" || code === "auth/wrong-password" || code === "auth/user-not-found") {
      return isAr ? "البريد الإلكتروني أو كلمة المرور غير صحيحة." : "Invalid email or password.";
    }
    if (code === "auth/email-already-in-use") {
      return isAr ? "هذا البريد مسجل بالفعل. سجّل الدخول بدلاً من ذلك." : "Email already registered.";
    }
    if (code === "auth/operation-not-allowed") {
      return isAr ? "مزوّد تسجيل الدخول غير مفعّل في Firebase." : "Provider not enabled in Firebase.";
    }
    if (code === "auth/popup-closed-by-user") {
      return isAr ? "تم إغلاق نافذة الدخول." : "Sign-in window was closed.";
    }
    return err instanceof Error ? err.message : isAr ? "حدث خطأ أثناء تسجيل الدخول." : "Authentication failed.";
  };

  const handleInAppAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setAuthInfo("");
    setAuthBusy(true);
    try {
      if (authMode === "reset") {
        await sendResetEmail(authEmail.trim());
        setAuthInfo(isAr ? "تم إرسال رابط إعادة تعيين كلمة المرور لبريدك." : "Password reset email sent.");
      } else if (authMode === "register") {
        if (authPassword.length < 6) {
          setAuthError(isAr ? "كلمة المرور 6 أحرف على الأقل." : "Password must be at least 6 chars.");
          return;
        }
        await signUpEmail({
          email: authEmail.trim(),
          password: authPassword,
          displayName: authName.trim() || authEmail.split("@")[0],
          preferredLocale: locale,
        });
        setAuthSheetOpen(false);
        setAuthPassword("");
      } else {
        await signInEmail(authEmail.trim(), authPassword);
        setAuthSheetOpen(false);
        setAuthPassword("");
      }
    } catch (err) {
      setAuthError(formatAppAuthError(err));
    } finally {
      setAuthBusy(false);
    }
  };

  const handleInAppProvider = async (provider: "google" | "apple") => {
    setAuthError("");
    setAuthInfo("");
    setAuthBusy(true);
    try {
      if (provider === "google") await signInGoogle(locale);
      else await signInApple(locale);
      setAuthSheetOpen(false);
    } catch (err) {
      setAuthError(formatAppAuthError(err));
    } finally {
      setAuthBusy(false);
    }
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

      const savedVip = window.localStorage.getItem(APP_VIP_KEY);
      if (savedVip === "true") setIsVip(true);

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
    setLastCourseSlug(slug);
    try {
      window.localStorage.setItem(APP_LAST_COURSE_KEY, slug);
    } catch {
      // Ignore storage error
    }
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

  const toggleVipPreview = () => {
    tapHaptic();
    setIsVip((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(APP_VIP_KEY, String(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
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

  const renderPolicySafeAdBanner = () => {
    if (isVip) return null;
    return (
      <div
        aria-label={isAr ? "موضع إعلان AdMob" : "AdMob Banner Slot"}
        className={cn(
          "rounded-2xl border border-dashed p-3.5 text-xs",
          isDark
            ? "border-[#C8D4E6]/30 bg-[#04122B]/70 text-[#C8D4E6]"
            : "border-[#94A7C2] bg-[#F7F9FC] text-[#4A6284]"
        )}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] opacity-80">
              {isAr ? "AdMob · خارج مشغّل الفيديو" : "AdMob · Outside Player"}
            </p>
            <p className="mt-0.5 truncate font-semibold">
              {isAr
                ? "أزل الإعلانات وافتح الماستر كلاس بـ $0.99/شهرياً"
                : "Go Ad-Free & unlock masterclasses for $0.99/mo"}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setVipSheetOpen(true)}
            className={cn(
              "shrink-0 cursor-pointer rounded-xl px-3 py-1.5 text-[11px] font-bold",
              isDark ? "bg-white text-[#071F49]" : "bg-[#071F49] text-white"
            )}
          >
            {isAr ? "ترقية VIP" : "VIP"}
          </button>
        </div>
      </div>
    );
  };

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
                className="flex min-w-0 shrink cursor-pointer items-center"
              >
                <BrandWordmark
                  size="sm"
                  className={cn(
                    "h-[19px] w-auto max-w-[136px] sm:h-[22px] sm:max-w-[172px]",
                    isDark && "brightness-125 drop-shadow-[0_2px_10px_rgba(200,212,230,0.22)]"
                  )}
                />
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
                {!isVip && (
                  <button
                    type="button"
                    onClick={() => {
                      tapHaptic();
                      setVipSheetOpen(true);
                    }}
                    aria-label={isAr ? "أزل الإعلانات VIP" : "Remove Ads VIP"}
                    title={isAr ? "أزل الإعلانات VIP" : "Remove Ads VIP"}
                    className={cn(
                      "flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition",
                      isDark ? "border-[#60A5FA]/45 bg-[#0A2858] text-[#60A5FA]" : "border-[#071F49]/25 bg-white text-[#071F49]"
                    )}
                  >
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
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
              {/* Safe-Area Top Cap for Fullscreen Player */}
              <div
                className="w-full bg-[#04122B]"
                style={{ paddingTop: "max(env(safe-area-inset-top), 0px)" }}
              />
              {/* Top Cinema Video Stage */}
              <div className="relative aspect-video w-full overflow-hidden bg-[#04122B] text-white">
                {activeLesson.access === "vip_exclusive" && !isVip ? (
                  <div className="flex h-full flex-col items-center justify-center px-6 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#C8D4E6]/35 bg-[#0A2858]">
                      <Lock className="h-5 w-5 text-[#C8D4E6]" />
                    </div>
                    <p className="mt-3 text-sm font-black">
                      {isAr ? "ماستر كلاس حصري لعضوية VIP" : "VIP Exclusive Masterclass"}
                    </p>
                    <p className="mt-1 text-xs text-[#C8D4E6]">
                      {isAr
                        ? "افتح كل الماستر كلاس بدون إعلانات بـ $0.99 شهرياً"
                        : "Unlock all masterclasses ad-free for $0.99/mo"}
                    </p>
                    <button
                      type="button"
                      onClick={() => setVipSheetOpen(true)}
                      className="mt-3 cursor-pointer rounded-xl bg-white px-4 py-2 text-xs font-bold text-[#071F49]"
                    >
                      {isAr ? "عرض باقة VIP" : "View VIP Pass"}
                    </button>
                  </div>
                ) : activeLesson.videoUrl ? (
                  <div className="relative h-full w-full bg-[#04122B]">
                    {isDirectVideoUrl(activeLesson.videoUrl) ? (
                      <video
                        key={activeLesson.videoUrl}
                        src={activeLesson.videoUrl}
                        poster={
                          selectedCourse.slug === "free-ai-video-motion" && activeLesson.id === "vm-ep-01"
                            ? "https://media.ahmedelgarhy.com/courses/free-ai-video-motion/ep1-poster.jpg"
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
                    <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setSelectedCourseSlug(null)}
                        aria-label={isAr ? "رجوع" : "Back"}
                        className="pointer-events-auto flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#04122B]/75 backdrop-blur-md"
                      >
                        <BackIcon className="h-5 w-5 text-white" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleCourseBookmark(selectedCourse.slug)}
                        aria-label={isAr ? "حفظ" : "Bookmark"}
                        className="pointer-events-auto flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#04122B]/75 backdrop-blur-md"
                      >
                        <Bookmark
                          className={cn(
                            "h-4 w-4",
                            bookmarkedSlugs.includes(selectedCourse.slug)
                              ? "fill-white text-white"
                              : "text-white"
                          )}
                        />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex h-full flex-col justify-between p-4">
                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => setSelectedCourseSlug(null)}
                        aria-label={isAr ? "رجوع" : "Back"}
                        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/15 backdrop-blur-md"
                      >
                        <BackIcon className="h-5 w-5 text-white" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleCourseBookmark(selectedCourse.slug)}
                        aria-label={isAr ? "حفظ" : "Bookmark"}
                        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/15 backdrop-blur-md"
                      >
                        <Bookmark
                          className={cn(
                            "h-4 w-4",
                            bookmarkedSlugs.includes(selectedCourse.slug)
                              ? "fill-white text-white"
                              : "text-white"
                          )}
                        />
                      </button>
                    </div>

                    <div className="flex flex-col items-center justify-center text-center">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#071F49] shadow-xl">
                        <Play className="ms-0.5 h-6 w-6 fill-current" />
                      </div>
                      <p className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#C8D4E6]">
                        <Radio className="h-3.5 w-3.5" />
                        {isAr ? "جاهز للبث فور رفع الحلقة" : "Ready for video stream"}
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <div className="h-1 w-full overflow-hidden rounded-full bg-white/25">
                        <div className="h-full w-1/3 rounded-full bg-[#60A5FA]" />
                      </div>
                      <div className="flex justify-between text-[10px] font-mono text-[#C8D4E6]">
                        <span>{hasRealVideo(activeLesson) ? "00:00" : isAr ? "قريباً" : "Soon"}</span>
                        <span>
                          {hasRealVideo(activeLesson)
                            ? `${activeLesson.durationMinutes}:00`
                            : isAr
                              ? "جاري رفع الفيديو"
                              : "Uploading soon"}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Back overlay when locked or video iframe */}
                {(activeLesson.access === "vip_exclusive" && !isVip) && (
                  <button
                    type="button"
                    onClick={() => setSelectedCourseSlug(null)}
                    aria-label={isAr ? "رجوع" : "Back"}
                    className="absolute start-3 top-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/15 backdrop-blur-md"
                  >
                    <BackIcon className="h-5 w-5 text-white" />
                  </button>
                )}
              </div>

              {/* Rounded Detail Sheet */}
              <div className={cn("-mt-4 rounded-t-3xl px-4 pb-8 pt-5 space-y-5", frameBg)}>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h1 className={cn("text-lg font-black leading-snug", isDark ? "text-white" : "text-[#071F49]")}>
                      {isAr ? selectedCourse.title.ar : selectedCourse.title.en}
                    </h1>
                    <p className={cn("mt-1 text-xs", mutedText)}>
                      {selectedCourseMetrics?.isLive
                        ? `${selectedCourseMetrics.uploadedVideoCount} ${isAr ? "فيديو" : "videos"} · ${isAr ? selectedCourseMetrics.durationLabelAr : selectedCourseMetrics.durationLabelEn}`
                        : isAr
                          ? "قريباً · جاري رفع الفيديوهات (المنهج والبرومبتات جاهزة)"
                          : "Coming Soon · Videos uploading (Prompts ready)"}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleLessonDone(activeLesson.id)}
                    className={cn(
                      "shrink-0 cursor-pointer rounded-xl border px-3 py-2 text-[11px] font-bold transition",
                      completedIds.includes(activeLesson.id)
                        ? isDark
                          ? "border-white bg-white text-[#071F49]"
                          : "border-[#071F49] bg-[#071F49] text-white"
                        : isDark
                          ? "border-[#C8D4E6]/40 text-white"
                          : "border-[#071F49] text-[#071F49]"
                    )}
                  >
                    {completedIds.includes(activeLesson.id)
                      ? isAr
                        ? "مكتمل ✓"
                        : "Done ✓"
                      : isAr
                        ? "إكمال الدرس"
                        : "Mark Done"}
                  </button>
                </div>

                {/* 4 Minimalist Feature Squares (inspired by Reference Image 1 & 2) */}
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { icon: Film, label: isAr ? "دروس 4K" : "4K Video" },
                    { icon: Copy, label: isAr ? "برومبتات" : "Prompts" },
                    { icon: CheckCircle2, label: isAr ? "تقدم حي" : "Sync" },
                    { icon: ShieldCheck, label: isAr ? "VIP" : "Ad-Free" },
                  ].map((f) => {
                    const Icon = f.icon;
                    return (
                      <div
                        key={f.label}
                        className={cn(
                          "flex flex-col items-center gap-1.5 rounded-2xl border p-2.5 text-center",
                          cardBg
                        )}
                      >
                        <Icon className="h-4 w-4 text-[#60A5FA]" />
                        <span className="text-[10px] font-bold">{f.label}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Overview */}
                <div>
                  <h2 className={cn("text-sm font-black", isDark ? "text-white" : "text-[#071F49]")}>
                    {isAr ? "ملخص الدرس" : "Lesson Overview"}
                  </h2>
                  <p className={cn("mt-1.5 text-xs leading-relaxed", mutedText)}>
                    {isAr ? activeLesson.summary.ar : activeLesson.summary.en}
                  </p>
                </div>

                {/* Chapters (Timestamps synced to video!) */}
                {activeLesson.chapters.length > 0 && (
                  <div className="space-y-2">
                    <h2 className={cn("text-sm font-black", isDark ? "text-white" : "text-[#071F49]")}>
                      {isAr ? "محاور وفصول الحلقة" : "Episode Chapters"}
                    </h2>
                    <div className="space-y-1.5">
                      {activeLesson.chapters.map((ch) => (
                        <div
                          key={`${activeLesson.id}-${ch.time}`}
                          className={cn("flex items-start gap-2.5 rounded-xl border px-3 py-2 text-xs", cardBg)}
                        >
                          <span
                            dir="ltr"
                            className={cn(
                              "shrink-0 rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold",
                              isDark ? "bg-[#04122B] text-[#60A5FA]" : "bg-[#F7F9FC] text-[#071F49]"
                            )}
                          >
                            {ch.time}
                          </span>
                          <span className="leading-snug">{isAr ? ch.label.ar : ch.label.en}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Setup Checklist & Challenge */}
                {activeLesson.setupChecklist.length > 0 && (
                  <div className="space-y-2">
                    <h2 className={cn("text-sm font-black", isDark ? "text-white" : "text-[#071F49]")}>
                      {isAr ? "خطوات التطبيق وتحدي الحلقة" : "Setup Checklist & Challenge"}
                    </h2>
                    <div className="space-y-1.5">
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
                  </div>
                )}

                {/* Free Tools Links */}
                {activeLesson.tools.length > 0 && (
                  <div className="space-y-2">
                    <h2 className={cn("text-sm font-black", isDark ? "text-white" : "text-[#071F49]")}>
                      {isAr ? `روابط الأدوات المجانية (${activeLesson.tools.length})` : `Free Tool Links (${activeLesson.tools.length})`}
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

                {/* Syllabus Selector */}
                <div className="space-y-2">
                  <h2 className={cn("text-sm font-black", isDark ? "text-white" : "text-[#071F49]")}>
                    {isAr ? "حلقات الكورس" : "Course Episodes"}
                  </h2>
                  {selectedCourse.lessons.map((lesson) => {
                    const isCurrent = lesson.id === activeLesson.id;
                    const locked = lesson.access === "vip_exclusive" && !isVip;
                    const done = completedIds.includes(lesson.id);
                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        onClick={() => {
                          tapHaptic();
                          setSelectedLessonId(lesson.id);
                        }}
                        className={cn(
                          "flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border p-3.5 text-start transition",
                          isCurrent
                            ? isDark
                              ? "border-white bg-white text-[#071F49]"
                              : "border-[#071F49] bg-[#071F49] text-white"
                            : cardBg
                        )}
                      >
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold">
                            {isAr ? lesson.title.ar : lesson.title.en}
                          </p>
                          <p
                            className={cn(
                              "mt-0.5 text-[10px] font-semibold",
                              isCurrent
                                ? isDark
                                  ? "text-[#2E4B7C]"
                                  : "text-[#C8D4E6]"
                                : mutedText
                            )}
                          >
                            {hasRealVideo(lesson)
                              ? `${lesson.durationMinutes} ${isAr ? "دقيقة" : "min"} · `
                              : isAr
                                ? "قريباً · "
                                : "Coming Soon · "}
                            {lesson.access === "vip_exclusive"
                              ? isAr
                                ? "VIP · $0.99"
                                : "VIP · $0.99"
                              : isAr
                                ? "مجاني داخل التطبيق"
                                : "Free in App"}
                          </p>
                        </div>
                        <span className="shrink-0">
                          {done ? (
                            <CheckCircle2 className="h-4 w-4" />
                          ) : locked ? (
                            <Lock className="h-4 w-4" />
                          ) : (
                            <Play className="h-4 w-4" />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Lesson Prompts */}
                {activeLesson.prompts.length > 0 && !(activeLesson.access === "vip_exclusive" && !isVip) && (
                  <div className="space-y-2.5">
                    <h2 className={cn("text-sm font-black", isDark ? "text-white" : "text-[#071F49]")}>
                      {isAr ? "برومبتات الدرس (نسخ فوري)" : "Episode Prompt Vault"}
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
                              "max-h-32 overflow-auto rounded-xl p-2.5 font-mono text-[10px] leading-relaxed whitespace-pre-wrap",
                              isDark ? "bg-[#04122B] text-[#DCE6F4]" : "bg-[#F7F9FC] text-[#17243A]"
                            )}
                          >
                            {p.promptText}
                          </pre>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* VIP Bottom Pill CTA inside Course Sheet */}
                {!isVip && (
                  <button
                    type="button"
                    onClick={() => setVipSheetOpen(true)}
                    className={cn(
                      "flex w-full cursor-pointer items-center justify-between rounded-2xl px-5 py-3.5 text-start shadow-lg",
                      isDark ? "bg-white text-[#071F49]" : "bg-[#071F49] text-white"
                    )}
                  >
                    <div>
                      <p className="text-xs font-black">
                        {isAr ? "ترقية VIP بدون إعلانات" : "Upgrade VIP Ad-Free"}
                      </p>
                      <p className={cn("text-[11px]", isDark ? "text-[#2E4B7C]" : "text-[#C8D4E6]")}>
                        {isAr ? "ابتداءً من $0.99 شهرياً" : "From $0.99/mo"}
                      </p>
                    </div>
                    <span
                      className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-full",
                        isDark ? "bg-[#071F49] text-white" : "bg-white text-[#071F49]"
                      )}
                    >
                      <NextArrow className="h-4 w-4" />
                    </span>
                  </button>
                )}
              </div>
            </div>
          ) : (
            <>
              {/* TAB 1: HOME DASHBOARD */}
              {activeTab === "home" && (
                <div className="space-y-4 px-4 pt-4">
                  {/* Top Ad-Free / VIP Upgrade Bar (moved right to the top!) */}
                  {!isVip && (
                    <button
                      type="button"
                      onClick={() => {
                        tapHaptic();
                        setVipSheetOpen(true);
                      }}
                      className={cn(
                        "flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border px-3.5 py-2.5 text-start transition",
                        isDark
                          ? "border-[#60A5FA]/40 bg-[#0A2858] text-white"
                          : "border-[#071F49]/20 bg-white text-[#071F49] shadow-xs"
                      )}
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#071F49] text-[#60A5FA] border border-[#C8D4E6]/20">
                          <ShieldCheck className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-black">
                            {isAr
                              ? "أزل الإعلانات واشترك VIP"
                              : "Remove Ads · Go VIP"}
                          </p>
                          <p className={cn("truncate text-[10px] font-semibold", mutedText)}>
                            {isAr ? (
                              <>
                                <span dir="ltr" className="inline-block">$0.99</span> شهرياً · أو{" "}
                                <span dir="ltr" className="inline-block">$7.99</span> سنوياً
                              </>
                            ) : (
                              "$0.99/mo · or $7.99/yr"
                            )}
                          </p>
                        </div>
                      </div>
                      <span className="ae-btn-primary shrink-0 rounded-xl bg-[#071F49] px-3 py-1.5 text-[11px] font-extrabold text-white">
                        {isAr ? "اشترك الآن" : "Subscribe"}
                      </span>
                    </button>
                  )}

                  {/* Redesigned Executive Hero Card — Learn AI Free */}
                  <div className="relative overflow-hidden rounded-3xl border border-[#C8D4E6]/25 bg-[#071F49] p-5 text-white shadow-[0_18px_40px_-18px_rgba(7,31,73,0.55)]">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -end-10 -top-10 h-36 w-36 rounded-full bg-[#3B82F6]/20 blur-2xl"
                    />
                    <div className="relative flex items-start justify-between gap-3">
                      <div className="min-w-0 space-y-2">
                        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#C8D4E6]">
                          {isAr ? "أحمد الجارحي | تعلّم AI مجاناً" : "AHMED ELGARHY | LEARN AI FREE"}
                        </p>
                        <h1 className="text-[20px] font-black leading-snug text-white">
                          {isAr ? (
                            <>
                              تعلّم الذكاء الاصطناعي مجاناً بأدوات{" "}
                              <span dir="ltr" className="inline-block">
                                $0
                              </span>
                            </>
                          ) : (
                            "Learn AI Free With $0 Tools"
                          )}
                        </h1>
                        <p className="text-[11px] leading-relaxed text-[#DCE6F4]">
                          {isAr
                            ? "فيديو موشن، مواقع وتطبيقات، متاجر إلكترونية وميديا باينج — تحديث سحابي فوري لكل فيديو يُرفع."
                            : "Motion video, apps, stores & media buying — synced live as every episode uploads."}
                        </p>
                      </div>
                      <img
                        src={withBasePath("/brand/ae-infinity.png")}
                        alt="AE Eagle Emblem"
                        className="h-12 w-12 shrink-0 rounded-2xl border border-[#C8D4E6]/25 bg-[#04122B]/80 object-contain p-1.5"
                      />
                    </div>

                    <div className="relative mt-4 flex items-center gap-2.5">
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
                        className="ae-btn-primary inline-flex cursor-pointer items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-black text-[#071F49] shadow-md transition active:scale-[0.98]"
                      >
                        <Play className="h-3.5 w-3.5 fill-current" />
                        <span>
                          {firstLiveCourse
                            ? isAr
                              ? "شاهد الآن"
                              : "Watch Now"
                            : isAr
                              ? "استكشف الكورسات والبرومبتات"
                              : "Explore Courses & Prompts"}
                        </span>
                      </button>

                      {catalogMetrics.liveVideosCount > 0 && (
                        <span className="text-[11px] font-bold text-[#C8D4E6]">
                          {overallProgress}% {isAr ? "مكتمل" : "done"}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* 100% REAL Dynamic Metrics Card (Zero Fake Numbers!) */}
                  <div className={cn("rounded-3xl border p-4", cardBg)}>
                    <div className="grid grid-cols-3 text-center">
                      <div>
                        <p className="text-xl font-black">{catalogMetrics.liveCoursesCount}</p>
                        <p className={cn("mt-0.5 text-[10px] font-semibold", mutedText)}>
                          {isAr ? "كورس متاح" : "Live Courses"}
                        </p>
                      </div>
                      <div className={cn("border-x", isDark ? "border-[#C8D4E6]/20" : "border-[#DCE4F0]")}>
                        <p className="text-xl font-black">{catalogMetrics.liveVideosCount}</p>
                        <p className={cn("mt-0.5 text-[10px] font-semibold", mutedText)}>
                          {isAr ? "فيديو مرفوع" : "Videos Live"}
                        </p>
                      </div>
                      <div>
                        <p className="text-base font-black leading-7">
                          {isAr
                            ? catalogMetrics.totalDurationLabelAr
                            : catalogMetrics.totalDurationLabelEn}
                        </p>
                        <p className={cn("mt-0.5 text-[10px] font-semibold", mutedText)}>
                          {isAr ? "إجمالي المدة" : "Total Duration"}
                        </p>
                      </div>
                    </div>
                    <p
                      className={cn(
                        "mt-3 border-t pt-2.5 text-center text-[10px] font-medium",
                        isDark ? "border-[#C8D4E6]/15 text-[#C8D4E6]" : "border-[#E5ECF5] text-[#4A6284]"
                      )}
                    >
                      {isAr
                        ? `${courses.length} مساراً في الخطة · تزيد الأرقام والمدة تلقائياً مع كل فيديو يُرفع`
                        : `${courses.length} planned tracks · counts & hours grow automatically with each upload`}
                    </p>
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

                    {renderPolicySafeAdBanner()}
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

                  {renderPolicySafeAdBanner()}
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

              {/* TAB 5: ACCOUNT & VIP $0.99 */}
              {activeTab === "account" && (
                <div className="space-y-4 px-4 pt-2">
                  <div>
                    <h1 className={cn("text-2xl font-black", isDark ? "text-white" : "text-[#071F49]")}>
                      {isAr ? "حسابي وإعدادات التطبيق" : "Profile & App Settings"}
                    </h1>
                    <p className={cn("text-xs", mutedText)}>
                      {isNative
                        ? isAr
                          ? "وضع التطبيق الأصلي (Capacitor iOS/Android)"
                          : "Native App Runtime (Capacitor iOS/Android)"
                        : isAr
                          ? "معاينة الويب لتطبيق TestFlight"
                          : "TestFlight Web Preview Mode"}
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

                  {/* VIP Card */}
                  <div className="rounded-3xl bg-[#071F49] p-5 text-white border border-[#C8D4E6]/30 shadow-xl">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#C8D4E6]">
                          VIP AD-FREE PASS
                        </p>
                        <p className="mt-1 text-3xl font-black">
                          <span dir="ltr" className="inline-block">
                            $0.99<span className="text-sm font-semibold text-[#C8D4E6]"> / mo</span>
                          </span>
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#C8D4E6]">
                          {isAr ? (
                            <>
                              أو <span dir="ltr" className="inline-block">$7.99</span> سنوياً · عبر App Store Billing
                            </>
                          ) : (
                            "Or $7.99/yr · StoreKit Billing"
                          )}
                        </p>
                      </div>
                      <ShieldCheck className="h-8 w-8 text-[#60A5FA]" />
                    </div>

                    <button
                      type="button"
                      onClick={toggleVipPreview}
                      className="ae-btn-primary mt-4 w-full cursor-pointer rounded-xl bg-white px-4 py-2.5 text-xs font-black text-[#071F49]"
                    >
                      {isVip
                        ? isAr
                          ? "VIP مفعّل (اضغط للعودة لوضع الإعلانات)"
                          : "VIP Active (Tap to test Free Ads Mode)"
                        : isAr
                          ? "تفعيل معاينة VIP (إخفاء الإعلانات + فتح الكل)"
                          : "Enable VIP Preview (Ad-Free + Unlock All)"}
                    </button>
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

        {/* Native In-App Auth Sheet (Keeps users inside the app — zero website header/footer!) */}
        {authSheetOpen && (
          <div
            className="fixed inset-0 z-[60] flex items-end justify-center bg-[#04122B]/75 p-3 backdrop-blur-xs"
            onClick={() => setAuthSheetOpen(false)}
          >
            <div
              className={cn(
                "max-h-[90dvh] w-full max-w-[440px] overflow-y-auto rounded-3xl border p-5 space-y-4",
                cardBg
              )}
              style={{ paddingBottom: "max(env(safe-area-inset-bottom), 20px)" }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1">
                  <BrandWordmark
                    size="sm"
                    className={cn("h-[18px] w-auto", isDark && "brightness-125")}
                  />
                  <h3 className="pt-1 text-lg font-black">
                    {authMode === "register"
                      ? isAr
                        ? "إنشاء حساب جديد"
                        : "Create Account"
                      : authMode === "reset"
                        ? isAr
                          ? "استعادة كلمة المرور"
                          : "Reset Password"
                        : isAr
                          ? "تسجيل الدخول"
                          : "Sign In"}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setAuthSheetOpen(false)}
                  aria-label="Close"
                  className="cursor-pointer rounded-full p-1.5"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {authError && (
                <p className={cn("rounded-xl border px-3 py-2 text-xs font-semibold", isDark ? "border-[#60A5FA]/40 bg-[#04122B] text-white" : "border-[#071F49]/30 bg-[#F7F9FC] text-[#071F49]")}>
                  {authError}
                </p>
              )}
              {authInfo && (
                <p className={cn("rounded-xl border px-3 py-2 text-xs font-semibold", isDark ? "border-[#60A5FA]/50 bg-[#04122B] text-[#DCE6F4]" : "border-[#071F49]/30 bg-[#F7F9FC] text-[#071F49]")}>
                  {authInfo}
                </p>
              )}

              {!isNative && authMode !== "reset" && (
                <>
                  <div className="grid grid-cols-1 gap-2">
                    <button
                      type="button"
                      disabled={authBusy}
                      onClick={() => handleInAppProvider("google")}
                      className={cn(
                        "flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border text-xs font-bold transition disabled:opacity-60",
                        isDark ? "border-[#C8D4E6]/30 bg-[#04122B] text-white" : "border-[#C8D4E6] bg-[#F7F9FC] text-[#071F49]"
                      )}
                    >
                      <svg className="h-4 w-4 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          d="M21.35 11.1h-9.17v2.98h5.27c-.23 1.49-1.74 4.38-5.27 4.38-3.17 0-5.76-2.63-5.76-5.86s2.59-5.86 5.76-5.86c1.81 0 3.02.77 3.71 1.43l2.53-2.44C16.79 4.22 14.68 3.3 12.18 3.3 7.05 3.3 2.9 7.45 2.9 12.6s4.15 9.3 9.28 9.3c5.36 0 8.91-3.77 8.91-9.08 0-.61-.07-1.08-.14-1.72z"
                        />
                      </svg>
                      <span>{isAr ? "المتابعة بحساب Google" : "Continue with Google"}</span>
                    </button>

                    <button
                      type="button"
                      disabled={authBusy}
                      onClick={() => handleInAppProvider("apple")}
                      className="ae-btn-primary flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#071F49] text-xs font-bold text-white transition disabled:opacity-60"
                    >
                      <svg className="h-4 w-4 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M16.36 12.76c-.02-2.2 1.8-3.26 1.88-3.31-1.03-1.5-2.62-1.7-3.18-1.73-1.34-.14-2.64.8-3.32.8-.69 0-1.74-.78-2.87-.76-1.47.02-2.83.86-3.58 2.18-1.54 2.66-.39 6.6 1.09 8.75.73 1.05 1.59 2.23 2.72 2.19 1.1-.04 1.51-.71 2.84-.71 1.32 0 1.69.71 2.85.69 1.18-.02 1.92-1.07 2.64-2.12.83-1.22 1.17-2.4 1.19-2.46-.03-.01-2.24-.86-2.26-3.52zm-2.19-6.51c.61-.74 1.02-1.77.91-2.8-.88.04-1.95.59-2.58 1.32-.56.65-1.06 1.7-.92 2.7.98.08 1.98-.49 2.59-1.22z" />
                      </svg>
                      <span>{isAr ? "المتابعة بحساب Apple" : "Continue with Apple"}</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className={cn("h-px flex-1", isDark ? "bg-[#C8D4E6]/20" : "bg-[#DCE4F0]")} />
                    <span className={cn("shrink-0 whitespace-nowrap text-[11px] font-medium", mutedText)}>
                      {isAr ? "أو بالبريد الإلكتروني" : "or with email"}
                    </span>
                    <span className={cn("h-px flex-1", isDark ? "bg-[#C8D4E6]/20" : "bg-[#DCE4F0]")} />
                  </div>
                </>
              )}

              <form onSubmit={handleInAppAuthSubmit} className="space-y-3">
                {authMode === "register" && (
                  <div className="relative">
                    <User className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6682AA]" />
                    <input
                      type="text"
                      required
                      value={authName}
                      onChange={(e) => setAuthName(e.target.value)}
                      placeholder={isAr ? "الاسم الكامل" : "Full Name"}
                      className={cn(
                        "min-h-11 w-full rounded-xl border py-2.5 pe-3 ps-10 text-base outline-none",
                        isDark ? "border-[#C8D4E6]/25 bg-[#04122B] text-white" : "border-[#C8D4E6] bg-[#F7F9FC] text-[#17243A]"
                      )}
                    />
                  </div>
                )}

                <div className="relative">
                  <Mail className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6682AA]" />
                  <input
                    type="email"
                    required
                    dir="ltr"
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    placeholder={isAr ? "البريد الإلكتروني" : "Email"}
                    className={cn(
                      "min-h-11 w-full rounded-xl border py-2.5 pe-3 ps-10 text-base outline-none",
                      isDark ? "border-[#C8D4E6]/25 bg-[#04122B] text-white" : "border-[#C8D4E6] bg-[#F7F9FC] text-[#17243A]"
                    )}
                  />
                </div>

                {authMode !== "reset" && (
                  <div className="relative">
                    <Lock className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6682AA]" />
                    <input
                      type={authShowPass ? "text" : "password"}
                      required
                      dir="ltr"
                      value={authPassword}
                      onChange={(e) => setAuthPassword(e.target.value)}
                      placeholder={isAr ? "كلمة المرور" : "Password"}
                      className={cn(
                        "min-h-11 w-full rounded-xl border py-2.5 pe-10 ps-10 text-base outline-none",
                        isDark ? "border-[#C8D4E6]/25 bg-[#04122B] text-white" : "border-[#C8D4E6] bg-[#F7F9FC] text-[#17243A]"
                      )}
                    />
                    <button
                      type="button"
                      onClick={() => setAuthShowPass((v) => !v)}
                      aria-label="Toggle password"
                      className="absolute end-2 top-1/2 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center text-[#6682AA]"
                    >
                      {authShowPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={authBusy}
                  className="ae-btn-primary min-h-12 w-full cursor-pointer rounded-xl bg-[#071F49] text-xs font-black text-white transition disabled:opacity-60"
                >
                  {authBusy
                    ? isAr
                      ? "جارٍ التنفيذ..."
                      : "Please wait..."
                    : authMode === "register"
                      ? isAr
                        ? "إنشاء الحساب"
                        : "Create Account"
                      : authMode === "reset"
                        ? isAr
                          ? "إرسال رابط الاستعادة"
                          : "Send Reset Link"
                        : isAr
                          ? "دخول"
                          : "Sign In"}
                </button>
              </form>

              {isNative && (
                <p className={cn("rounded-xl border px-3 py-2 text-[11px] leading-relaxed", isDark ? "border-[#C8D4E6]/20 bg-[#04122B]/60 text-[#C8D4E6]" : "border-[#DCE4F0] bg-[#F7F9FC] text-[#4A6284]")}>
                  {isAr
                    ? "سجّل بالبريد الإلكتروني وكلمة المرور مباشرة داخل التطبيق (أو اضغط «نسيت كلمة المرور؟» لتعيين كلمة مرور لحسابك)."
                    : "Sign in directly with email & password (or tap Forgot Password to set a password for your account)."}
                </p>
              )}

              <div className={cn("flex items-center justify-between text-[11px] font-bold", mutedText)}>
                {authMode === "login" ? (
                  <>
                    <button
                      type="button"
                      onClick={() => { setAuthMode("reset"); setAuthError(""); setAuthInfo(""); }}
                      className="cursor-pointer hover:underline"
                    >
                      {isAr ? "نسيت كلمة المرور؟" : "Forgot password?"}
                    </button>
                    <button
                      type="button"
                      onClick={() => { setAuthMode("register"); setAuthError(""); setAuthInfo(""); }}
                      className={cn("cursor-pointer underline", isDark ? "text-white" : "text-[#071F49]")}
                    >
                      {isAr ? "حساب جديد" : "Create account"}
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => { setAuthMode("login"); setAuthError(""); setAuthInfo(""); }}
                    className={cn("cursor-pointer underline", isDark ? "text-white" : "text-[#071F49]")}
                  >
                    {isAr ? "العودة لتسجيل الدخول" : "Back to Sign In"}
                  </button>
                )}
              </div>
            </div>
          </div>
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
                <p className="font-bold">{isAr ? "إصدار TestFlight الأول جاهز للمعاينة" : "First TestFlight Build Ready"}</p>
                <p className={mutedText}>
                  {isAr
                    ? "جرّب كل التبويبات والوضع الداكن ومعاينة VIP وشاركنا أي تعديل قبل الرفع للمراجعة."
                    : "Explore all 5 tabs, Dark Mode & VIP preview before App Store submission."}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* VIP StoreKit / RevenueCat Subscription Modal */}
        {vipSheetOpen && (
          <div
            className="fixed inset-0 z-50 flex items-end justify-center bg-[#04122B]/65 p-3 backdrop-blur-xs"
            onClick={() => setVipSheetOpen(false)}
          >
            <div
              className={cn("w-full max-w-[440px] rounded-3xl border p-5 space-y-4", cardBg)}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#60A5FA]">
                    STOREKIT · IN-APP SUBSCRIPTION
                  </p>
                  <h3 className="mt-1 text-lg font-black">
                    {isAr ? "عضوية VIP بدون إعلانات" : "VIP Ad-Free Membership"}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setVipSheetOpen(false)}
                  aria-label="Close"
                  className="cursor-pointer p-1"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setBillingCycle("monthly")}
                  className={cn(
                    "cursor-pointer rounded-2xl border p-3 text-center",
                    billingCycle === "monthly"
                      ? isDark
                        ? "border-white bg-white text-[#071F49]"
                        : "border-[#071F49] bg-[#071F49] text-white"
                      : cardBg
                  )}
                >
                  <p className="text-[11px] font-bold">{isAr ? "شهري" : "Monthly"}</p>
                  <p className="mt-0.5 text-lg font-black">$0.99</p>
                </button>
                <button
                  type="button"
                  onClick={() => setBillingCycle("yearly")}
                  className={cn(
                    "cursor-pointer rounded-2xl border p-3 text-center",
                    billingCycle === "yearly"
                      ? isDark
                        ? "border-white bg-white text-[#071F49]"
                        : "border-[#071F49] bg-[#071F49] text-white"
                      : cardBg
                  )}
                >
                  <p className="text-[11px] font-bold">{isAr ? "سنوي (-33%)" : "Yearly (-33%)"}</p>
                  <p className="mt-0.5 text-lg font-black">$7.99</p>
                </button>
              </div>

              <ul className="space-y-2 text-xs">
                {[
                  isAr ? "إزالة الإعلانات من التطبيق بالكامل" : "Remove all ads across the app",
                  isAr
                    ? `فتح جميع حلقات الماستر كلاس في ${courses.length} كورساً`
                    : `Unlock all VIP masterclasses across ${courses.length} courses`,
                  isAr ? "دفع آمن عبر Apple App Store (إلغاء في أي وقت)" : "Native Apple StoreKit billing — cancel anytime",
                ].map((line) => (
                  <li key={line} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-[#60A5FA]" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => {
                  toggleVipPreview();
                  setVipSheetOpen(false);
                }}
                className={cn(
                  "w-full cursor-pointer rounded-2xl py-3.5 text-xs font-black",
                  isDark ? "bg-white text-[#071F49]" : "bg-[#071F49] text-white"
                )}
              >
                {isAr ? "تفعيل معاينة VIP الآن (TestFlight)" : "Activate VIP Preview (TestFlight)"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
