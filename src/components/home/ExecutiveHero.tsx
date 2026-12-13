"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpLeft,
  ArrowUpRight,
  Download,
  Eye,
  Loader2,
} from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { withBasePath } from "@/lib/base-path";
import type { ExpertiseItem, OwnerProfile, SiteSettings } from "@/types/ecosystem";
import { InteractiveBrandLockup } from "./InteractiveBrandLockup";
import {
  PortraitFramesBehind,
  PortraitFramesLowerAccent,
} from "./PortraitMotionFrames";

interface ExecutiveHeroProps {
  profile: OwnerProfile;
  settings: SiteSettings;
  expertise: ExpertiseItem[];
  onDownloadCv: () => void;
  onPreviewCv: () => void;
  isGeneratingCv?: boolean;
}

interface HeroServiceShortcut {
  id: string;
  iconSrc: string;
  orbitLabel: { ar: string; en: string };
  pillLabel: { ar: string; en: string };
  href: string;
  orbitDesktop: { side: "left" | "right"; insetX: string; top: string; delay: number };
  orbitMobile: { side: "left" | "right"; row: 0 | 1 | 2 };
}

const HERO_SERVICES: HeroServiceShortcut[] = [
  {
    id: "software",
    iconSrc: withBasePath("/brand/hero-icons/software.png"),
    orbitLabel: { ar: "برمجة المواقع", en: "Web Engineering" },
    pillLabel: { ar: "برمجة وتطوير المواقع", en: "Web & Systems Engineering" },
    href: "/services/web-development",
    orbitDesktop: { side: "left", insetX: "3%", top: "14%", delay: 0 },
    orbitMobile: { side: "left", row: 0 },
  },
  {
    id: "design",
    iconSrc: withBasePath("/brand/hero-icons/design.png"),
    orbitLabel: { ar: "تصميم واجهات UI/UX", en: "UI/UX Design" },
    pillLabel: { ar: "تصميم المواقع وواجهات UI/UX", en: "Web & UI/UX Design" },
    href: "/services/web-design",
    orbitDesktop: { side: "right", insetX: "2%", top: "11%", delay: 0.6 },
    orbitMobile: { side: "right", row: 0 },
  },
  {
    id: "marketing",
    iconSrc: withBasePath("/brand/hero-icons/marketing.png"),
    orbitLabel: { ar: "التسويق الإلكتروني", en: "Digital Marketing" },
    pillLabel: { ar: "التسويق الإلكتروني والتجارة الإلكترونية", en: "Digital & E-Commerce Marketing" },
    href: "/services/digital-marketing",
    orbitDesktop: { side: "right", insetX: "0%", top: "43%", delay: 1.8 },
    orbitMobile: { side: "right", row: 1 },
  },
  {
    id: "media-buying",
    iconSrc: withBasePath("/brand/hero-icons/media-buying.png"),
    orbitLabel: { ar: "ميديا باينج", en: "Media Buying" },
    pillLabel: { ar: "ميديا باينج وإدارة الإعلانات", en: "Media Buying & Paid Ads" },
    href: "/services/media-buying",
    orbitDesktop: { side: "left", insetX: "0%", top: "44%", delay: 1.2 },
    orbitMobile: { side: "left", row: 1 },
  },
  {
    id: "coaching",
    iconSrc: withBasePath("/brand/hero-icons/coaching.png"),
    orbitLabel: { ar: "لايف كوتشينج", en: "Life Coaching" },
    pillLabel: { ar: "لايف كوتشينج واستشارات", en: "Life Coaching & Advisory" },
    href: "/services/life-coaching",
    orbitDesktop: { side: "left", insetX: "4%", top: "73%", delay: 2.4 },
    orbitMobile: { side: "left", row: 2 },
  },
  {
    id: "mobile-apps",
    iconSrc: withBasePath("/brand/hero-icons/ai.png"),
    orbitLabel: { ar: "برمجة التطبيقات", en: "Mobile Apps" },
    pillLabel: { ar: "برمجة تطبيقات App Store وGoogle Play", en: "iOS, Android & AppGallery Apps" },
    href: "/services/mobile-apps",
    orbitDesktop: { side: "right", insetX: "3%", top: "73%", delay: 3.0 },
    orbitMobile: { side: "right", row: 2 },
  },
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ExecutiveHero({
  profile,
  onDownloadCv,
  onPreviewCv,
  isGeneratingCv = false,
}: ExecutiveHeroProps) {
  const { locale, dir, dict } = useLocale();
  const prefersReducedMotion = useReducedMotion();
  const reducedMotion = Boolean(prefersReducedMotion);

  const sectionRef = useRef<HTMLElement>(null);
  const ambientLightRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgGridScrollY = useTransform(scrollYProgress, [0, 1], [0, 40]);

  const DiagonalArrow = locale === "ar" ? ArrowUpLeft : ArrowUpRight;

  const handleStagePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reducedMotion || e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    if (ambientLightRef.current) {
      ambientLightRef.current.style.transform = `translate3d(${(nx * 64).toFixed(1)}px, ${(ny * 44).toFixed(1)}px, 0)`;
    }
  };

  const resetStageParallax = () => {
    if (ambientLightRef.current) {
      ambientLightRef.current.style.transform = "translate3d(0px, 0px, 0)";
    }
  };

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
          "radial-gradient(ellipse 68% 62% at 16% 18%, rgba(255, 255, 255, 0.98) 0%, transparent 58%), radial-gradient(ellipse 64% 66% at 84% 22%, rgba(226, 236, 250, 0.78) 0%, transparent 62%), radial-gradient(ellipse 72% 58% at 24% 88%, rgba(18, 80, 194, 0.11) 0%, transparent 64%), radial-gradient(ellipse 58% 54% at 78% 92%, rgba(7, 31, 73, 0.09) 0%, transparent 62%), linear-gradient(135deg, #FFFFFF 0%, #F5F8FE 46%, #EBF1FB 76%, #F2F6FD 100%)",
      }}
      className="hero-pearl-stage relative overflow-hidden border-b border-[#071F49]/12"
    >
      {/* Subtle Pearl White & Fine Architectural Grid Backdrop */}
      <div
        aria-hidden="true"
        data-hero-motion-bg="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="hero-motion-royal-wave-a absolute -top-28 -left-24 h-[440px] w-[480px] rounded-full sm:h-[560px] sm:w-[640px]" />
        <div className="hero-motion-royal-wave-b absolute -top-20 right-[4%] h-[380px] w-[380px] rounded-full sm:h-[520px] sm:w-[520px]" />
        <div
          ref={ambientLightRef}
          style={{
            background:
              "radial-gradient(circle, rgba(255, 255, 255, 0.92) 0%, rgba(218, 232, 252, 0.36) 46%, transparent 72%)",
          }}
          className="absolute left-1/4 top-1/4 h-[420px] w-[420px] rounded-full transition-transform duration-500 ease-out will-change-transform"
        />
        <motion.div
          style={reducedMotion ? undefined : { y: bgGridScrollY }}
          className="hero-fine-grid absolute inset-0"
        />
      </div>

      {/* Main Executive Composition Grid */}
      <div
        dir="ltr"
        className="relative z-20 mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-4 px-4 pt-4 pb-6 sm:px-6 lg:min-h-[680px] lg:grid-cols-12 lg:gap-6 lg:px-10 lg:py-0 xl:min-h-[720px]"
      >
        {/* RIGHT (Desktop) / TOP (Mobile): Locked Static Portrait + 6 Sculpted 3D Platinum Icons */}
        <div
          data-portrait-locked="true"
          className="order-1 relative mx-auto flex h-[340px] w-full max-w-[540px] items-end justify-center sm:h-[410px] lg:order-2 lg:col-span-6 lg:h-[670px] lg:max-w-[650px] lg:pt-6 xl:h-[710px]"
        >
          {/* Delicate Architectural Concentric Orbital Rings & Radial Spokes Behind Portrait */}
          <svg
            aria-hidden="true"
            viewBox="0 0 600 600"
            className="pointer-events-none absolute inset-0 m-auto h-[88%] w-[88%] opacity-70"
            fill="none"
          >
            <circle cx="300" cy="300" r="248" stroke="#9DB2CF" strokeOpacity="0.34" strokeWidth="1" />
            <circle
              cx="300"
              cy="300"
              r="204"
              stroke="#1250C2"
              strokeOpacity="0.16"
              strokeWidth="1"
              strokeDasharray="6 8"
            />
            <circle cx="300" cy="300" r="158" stroke="#9DB2CF" strokeOpacity="0.26" strokeWidth="1" />
            <line x1="72" y1="150" x2="210" y2="235" stroke="#9DB2CF" strokeOpacity="0.35" strokeWidth="1" />
            <line x1="528" y1="140" x2="390" y2="230" stroke="#9DB2CF" strokeOpacity="0.35" strokeWidth="1" />
            <line x1="56" y1="305" x2="185" y2="305" stroke="#9DB2CF" strokeOpacity="0.35" strokeWidth="1" />
            <line x1="544" y1="300" x2="415" y2="300" stroke="#9DB2CF" strokeOpacity="0.35" strokeWidth="1" />
            <line x1="88" y1="458" x2="212" y2="380" stroke="#9DB2CF" strokeOpacity="0.35" strokeWidth="1" />
            <line x1="512" y1="458" x2="388" y2="380" stroke="#9DB2CF" strokeOpacity="0.35" strokeWidth="1" />
          </svg>

          <PortraitFramesBehind reducedMotion={reducedMotion} />

          {/* Locked Static Executive Portrait */}
          <div
            style={{ transform: "none" }}
            className="hero-portrait-mask-mobile relative z-20 flex h-full w-full items-end justify-center"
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
              className="hero-portrait-pearl-shadow pointer-events-none h-[95%] w-auto max-w-none select-none object-contain object-bottom"
            />
          </div>

          <PortraitFramesLowerAccent reducedMotion={reducedMotion} />

          {/* 6 FLOATING SCULPTED 3D PLATINUM ICONS (Clean Floating Look, Direct Service Links) */}
          {HERO_SERVICES.map((svc) => {
            const mobileTop =
              svc.orbitMobile.row === 0
                ? "5%"
                : svc.orbitMobile.row === 1
                  ? "38%"
                  : "70%";
            const sidePosClass =
              svc.orbitDesktop.side === "left"
                ? "left-1 sm:left-3 lg:left-[var(--desk-x)] lg:right-auto"
                : "right-1 sm:right-3 lg:right-[var(--desk-x)] lg:left-auto";

            return (
              <Link
                key={svc.id}
                href={svc.href}
                style={{
                  ["--desk-x" as string]: svc.orbitDesktop.insetX,
                  ["--desk-top" as string]: svc.orbitDesktop.top,
                  ["--mob-top" as string]: mobileTop,
                }}
                className={`group absolute z-30 flex flex-col items-center gap-1 focus-visible:outline-none ${sidePosClass} top-[var(--mob-top)] lg:top-[var(--desk-top)]`}
              >
                <motion.span
                  animate={reducedMotion ? undefined : { y: [0, -6, 0] }}
                  transition={{
                    duration: 4.6,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: svc.orbitDesktop.delay * 0.45,
                  }}
                  className="flex h-16 w-16 items-center justify-center transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20 lg:h-[88px] lg:w-[88px]"
                >
                  <img
                    src={svc.iconSrc}
                    alt={svc.orbitLabel[locale]}
                    className="h-full w-full object-contain drop-shadow-[0_14px_18px_rgba(7,31,73,0.22)]"
                  />
                </motion.span>
                <span className="rounded-full border border-[#071F49]/12 bg-white/94 px-2.5 py-0.5 text-[10px] font-extrabold text-[#071F49] shadow-[0_6px_16px_-8px_rgba(7,31,73,0.25)] backdrop-blur-md transition group-hover:border-[#1250C2]/50 group-hover:bg-[#071F49] group-hover:text-white sm:text-[11px]">
                  {svc.orbitLabel[locale]}
                </span>
              </Link>
            );
          })}
        </div>

        {/* LEFT (Desktop) / LOWER (Mobile): Official Lockup + Brushed Silver Trust Pill + 2-Line Headline + 6 Clean Pills + 3 CTAs */}
        <motion.div
          dir={dir}
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
          className="order-2 flex w-full flex-col items-center text-center lg:order-1 lg:col-span-6 lg:mx-auto lg:max-w-[610px] lg:py-12"
        >
          {/* Official AE Eagle Emblem + Sculpted AHMED ELGARHY Wordmark */}
          <InteractiveBrandLockup reducedMotion={reducedMotion} />

          {/* Brushed Platinum Metallic Trust Pill */}
          <div className="mt-2.5 inline-flex items-center justify-center rounded-full border border-[#8FA5C4]/55 bg-gradient-to-b from-[#DCE5F2] via-[#C9D6E8] to-[#B6C5DC] px-5 py-1.5 text-xs font-extrabold text-[#071F49] shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_8px_20px_-10px_rgba(7,31,73,0.3)] sm:text-sm">
            {locale === "ar"
              ? "+15 عاماً من القيادة والخبرة التنفيذية"
              : "15+ Years of Executive Leadership & Experience"}
          </div>

          {/* Crisp Bold 2-Line Executive Specialty Statement */}
          <p className="mt-4 max-w-[560px] text-sm font-extrabold leading-relaxed text-[#0B224C] sm:text-base lg:text-[17px]">
            {locale === "ar" ? (
              <>
                برمجة وتصميم المواقع والتطبيقات • التسويق الإلكتروني والميديا باينج
                <br />
                التسويق العقاري، التجارة الإلكترونية، واللايف كوتشينج
              </>
            ) : (
              <>
                Web &amp; Mobile App Engineering • Digital Marketing &amp; Media Buying
                <br />
                Real Estate Marketing, E-Commerce &amp; Executive Life Coaching
              </>
            )}
          </p>

          {/* Clean 2-Row Frosted-White Service Pills — Full Uncut Labels */}
          <div
            data-hero-ui="service-selector"
            className="mt-5 flex w-full max-w-[600px] flex-wrap items-center justify-center gap-2"
          >
            {HERO_SERVICES.map((svc) => (
              <Link
                key={svc.id}
                href={svc.href}
                className="inline-flex min-h-[38px] items-center justify-center whitespace-nowrap rounded-xl border border-[#C7D4E6]/85 bg-white/92 px-3.5 py-2 text-[11px] font-bold text-[#071F49] shadow-[0_6px_16px_-10px_rgba(7,31,73,0.18)] backdrop-blur-md transition hover:-translate-y-0.5 hover:border-[#1250C2]/55 hover:bg-white hover:text-[#1250C2] sm:text-[12px]"
              >
                {svc.pillLabel[locale]}
              </Link>
            ))}
          </div>

          {/* Clean 3-Button Executive CTA Row */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 sm:mt-6 sm:gap-2.5 lg:flex-nowrap">
            <Link
              href="/contact"
              className="hero-btn-primary inline-flex min-h-[46px] items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#071F49] px-4 py-2.5 text-xs font-extrabold tracking-wide text-white shadow-[0_14px_28px_-10px_rgba(7,31,73,0.48)] transition hover:bg-[#0D2C66] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#071F49] sm:px-5 sm:text-[13px]"
            >
              <span>
                {locale === "ar" ? "احجز استشارة / اطلب خدمة" : "Book Consultation / Hire Me"}
              </span>
              <DiagonalArrow aria-hidden="true" className="h-4 w-4 shrink-0" />
            </Link>

            <Link
              href="/portfolio"
              className="hero-btn-secondary inline-flex min-h-[46px] items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#8DA6C9]/65 bg-white/94 px-4 py-2.5 text-xs font-extrabold text-[#071F49] shadow-[0_10px_22px_-14px_rgba(7,31,73,0.25)] transition hover:border-[#1250C2] hover:bg-white sm:px-5 sm:text-[13px]"
            >
              <span>{locale === "ar" ? "استكشف الأعمال" : "Explore Work"}</span>
            </Link>

            <div
              data-hero-cv-group="true"
              className="inline-flex min-h-[46px] items-center overflow-hidden whitespace-nowrap rounded-xl border border-[#C7D4E6]/90 bg-white/94 shadow-[0_10px_22px_-14px_rgba(7,31,73,0.22)] backdrop-blur-md"
            >
              <button
                type="button"
                onClick={onDownloadCv}
                disabled={isGeneratingCv}
                data-hero-cv-download="true"
                aria-label={dict.hero.downloadCv}
                className="inline-flex h-full min-h-[46px] cursor-pointer items-center gap-1.5 px-3.5 py-2 text-xs font-extrabold text-[#071F49] transition hover:bg-[#1250C2]/8 hover:text-[#1250C2] disabled:cursor-wait disabled:opacity-70"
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
                title={locale === "ar" ? "معاينة السيرة الذاتية" : "Preview CV"}
                aria-label={locale === "ar" ? "معاينة السيرة الذاتية" : "Preview CV"}
                className="inline-flex h-full min-h-[46px] cursor-pointer items-center gap-1 px-2.5 py-2 text-xs font-bold text-[#2E4B7C] transition hover:bg-[#071F49] hover:text-white"
              >
                <Eye aria-hidden="true" className="h-3.5 w-3.5" />
                <span className="sr-only sm:not-sr-only">{locale === "ar" ? "معاينة" : "Preview"}</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
