"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowLeft, ArrowRight, Download, Eye, Loader2 } from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { withBasePath } from "@/lib/base-path";
import type { ExpertiseItem, OwnerProfile, SiteSettings } from "@/types/ecosystem";
import { HeroExperiencePreview } from "./HeroExperiencePreview";
import { InteractiveBrandLockup } from "./InteractiveBrandLockup";
import {
  PortraitFramesBehind,
  PortraitFramesLowerAccent,
} from "./PortraitMotionFrames";
import type { ProjectedIconCallout } from "./HeroThreeScene";
import {
  HERO_DISCIPLINES,
  type DisciplineId,
  type HeroDiscipline,
} from "./hero3d-data";

const HeroThreeScene = dynamic(
  () => import("./HeroThreeScene").then((mod) => mod.HeroThreeScene),
  { ssr: false }
);

interface ExecutiveHeroProps {
  profile: OwnerProfile;
  settings: SiteSettings;
  expertise: ExpertiseItem[];
  onDownloadCv: () => void;
  onPreviewCv: () => void;
  isGeneratingCv?: boolean;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ExecutiveHero({
  profile,
  onDownloadCv,
  onPreviewCv,
  isGeneratingCv = false,
}: ExecutiveHeroProps) {
  const { locale, dir, dict } = useLocale();
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const reducedMotion = Boolean(prefersReducedMotion);

  const sectionRef = useRef<HTMLElement>(null);
  const portraitParallaxRef = useRef<HTMLDivElement>(null);
  const ambientLightRef = useRef<HTMLDivElement>(null);
  const royalDepthLightRef = useRef<HTMLDivElement>(null);
  const closeGraceTimerRef = useRef<number | null>(null);
  const isHoveringPreviewRef = useRef(false);

  const [activeDisciplineId, setActiveDisciplineId] =
    useState<DisciplineId | null>(null);
  const [desktopPreviewPosition, setDesktopPreviewPosition] = useState<{
    width: string;
    left: string;
    top: string;
  } | null>(null);
  const [scrollVal, setScrollVal] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgGridScrollY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setScrollVal(latest);
  });

  useEffect(() => {
    return () => {
      if (closeGraceTimerRef.current) {
        window.clearTimeout(closeGraceTimerRef.current);
      }
    };
  }, []);

  const DirectionalArrow = locale === "ar" ? ArrowLeft : ArrowRight;

  const activeDiscipline = activeDisciplineId
    ? HERO_DISCIPLINES.find((item) => item.id === activeDisciplineId) ?? null
    : null;

  const clearCloseTimer = useCallback(() => {
    if (closeGraceTimerRef.current) {
      window.clearTimeout(closeGraceTimerRef.current);
      closeGraceTimerRef.current = null;
    }
  }, []);

  const handleHoverEnter = useCallback(
    (id: DisciplineId) => {
      clearCloseTimer();
      setActiveDisciplineId(id);
    },
    [clearCloseTimer]
  );

  const handleHoverLeave = useCallback(() => {
    clearCloseTimer();
    closeGraceTimerRef.current = window.setTimeout(() => {
      if (!isHoveringPreviewRef.current) {
        setActiveDisciplineId(null);
      }
    }, 320);
  }, [clearCloseTimer]);

  const handleTapToggle = useCallback(
    (id: DisciplineId | null) => {
      clearCloseTimer();
      setActiveDisciplineId((prev) => {
        if (id === null) return null;
        return prev === id ? null : id;
      });
    },
    [clearCloseTimer]
  );

  const handleSelectDiscipline = useCallback(
    (discipline: HeroDiscipline) => {
      router.push(discipline.href);
    },
    [router]
  );

  const handlePreviewMouseEnter = () => {
    isHoveringPreviewRef.current = true;
    clearCloseTimer();
  };

  const handlePreviewMouseLeave = () => {
    isHoveringPreviewRef.current = false;
    handleHoverLeave();
  };

  const handleClosePreview = () => {
    isHoveringPreviewRef.current = false;
    clearCloseTimer();
    setActiveDisciplineId(null);
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    if (sectionRef.current) {
      sectionRef.current.style.setProperty("--hero-px", nx.toFixed(3));
      sectionRef.current.style.setProperty("--hero-py", ny.toFixed(3));
    }

    if (ambientLightRef.current) {
      ambientLightRef.current.style.transform = `translate3d(${(nx * 78).toFixed(1)}px, ${(ny * 56).toFixed(1)}px, 0)`;
    }

    if (royalDepthLightRef.current) {
      royalDepthLightRef.current.style.transform = `translate3d(${(-nx * 52).toFixed(1)}px, ${(-ny * 42).toFixed(1)}px, 0)`;
    }
  };

  const resetStageParallax = () => {
    if (sectionRef.current) {
      sectionRef.current.style.setProperty("--hero-px", "0");
      sectionRef.current.style.setProperty("--hero-py", "0");
    }
    if (ambientLightRef.current) {
      ambientLightRef.current.style.transform = "translate3d(0px, 0px, 0)";
    }
    if (royalDepthLightRef.current) {
      royalDepthLightRef.current.style.transform = "translate3d(0px, 0px, 0)";
    }
  };

  // Collision-free Desktop Preview coordinates measured against live DOM rects of Emblem, Name & Portrait
  const handleCalloutChange = useCallback(
    (nextCallout: ProjectedIconCallout | null) => {
      if (!nextCallout || nextCallout.width < 1024) {
        setDesktopPreviewPosition(null);
        return;
      }

      const w = nextCallout.width;
      const h = nextCallout.height;
      const approxHeight = 225;

      const secRect = sectionRef.current?.getBoundingClientRect();
      const emblemRect = sectionRef.current
        ?.querySelector<HTMLElement>("[data-hero-logo-lockup] img")
        ?.getBoundingClientRect();
      const portraitRect = portraitParallaxRef.current
        ?.querySelector<HTMLElement>("img")
        ?.getBoundingClientRect();

      const emblemLeft =
        secRect && emblemRect ? emblemRect.left - secRect.left : w * 0.25;
      const emblemRight =
        secRect && emblemRect ? emblemRect.right - secRect.left : w * 0.35;
      const leftColCenter = (emblemLeft + emblemRight) * 0.5;
      const portraitLeft =
        secRect && portraitRect ? portraitRect.left - secRect.left : w * 0.62;

      const isTopZone = nextCallout.y < h * 0.44;
      let panelWidth = Math.min(380, Math.max(305, w * 0.26));
      let left: number;
      let top: number;

      if (isTopZone) {
        if (nextCallout.x < leftColCenter - 35) {
          // Top-left icon: place inside open right alley strictly between Emblem right and Portrait left
          const alleyAvail = portraitLeft - emblemRight - 28;
          panelWidth = Math.min(385, Math.max(295, alleyAvail));
          left = Math.max(emblemRight + 14, portraitLeft - panelWidth - 14);
        } else {
          // Center/Top-right icons: place cleanly in upper-left bay strictly left of Emblem left
          const bayAvail = emblemLeft - 36;
          panelWidth = Math.min(350, Math.max(295, bayAvail));
          left = Math.max(18, emblemLeft - panelWidth - 16);
        }
        top = 18;
      } else {
        // Mid/Lower icons: place horizontally adjacent away from icon & portrait
        const preferredX =
          nextCallout.x < leftColCenter
            ? nextCallout.x + 84
            : nextCallout.x - panelWidth - 72;
        left = Math.max(20, Math.min(portraitLeft - panelWidth - 14, preferredX));
        top = Math.max(
          h - approxHeight - 16,
          Math.min(h - approxHeight - 14, nextCallout.y - approxHeight * 0.48)
        );
      }

      setDesktopPreviewPosition({
        width: `${Math.round(panelWidth)}px`,
        left: `${Math.round(left)}px`,
        top: `${Math.round(top)}px`,
      });
    },
    []
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-primary-heading"
      data-hero-theme="pearl-white-luxury"
      onPointerMove={handleStagePointerMove}
      onPointerLeave={resetStageParallax}
      style={{
        backgroundColor: "#F8FAFF",
        backgroundImage:
          "radial-gradient(ellipse 68% 62% at 16% 18%, rgba(255, 255, 255, 0.98) 0%, transparent 58%), radial-gradient(ellipse 64% 66% at 84% 22%, rgba(226, 236, 250, 0.78) 0%, transparent 62%), radial-gradient(ellipse 72% 58% at 24% 88%, rgba(18, 80, 194, 0.12) 0%, transparent 64%), radial-gradient(ellipse 58% 54% at 78% 92%, rgba(7, 31, 73, 0.10) 0%, transparent 62%), linear-gradient(135deg, #FFFFFF 0%, #F5F8FE 44%, #EBF1FB 74%, #F2F6FD 100%)",
      }}
      className="hero-pearl-stage relative overflow-hidden border-b border-[#071F49]/12"
    >
      {/* Living Background Motion System: Pearl White, Royal Blue Light Fields & Fine Grid Depth */}
      <div
        aria-hidden="true"
        data-hero-motion-bg="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="hero-motion-royal-wave-a absolute -top-28 -left-24 h-[440px] w-[480px] rounded-full sm:h-[580px] sm:w-[660px]" />
        <div className="hero-motion-royal-wave-b absolute -top-20 right-[4%] h-[380px] w-[380px] rounded-full sm:h-[560px] sm:w-[560px]" />
        <div className="hidden md:block hero-motion-navy-pool-a absolute bottom-[-160px] left-[20%] h-[500px] w-[620px] rounded-full" />
        <div className="hidden md:block hero-motion-navy-pool-b absolute bottom-[-140px] right-[-6%] h-[460px] w-[540px] rounded-full" />
        <div className="hero-motion-pearl-sheen absolute -inset-16" />

        {/* Dual Counter-Parallax Mouse-Reactive Studio Lights */}
        <div
          ref={ambientLightRef}
          style={{
            background:
              "radial-gradient(circle, rgba(255, 255, 255, 0.90) 0%, rgba(218, 232, 252, 0.38) 46%, transparent 72%)",
          }}
          className="absolute left-1/4 top-1/4 h-[400px] w-[400px] rounded-full transition-transform duration-500 ease-out will-change-transform sm:h-[460px] sm:w-[460px]"
        />
        <div
          ref={royalDepthLightRef}
          style={{
            background:
              "radial-gradient(circle, rgba(18, 80, 194, 0.14) 0%, rgba(7, 31, 73, 0.08) 44%, transparent 72%)",
          }}
          className="hidden sm:block absolute bottom-[8%] left-[12%] h-[420px] w-[520px] rounded-full transition-transform duration-700 ease-out will-change-transform"
        />

        {/* Animated Subtle Architectural Geometric Lines */}
        <motion.div
          style={reducedMotion ? undefined : { y: bgGridScrollY }}
          className="hero-fine-grid absolute inset-0"
        />
        <div
          style={{
            transform: reducedMotion
              ? "none"
              : "translate3d(calc(var(--hero-px, 0) * -18px), calc(var(--hero-py, 0) * -12px), 0)",
          }}
          className="hidden sm:block absolute inset-0 transition-transform duration-500 ease-out will-change-transform"
        >
          <svg
            viewBox="0 0 1440 780"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full"
            fill="none"
          >
            <line
              x1="-60"
              y1="620"
              x2="960"
              y2="-40"
              stroke="#1250C2"
              strokeOpacity="0.09"
              strokeWidth="1"
              strokeDasharray="92 48 22 44"
              className={reducedMotion ? "" : "hero-geo-dash-slow"}
            />
            <line
              x1="180"
              y1="820"
              x2="1320"
              y2="140"
              stroke="#071F49"
              strokeOpacity="0.075"
              strokeWidth="0.9"
              strokeDasharray="64 36 18 32"
              className={reducedMotion ? "" : "hero-geo-dash-slow"}
            />
            <path
              d="M 110 110 L 340 110 L 395 165 L 395 340"
              stroke="#1250C2"
              strokeOpacity="0.11"
              strokeWidth="1"
              className={reducedMotion ? "" : "hero-geo-fade-segment"}
            />
            <path
              d="M 1340 690 L 1060 690 L 990 620 L 990 480"
              stroke="#6884AA"
              strokeOpacity="0.15"
              strokeWidth="1"
              className={reducedMotion ? "" : "hero-geo-fade-segment-delayed"}
            />
            <circle
              cx="315"
              cy="390"
              r="240"
              stroke="#1250C2"
              strokeOpacity="0.065"
              strokeWidth="0.9"
              strokeDasharray="36 28 12 24"
              className={reducedMotion ? "" : "hero-geo-rotate-slow"}
            />
          </svg>
        </div>
      </div>

      {/* Real-Time Interactive 3D Orbital System */}
      <HeroThreeScene
        activeId={activeDisciplineId}
        scrollProgress={reducedMotion ? 0 : scrollVal}
        onHoverEnter={handleHoverEnter}
        onHoverLeave={handleHoverLeave}
        onTapToggle={handleTapToggle}
        onCalloutChange={handleCalloutChange}
        onSelectDiscipline={handleSelectDiscipline}
        reducedMotion={reducedMotion}
      />

      {/* Keyboard-Accessible Navigation Fallback for All 6 3D Disciplines */}
      <nav
        aria-label={locale === "ar" ? "المجالات التفاعلية" : "Interactive Disciplines"}
        className="sr-only focus-within:not-sr-only focus-within:absolute focus-within:left-4 focus-within:top-4 focus-within:z-40 focus-within:flex focus-within:flex-wrap focus-within:gap-1.5 focus-within:rounded-2xl focus-within:bg-white/95 focus-within:p-2 focus-within:shadow-lg"
      >
        {HERO_DISCIPLINES.map((discipline) => (
          <Link
            key={discipline.id}
            href={discipline.href}
            onFocus={() => handleHoverEnter(discipline.id)}
            onBlur={handleHoverLeave}
            className="rounded-lg px-2.5 py-1 text-xs font-semibold text-[#071F49] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1250C2]"
          >
            {locale === "ar" ? discipline.title.ar : discipline.title.en}
          </Link>
        ))}
      </nav>

      {/* DESKTOP (`>=1024px`) Floating Frosted-Glass Visual Demonstration Panel Adjacent to Active 3D Icon */}
      <div className="pointer-events-none hidden lg:block">
        <AnimatePresence>
          {activeDiscipline && desktopPreviewPosition && (
            <motion.div
              key={activeDiscipline.id}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 6 }}
              transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
              style={desktopPreviewPosition}
              onMouseEnter={handlePreviewMouseEnter}
              onMouseLeave={handlePreviewMouseLeave}
              className="pointer-events-auto absolute z-30"
            >
              <HeroExperiencePreview
                discipline={activeDiscipline}
                locale={locale}
                reducedMotion={reducedMotion}
                onClose={handleClosePreview}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* MOBILE & TABLET (`<1024px`) Floating Touch Visual Demonstration Overlay */}
      <div className="pointer-events-none lg:hidden">
        <AnimatePresence>
          {activeDiscipline && (
            <motion.div
              key={activeDiscipline.id}
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
              className="pointer-events-auto absolute inset-x-3 bottom-3 z-40 mx-auto max-w-md sm:inset-x-6 sm:bottom-5"
            >
              <HeroExperiencePreview
                discipline={activeDiscipline}
                locale={locale}
                reducedMotion={reducedMotion}
                onClose={handleClosePreview}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Responsive Interactive Composition Stage */}
      <div
        dir="ltr"
        className="pointer-events-none relative z-20 mx-auto grid max-w-[1440px] grid-cols-1 items-end px-4 sm:px-6 lg:min-h-[690px] lg:grid-cols-12 lg:px-10 xl:min-h-[750px]"
      >
        {/* RIGHT (Desktop) / TOP (Mobile & Tablet): Strictly Locked Static Original Portrait Framed by 3D Orbiting Geometry */}
        <div
          data-portrait-locked="true"
          className="order-1 relative flex h-[272px] items-end justify-center overflow-hidden pt-2 sm:h-[330px] sm:pt-4 md:h-[378px] lg:order-2 lg:col-span-5 lg:h-[690px] lg:justify-end lg:pe-2 lg:pt-8 xl:h-[750px] xl:pe-6"
        >
          <div
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(ellipse 68% 72% at 50% 46%, rgba(255, 255, 255, 0.92) 0%, rgba(18, 80, 194, 0.10) 46%, transparent 76%)",
            }}
            className="pointer-events-none absolute inset-x-4 bottom-0 top-2 lg:inset-x-6 lg:top-8"
          />

          <PortraitFramesBehind reducedMotion={reducedMotion} />

          <div
            ref={portraitParallaxRef}
            style={{ transform: "none" }}
            className="hero-portrait-mask-mobile relative z-20 flex h-full w-full items-end justify-center lg:justify-end"
          >
            <img
              src={withBasePath("/images/ahmed-portrait-original.png")}
              alt={profile.nameEn}
              width={682}
              height={1024}
              fetchPriority="high"
              loading="eager"
              decoding="sync"
              style={{ transform: "none" }}
              className="hero-portrait-pearl-shadow pointer-events-none h-[96%] w-auto max-w-none select-none object-contain object-bottom lg:h-[95%] lg:max-w-full"
            />
          </div>

          <PortraitFramesLowerAccent reducedMotion={reducedMotion} />
        </div>

        {/* LEFT (Desktop) / LOWER STAGE (Mobile & Tablet): Centered Official Logo, Cinematic Name & Controls */}
        <motion.div
          dir={dir}
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          className="order-2 -mt-1 flex w-full flex-col items-center justify-center pb-5 text-center sm:mt-0 sm:pb-7 lg:order-1 lg:col-span-7 lg:mx-auto lg:max-w-[640px] lg:items-center lg:self-center lg:py-14 lg:text-center xl:py-20"
        >
          {/* Official Unified /brand/ae-infinity.png Logo + Cinematic Letter-by-Letter Ahmed Elgarhy */}
          <InteractiveBrandLockup reducedMotion={reducedMotion} />

          {/* Clean Executive Descriptor Line */}
          <p className="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[11.5px] font-semibold tracking-wide text-[#2C4670] sm:text-sm">
            {locale === "ar" ? (
              <>
                <span className="font-bold text-[#071F49]">القيادة التسويقية</span>
                <span aria-hidden="true" className="text-[#1250C2]/65">
                  •
                </span>
                <span>هندسة البرمجيات</span>
                <span aria-hidden="true" className="text-[#1250C2]/65">
                  •
                </span>
                <span>تصميم المنتجات والذكاء الاصطناعي</span>
              </>
            ) : (
              <>
                <span className="font-bold text-[#071F49]">Strategic Marketing</span>
                <span aria-hidden="true" className="text-[#1250C2]/65">
                  •
                </span>
                <span>Software Engineering</span>
                <span aria-hidden="true" className="text-[#1250C2]/65">
                  •
                </span>
                <span>Product Design & AI</span>
              </>
            )}
          </p>

          {/* SYMMETRICAL INTERACTIVE SERVICE MATRIX (Mobile Grid: zero clipping + Desktop quick index) */}
          <div
            data-hero-ui="service-selector"
            dir={dir}
            role="tablist"
            aria-label={locale === "ar" ? "استكشف التخصصات التفاعلية" : "Interactive Services"}
            className="pointer-events-auto mt-3 grid w-full max-w-[360px] grid-cols-2 gap-1.5 sm:max-w-[540px] sm:grid-cols-3 lg:mt-4 lg:flex lg:max-w-[600px] lg:flex-wrap lg:justify-center lg:gap-1.5"
          >
            {HERO_DISCIPLINES.map((discipline) => {
              const isSelected = activeDisciplineId === discipline.id;
              return (
                <button
                  key={discipline.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  data-hero-service-tab={discipline.id}
                  onMouseEnter={() => {
                    if (window.innerWidth >= 1024) handleHoverEnter(discipline.id);
                  }}
                  onMouseLeave={() => {
                    if (window.innerWidth >= 1024) handleHoverLeave();
                  }}
                  onClick={() => handleTapToggle(discipline.id)}
                  className={`inline-flex min-h-[34px] cursor-pointer items-center justify-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1250C2] lg:px-3 ${
                    isSelected
                      ? "border-[#071F49] bg-[#071F49] text-white shadow-sm"
                      : "border-[#071F49]/15 bg-white/88 text-[#071F49] hover:border-[#1250C2]/50 hover:bg-white"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                      isSelected ? "bg-[#7CB0FF]" : "bg-[#1250C2]"
                    }`}
                  />
                  <span className="truncate">
                    {locale === "ar" ? discipline.shortTitle.ar : discipline.shortTitle.en}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Executive Action Controls + Dynamic Bilingual CV Engine */}
          <div className="pointer-events-auto mt-3.5 flex flex-wrap items-center justify-center gap-2 sm:mt-5 sm:gap-3">
            <Link
              href="/portfolio"
              className="hero-btn-primary inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-gradient-to-br from-[#071F49] via-[#1250C2] to-[#0A2A66] px-4 py-2 text-[11.5px] font-bold tracking-wide text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1250C2] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8FAFF] sm:min-h-[48px] sm:gap-2 sm:px-6 sm:py-2.5 sm:text-sm"
            >
              <span>{locale === "ar" ? "استكشف الأعمال" : "Explore Work"}</span>
              <DirectionalArrow
                aria-hidden="true"
                className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4"
              />
            </Link>

            <Link
              href="/contact"
              className="hero-btn-secondary inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[#0D3C91]/20 bg-white/90 px-4 py-2 text-[11.5px] font-bold text-[#071F49] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1250C2] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8FAFF] sm:min-h-[48px] sm:gap-2 sm:px-6 sm:py-2.5 sm:text-sm"
            >
              <span>{dict.hero.contactMe}</span>
            </Link>

            <div
              data-hero-cv-group="true"
              className="inline-flex min-h-[42px] items-center overflow-hidden rounded-full border border-[#1250C2]/22 bg-white/92 shadow-[0_8px_22px_-12px_rgba(7,31,73,0.18)] backdrop-blur-md sm:min-h-[48px]"
            >
              <button
                type="button"
                onClick={onDownloadCv}
                disabled={isGeneratingCv}
                data-hero-cv-download="true"
                aria-label={dict.hero.downloadCv}
                className="inline-flex h-full min-h-[42px] cursor-pointer items-center gap-1.5 px-3.5 py-2 text-[11.5px] font-bold text-[#071F49] transition hover:bg-[#1250C2]/8 hover:text-[#1250C2] disabled:cursor-wait disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1250C2] sm:min-h-[48px] sm:px-4 sm:py-2.5 sm:text-xs"
              >
                {isGeneratingCv ? (
                  <Loader2 aria-hidden="true" className="h-3.5 w-3.5 animate-spin text-[#1250C2]" />
                ) : (
                  <Download aria-hidden="true" className="h-3.5 w-3.5 text-[#1250C2]" />
                )}
                <span>{dict.hero.downloadCv}</span>
              </button>

              <span aria-hidden="true" className="h-5 w-px bg-[#071F49]/15" />

              <button
                type="button"
                onClick={onPreviewCv}
                data-hero-cv-preview="true"
                title={
                  locale === "ar"
                    ? "معاينة السيرة الذاتية واختيار اللغة"
                    : "Preview CV & Choose Language"
                }
                aria-label={
                  locale === "ar"
                    ? "معاينة السيرة الذاتية واختيار اللغة"
                    : "Preview CV & Choose Language"
                }
                className="inline-flex h-full min-h-[42px] cursor-pointer items-center gap-1 px-3 py-2 text-[11px] font-semibold text-[#2E4B7C] transition hover:bg-[#071F49] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1250C2] sm:min-h-[48px] sm:px-3.5 sm:text-xs"
              >
                <Eye aria-hidden="true" className="h-3.5 w-3.5" />
                <span>{locale === "ar" ? "معاينة" : "Preview"}</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
