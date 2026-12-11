"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Download,
  Eye,
  MousePointerClick,
  Play,
  Sparkles,
} from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { withBasePath } from "@/lib/base-path";
import { useCvEngine } from "@/components/cv/CvEngineProvider";
import { InteractiveBrandLockup } from "@/components/home/InteractiveBrandLockup";
import {
  PortraitFramesBehind,
  PortraitFramesLowerAccent,
} from "@/components/home/PortraitMotionFrames";
import {
  UPGRADED_HERO_SERVICES,
  type HeroServiceId,
} from "@/data/hero-services";
import {
  InteractiveServiceShowcaseInline,
  InteractiveServiceShowcaseModal,
} from "@/components/home/InteractiveServiceShowcase";

export default function HeroPreviewPage() {
  const { locale, dir, dict } = useLocale();
  const { downloadCvNow, openCvPreview, isGeneratingCv } = useCvEngine();
  const [hoveredId, setHoveredId] = useState<HeroServiceId | null>(null);
  const [modalServiceId, setModalServiceId] = useState<HeroServiceId | null>(null);
  const [inlineServiceId, setInlineServiceId] = useState<HeroServiceId>("software");

  const DirectionalArrow = locale === "ar" ? ArrowLeft : ArrowRight;

  const openShowcase = (id: HeroServiceId) => {
    setInlineServiceId(id);
    setModalServiceId(id);
  };

  return (
    <div className="pb-20">
      {/* Top Preview Banner */}
      <div className="border-b border-[#1250C2]/25 bg-[#071F49] px-4 py-2.5 text-center text-xs font-semibold text-white">
        {locale === "ar"
          ? "معاينة الواجهة التفاعلية المطوّرة — اضغط على أي أيقونة من الـ 6 لفتح تجربة حية تفاعلية مبهرة (موقع ولوحة تحكم، أرقام تسويقية، استوديو تصميم، رادار كوتشينج، وذكاء اصطناعي)"
          : "Upgraded Interactive Hero Preview — Click any of the 6 sculpted 3D icons to launch its live interactive simulator"}
      </div>

      {/* UPGRADED EXECUTIVE HERO */}
      <section
        data-hero-theme="pearl-white-luxury"
        style={{
          backgroundColor: "#F8FAFF",
          backgroundImage:
            "radial-gradient(ellipse 68% 62% at 16% 18%, rgba(255,255,255,0.98) 0%, transparent 58%), radial-gradient(ellipse 64% 66% at 84% 22%, rgba(226,236,250,0.78) 0%, transparent 62%), radial-gradient(ellipse 72% 58% at 24% 88%, rgba(18,80,194,0.12) 0%, transparent 64%), linear-gradient(135deg, #FFFFFF 0%, #F5F8FE 44%, #EBF1FB 74%, #F2F6FD 100%)",
        }}
        className="relative overflow-hidden border-b border-[#071F49]/12"
      >
        <div
          aria-hidden="true"
          className="hero-fine-grid pointer-events-none absolute inset-0"
        />

        <div
          dir="ltr"
          className="relative z-20 mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-6 px-4 py-6 sm:px-6 lg:min-h-[700px] lg:grid-cols-12 lg:px-10 lg:py-0"
        >
          {/* RIGHT (Desktop) / TOP (Mobile): Static Portrait + ALL 6 Sculpted 3D Icons Orbiting Inside Bounds */}
          <div className="order-1 relative mx-auto flex h-[350px] w-full max-w-[560px] items-end justify-center sm:h-[420px] lg:order-2 lg:col-span-6 lg:h-[680px] lg:max-w-[660px] lg:pt-8">
            <PortraitFramesBehind reducedMotion={false} />

            <div className="hero-portrait-mask-mobile relative z-20 flex h-full w-full items-end justify-center">
              <img
                src={withBasePath("/images/ahmed-portrait-original.png")}
                alt="Ahmed Elgarhy"
                width={682}
                height={1024}
                className="hero-portrait-pearl-shadow pointer-events-none h-[93%] w-auto max-w-none select-none object-contain object-bottom"
              />
            </div>

            <PortraitFramesLowerAccent reducedMotion={false} />

            {/* 6 SCULPTED 3D PLATINUM ICONS — Guaranteed 100% Inside Viewport on All Widths */}
            {UPGRADED_HERO_SERVICES.map((svc) => {
              const isHovered = hoveredId === svc.id;
              const isOpen = modalServiceId === svc.id;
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
                <button
                  key={svc.id}
                  type="button"
                  onMouseEnter={() => setHoveredId(svc.id)}
                  onMouseLeave={() => setHoveredId((cur) => (cur === svc.id ? null : cur))}
                  onClick={() => openShowcase(svc.id)}
                  style={{
                    ["--desk-x" as string]: svc.orbitDesktop.insetX,
                    ["--desk-top" as string]: svc.orbitDesktop.top,
                    ["--mob-top" as string]: mobileTop,
                  }}
                  className={`group absolute z-30 flex cursor-pointer flex-col items-center gap-1.5 focus-visible:outline-none ${sidePosClass} top-[var(--mob-top)] lg:top-[var(--desk-top)]`}
                >
                  {/* Sleek Floating Hover Teaser Tooltip */}
                  <AnimatePresence>
                    {isHovered && (
                      <motion.div
                        dir={dir}
                        initial={{ opacity: 0, y: 6, scale: 0.94 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 4, scale: 0.95 }}
                        transition={{ duration: 0.16 }}
                        className="pointer-events-none absolute -top-11 z-40 hidden whitespace-nowrap rounded-full border border-[#38BDF8]/45 bg-[#071F49]/95 px-3 py-1.5 text-[10.5px] font-bold text-white shadow-[0_12px_28px_-8px_rgba(7,31,73,0.7)] lg:flex lg:items-center lg:gap-1.5"
                      >
                        <Play className="h-3 w-3 fill-[#38BDF8] text-[#38BDF8]" />
                        <span>{svc.hoverTeaser[locale]}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Sculpted 3D Icon Glass Pedestal with Gentle Levitation */}
                  <motion.span
                    animate={{ y: [0, -6, 0] }}
                    transition={{
                      duration: 4.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: svc.orbitDesktop.delay * 0.45,
                    }}
                    className={`relative flex h-16 w-16 items-center justify-center rounded-2xl border transition-all duration-300 sm:h-20 sm:w-20 lg:h-[88px] lg:w-[88px] ${
                      isHovered || isOpen
                        ? "scale-110 border-[#1250C2] bg-white shadow-[0_20px_42px_-10px_rgba(18,80,194,0.5)] ring-2 ring-[#38BDF8]/40"
                        : "border-white/95 bg-white/82 shadow-[0_16px_32px_-14px_rgba(7,31,73,0.3)] backdrop-blur-md hover:scale-105"
                    }`}
                  >
                    <img
                      src={svc.iconSrc}
                      alt={svc.shortLabel[locale]}
                      className="h-14 w-14 object-contain drop-shadow-[0_6px_12px_rgba(7,31,73,0.22)] transition-transform duration-300 group-hover:scale-105 sm:h-16 sm:w-16 lg:h-[74px] lg:w-[74px]"
                    />
                    {/* Live Interactive Pulse Dot */}
                    <span className="absolute -top-1 -right-1 flex h-3 w-3">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#38BDF8] opacity-60" />
                      <span className="relative inline-flex h-3 w-3 rounded-full border border-white bg-[#1250C2]" />
                    </span>
                  </motion.span>

                  {/* Crisp Label Pill */}
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold shadow-xs backdrop-blur-md transition sm:text-[11px] ${
                      isHovered || isOpen
                        ? "border-[#071F49] bg-[#071F49] text-white"
                        : "border-[#071F49]/15 bg-white/94 text-[#071F49]"
                    }`}
                  >
                    {svc.shortLabel[locale]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* LEFT (Desktop) / LOWER (Mobile): Brand Lockup + Clean Interactive Launcher Cards + CTAs */}
          <div
            dir={dir}
            className="order-2 flex w-full flex-col items-center text-center lg:order-1 lg:col-span-6 lg:mx-auto lg:max-w-[600px] lg:py-10"
          >
            <InteractiveBrandLockup reducedMotion={false} />

            {/* Executive 15-Year Trust Pill */}
            <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-[#1250C2]/25 bg-white/92 px-4 py-1 text-xs font-bold text-[#071F49] shadow-2xs">
              <Sparkles className="h-3.5 w-3.5 text-[#1250C2]" />
              <span>
                {locale === "ar"
                  ? "+15 عامًا من القيادة التنفيذية • تسويق • برمجة • كوتشينج"
                  : "15+ Years Executive Leadership • Marketing • Engineering • Coaching"}
              </span>
            </div>

            <p className="mt-2.5 max-w-[540px] text-xs leading-relaxed font-semibold text-[#2C4670] sm:text-sm">
              {locale === "ar"
                ? "اضغط على أي تخصص لتجربة نموذج تفاعلي حي (مواقع ولوحات تحكم، حملات وأرقام تسويقية، استوديو تصميم، وذكاء اصطناعي)"
                : "Click any specialty below or around the portrait to launch its live interactive studio demo"}
            </p>

            {/* Compact 2x3 Executive Interactive Launcher Grid */}
            <div className="mt-4 grid w-full grid-cols-2 gap-2.5 sm:grid-cols-3">
              {UPGRADED_HERO_SERVICES.map((svc) => {
                const active = hoveredId === svc.id || modalServiceId === svc.id;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onMouseEnter={() => setHoveredId(svc.id)}
                    onMouseLeave={() => setHoveredId((cur) => (cur === svc.id ? null : cur))}
                    onClick={() => openShowcase(svc.id)}
                    className={`group flex cursor-pointer flex-col items-start rounded-2xl border p-3 text-start transition-all duration-200 ${
                      active
                        ? "-translate-y-0.5 border-[#1250C2] bg-[#071F49] text-white shadow-[0_18px_36px_-14px_rgba(18,80,194,0.55)]"
                        : "border-[#071F49]/12 bg-white/90 text-[#071F49] shadow-2xs hover:-translate-y-0.5 hover:border-[#1250C2]/50 hover:bg-white"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <img
                        src={svc.iconSrc}
                        alt=""
                        className="h-9 w-9 object-contain drop-shadow-xs transition-transform group-hover:scale-110"
                      />
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9.5px] font-extrabold ${
                          active
                            ? "bg-[#38BDF8]/20 text-[#7DD3FC]"
                            : "bg-[#1250C2]/10 text-[#1250C2]"
                        }`}
                      >
                        <Play className="h-2.5 w-2.5 fill-current" />
                        <span>{locale === "ar" ? "تفاعلي" : "LIVE"}</span>
                      </span>
                    </div>
                    <div className="mt-2 text-xs font-extrabold">{svc.shortLabel[locale]}</div>
                    <div
                      className={`mt-0.5 text-[10px] font-semibold ${
                        active ? "text-[#A5C0EB]" : "text-[#4D678F]"
                      }`}
                    >
                      {svc.metricBadge[locale]}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Subtle Click Prompt */}
            <div className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-bold text-[#1250C2]">
              <MousePointerClick className="h-3.5 w-3.5" />
              <span>
                {locale === "ar"
                  ? "اضغط على أي بطاقة أو أيقونة 3D لفتح الاستوديو التفاعلي الكامل"
                  : "Click any card or orbiting 3D icon to launch the interactive studio"}
              </span>
            </div>

            {/* Primary Hero Conversion Controls */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gradient-to-br from-[#071F49] via-[#1250C2] to-[#0A2A66] px-5 py-2 text-xs font-bold text-white shadow-md transition hover:brightness-110 sm:text-sm"
              >
                <span>
                  {locale === "ar" ? "احجز استشارة / اطلب خدمة" : "Book Consultation / Hire Me"}
                </span>
                <DirectionalArrow className="h-4 w-4" />
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#0D3C91]/20 bg-white/92 px-5 py-2 text-xs font-bold text-[#071F49] transition hover:bg-white sm:text-sm"
              >
                <span>{locale === "ar" ? "استكشف الأعمال" : "Explore Work"}</span>
              </Link>
              <div className="inline-flex min-h-[44px] items-center overflow-hidden rounded-full border border-[#1250C2]/22 bg-white/92">
                <button
                  type="button"
                  onClick={() => void downloadCvNow(locale)}
                  disabled={isGeneratingCv}
                  className="inline-flex h-full cursor-pointer items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-[#071F49] hover:text-[#1250C2]"
                >
                  <Download className="h-3.5 w-3.5 text-[#1250C2]" />
                  <span>{dict.hero.downloadCv}</span>
                </button>
                <span className="h-5 w-px bg-[#071F49]/15" />
                <button
                  type="button"
                  onClick={() => void openCvPreview(locale)}
                  className="inline-flex h-full cursor-pointer items-center gap-1 px-3 py-2 text-xs font-semibold text-[#2E4B7C] hover:bg-[#071F49] hover:text-white"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>{locale === "ar" ? "معاينة" : "Preview"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FULL-SCREEN INTERACTIVE STUDIO MODAL (Triggered by clicking ANY of the 6 Icons) */}
      <InteractiveServiceShowcaseModal
        openId={modalServiceId}
        onSelect={(id) => {
          setModalServiceId(id);
          setInlineServiceId(id);
        }}
        onClose={() => setModalServiceId(null)}
        locale={locale}
        dir={dir}
      />

      {/* INLINE LIVE INTERACTIVE STUDIO DECK BELOW HERO SO USER CAN ALSO TEST ALL 6 IMMEDIATELY */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="mb-6 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1250C2]/25 bg-[#1250C2]/8 px-3.5 py-1 text-xs font-extrabold text-[#1250C2]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>
              {locale === "ar"
                ? "استوديو التجارب الحية — جميع التخصصات الـ 6"
                : "Executive Interactive Studio — All 6 Live Experiences"}
            </span>
          </span>
          <h2 className="mt-2 text-2xl font-black text-[#071F49] sm:text-3xl">
            {locale === "ar"
              ? "جرّب كل تخصص بنفسك كما سيبهر المستثمرين وأصحاب الأعمال"
              : "Experience Every Discipline Live — Built to Impress Decision Makers"}
          </h2>
        </div>

        <InteractiveServiceShowcaseInline
          activeId={inlineServiceId}
          onSelect={(id) => setInlineServiceId(id)}
          locale={locale}
          dir={dir}
        />
      </section>
    </div>
  );
}
