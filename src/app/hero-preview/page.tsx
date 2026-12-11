"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  Eye,
  Sparkles,
  X,
} from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { withBasePath } from "@/lib/base-path";
import { useCvEngine } from "@/components/cv/CvEngineProvider";
import { InteractiveBrandLockup } from "@/components/home/InteractiveBrandLockup";
import {
  PortraitFramesBehind,
  PortraitFramesLowerAccent,
} from "@/components/home/PortraitMotionFrames";

type ServiceId =
  | "software"
  | "design"
  | "media-buying"
  | "marketing"
  | "coaching"
  | "ai";

interface UpgradedHeroService {
  id: ServiceId;
  iconSrc: string;
  shortLabel: { ar: string; en: string };
  tag: { ar: string; en: string };
  title: { ar: string; en: string };
  valueProp: { ar: string; en: string };
  metricBadge: { ar: string; en: string };
  bullets: { ar: string[]; en: string[] };
  ctaLabel: { ar: string; en: string };
  ctaHref: string;
  detailsHref: string;
  // Orbital position around portrait (desktop percentages inside portrait stage)
  orbitDesktop: { left: string; top: string; delay: string };
  orbitMobile: { side: "left" | "right"; row: number };
}

const UPGRADED_SERVICES: UpgradedHeroService[] = [
  {
    id: "software",
    iconSrc: withBasePath("/brand/hero-icons/software.png"),
    shortLabel: { ar: "برمجة المواقع", en: "Web & Systems" },
    tag: { ar: "Full-Stack • Next.js & Cloud", en: "Full-Stack • Next.js & Cloud" },
    title: {
      ar: "برمجة المواقع والأنظمة والتطبيقات",
      en: "Web, SaaS & Software Engineering",
    },
    valueProp: {
      ar: "بناء مواقع فاخرة، منصات SaaS، ولوحات تحكم سريعة وآمنة قابلة للتوسع.",
      en: "High-speed executive websites, SaaS platforms, and secure cloud control centers.",
    },
    metricBadge: { ar: "أداء 99/100 • كود نظيف", en: "99/100 Speed • Clean Scale" },
    bullets: {
      ar: [
        "مواقع شركات وبورتفوليو تنفيذية سريعة جدًا",
        "منصات SaaS، بوابات عملاء، ولوحات إدارة مخصصة",
        "ربط قواعد البيانات، الدفع الإلكتروني، والسحابة",
      ],
      en: [
        "Ultra-fast corporate websites & executive portals",
        "Custom SaaS platforms, CRM & admin dashboards",
        "Cloud architecture, APIs & payment integrations",
      ],
    },
    ctaLabel: { ar: "اطلب برمجة موقعك", en: "Build Your Platform" },
    ctaHref: "/contact?type=service&subject=برمجة+وتطوير+موقع+أو+منصة",
    detailsHref: "/expertise/software-development",
    orbitDesktop: { left: "-8%", top: "14%", delay: "0s" },
    orbitMobile: { side: "left", row: 0 },
  },
  {
    id: "design",
    iconSrc: withBasePath("/brand/hero-icons/design.png"),
    shortLabel: { ar: "تصميم UI/UX", en: "UI/UX Design" },
    tag: { ar: "UI/UX • هويات بصرية", en: "UI/UX • Brand Systems" },
    title: {
      ar: "تصميم المواقع وتجربة المستخدم والهوية",
      en: "Web Design, UI/UX & Brand Identity",
    },
    valueProp: {
      ar: "واجهات رقمية فاخرة وهويات بصرية ترفع قيمة مشروعك وتضاعف معدل التحويل.",
      en: "Luxury interfaces and visual identities engineered to elevate perceived value and conversions.",
    },
    metricBadge: { ar: "تحويل أعلى +64% UX", en: "+64% Conversion UX" },
    bullets: {
      ar: [
        "تصميم واجهات وتجربة مستخدم UI/UX على Figma",
        "ابتكار هويات بصرية وشعارات 3D تنفيذية لا تُنسى",
        "تحسين صفحات الهبوط لرفع نسبة طلبات العملاء",
      ],
      en: [
        "Complete Figma UI/UX systems & interactive prototypes",
        "Bespoke executive logos & 3D brand identities",
        "Conversion-focused landing pages & CRO",
      ],
    },
    ctaLabel: { ar: "اطلب تصميم واجهتك", en: "Design Your Product" },
    ctaHref: "/contact?type=service&subject=تصميم+موقع+و+UI/UX",
    detailsHref: "/expertise/ui-ux-design",
    orbitDesktop: { left: "82%", top: "12%", delay: "0.7s" },
    orbitMobile: { side: "right", row: 0 },
  },
  {
    id: "media-buying",
    iconSrc: withBasePath("/brand/hero-icons/media-buying.png"),
    shortLabel: { ar: "الميديا باينج", en: "Media Buying" },
    tag: { ar: "Meta • Google • TikTok Ads", en: "Meta • Google • TikTok Ads" },
    title: {
      ar: "الميديا باينج وإدارة الإعلانات المموّلة",
      en: "Performance Media Buying & ROAS",
    },
    valueProp: {
      ar: "حملات إعلانية مبنية على البيانات لخفض تكلفة العميل ومضاعفة العائد الصافي.",
      en: "Data-driven paid acquisition lowering CAC and scaling measurable ROAS.",
    },
    metricBadge: { ar: "عائد مستهدف ROAS 4.8x", en: "Target ROAS 4.8x" },
    bullets: {
      ar: [
        "إدارة ميزانيات Meta و Google و TikTok و Snapchat",
        "بناء مسارات بيع Funnels وربط Pixel و CAPI",
        "اختبارات A/B مستمرة وتقارير شفافة بالعائد الفعلي",
      ],
      en: [
        "Full-funnel Meta, Google, TikTok & Snap budgets",
        "Server-side Pixel/CAPI tracking & conversion funnels",
        "Continuous creative testing & weekly ROI reporting",
      ],
    },
    ctaLabel: { ar: "أطلق حملتك الآن", en: "Scale Your Ads" },
    ctaHref: "/contact?type=service&subject=إدارة+حملات+ميديا+باينج",
    detailsHref: "/expertise/media-buying",
    orbitDesktop: { left: "-12%", top: "45%", delay: "1.4s" },
    orbitMobile: { side: "left", row: 1 },
  },
  {
    id: "marketing",
    iconSrc: withBasePath("/brand/hero-icons/marketing.png"),
    shortLabel: { ar: "التسويق الإلكتروني", en: "Digital Growth" },
    tag: { ar: "خبرة +15 عامًا • عقارات وشركات", en: "15+ Years • Real Estate & B2B" },
    title: {
      ar: "التسويق الإلكتروني ونمو الأعمال",
      en: "Digital Marketing & Business Growth",
    },
    valueProp: {
      ar: "قيادة المنظومة التسويقية بالكامل وتحويل الانتشار الرقمي إلى عقود ومبيعات.",
      en: "End-to-end marketing leadership turning market positioning into recurring revenue.",
    },
    metricBadge: { ar: "نمو مبيعات +184%", en: "+184% Scale Track" },
    bullets: {
      ar: [
        "استراتيجيات التسويق العقاري والتجاري وخطط الإطلاق",
        "إعادة تموضع العلامات التجارية وبناء القنوات الرقمية",
        "قيادة وتنظيم فرق التسويق وربطها بأهداف المبيعات",
      ],
      en: [
        "Real estate, corporate & launch marketing blueprints",
        "Brand positioning & omnichannel demand generation",
        "Marketing team leadership aligned with sales KPIs",
      ],
    },
    ctaLabel: { ar: "احجز استشارة نمو", en: "Book Growth Strategy" },
    ctaHref: "/contact?type=consultation&subject=استشارة+تسويق+إلكتروني+ونمو",
    detailsHref: "/expertise/digital-marketing",
    orbitDesktop: { left: "86%", top: "44%", delay: "2.1s" },
    orbitMobile: { side: "right", row: 1 },
  },
  {
    id: "coaching",
    iconSrc: withBasePath("/brand/hero-icons/coaching.png"),
    shortLabel: { ar: "لايف كوتشينج", en: "Life Coaching" },
    tag: { ar: "Certified Life Coach & TOT", en: "Certified Life Coach & TOT" },
    title: {
      ar: "اللايف كوتشينج والتدريب القيادي المعتمد",
      en: "Executive Life Coaching & TOT Training",
    },
    valueProp: {
      ar: "وضوح القرار لروّاد الأعمال والمديرين، وتأهيل فرق العمل للأداء التنفيذي العالي.",
      en: "Clarity & executive mindset coaching for founders, plus certified TOT team workshops.",
    },
    metricBadge: { ar: "مدرب ولايف كوتش معتمد", en: "Certified Coach & TOT" },
    bullets: {
      ar: [
        "جلسات لايف كوتشينج فردية 1-on-1 للقادة وأصحاب الأعمال",
        "تجاوز التشتت وبناء خطط حياة وأهداف مهنية واضحة",
        "برامج تدريبية معتمدة لرفع كفاءة فرق المبيعات والتسويق",
      ],
      en: [
        "Private 1-on-1 clarity & performance coaching for founders",
        "Decision frameworks, focus habits & leadership presence",
        "Certified corporate workshops for sales & marketing teams",
      ],
    },
    ctaLabel: { ar: "احجز جلسة كوتشينج", en: "Book Coaching Session" },
    ctaHref: "/contact?type=training&subject=حجز+جلسة+لايف+كوتشينج+أو+تدريب",
    detailsHref: "/training",
    orbitDesktop: { left: "-6%", top: "74%", delay: "2.8s" },
    orbitMobile: { side: "left", row: 2 },
  },
  {
    id: "ai",
    iconSrc: withBasePath("/brand/hero-icons/ai.png"),
    shortLabel: { ar: "الذكاء الاصطناعي", en: "AI & Automation" },
    tag: { ar: "AI Agents • أتمتة الشركات", en: "AI Agents • Smart Workflows" },
    title: {
      ar: "حلول الذكاء الاصطناعي وأتمتة الأعمال",
      en: "AI Systems & Business Automation",
    },
    valueProp: {
      ar: "توظيف وكلاء الذكاء الاصطناعي لخفض التكاليف التشغيلية وتسريع المبيعات 24/7.",
      en: "Deploying AI agents and smart workflows that cut operational cost and accelerate output 24/7.",
    },
    metricBadge: { ar: "تشغيل ذكي 24/7", en: "24/7 Smart Ops" },
    bullets: {
      ar: [
        "مساعدو AI لخدمة العملاء وتأهيل الليدز على الموقع وواتساب",
        "أتمتة التقارير، الـ CRM، والمتابعة التلقائية للعملاء",
        "دمج أدوات الذكاء الاصطناعي داخل منظومة شركتك",
      ],
      en: [
        "AI customer support & lead-qualification assistants",
        "Automated CRM pipelines, reporting & instant follow-ups",
        "Custom AI integrations tailored to your company workflow",
      ],
    },
    ctaLabel: { ar: "أتمتة مشروعك الآن", en: "Automate Your Business" },
    ctaHref: "/contact?type=service&subject=حلول+الذكاء+الاصطناعي+والأتمتة",
    detailsHref: "/expertise/software-development",
    orbitDesktop: { left: "82%", top: "73%", delay: "3.5s" },
    orbitMobile: { side: "right", row: 2 },
  },
];

function ServiceMiniVisual({ id, locale }: { id: ServiceId; locale: "ar" | "en" }) {
  switch (id) {
    case "software":
      return (
        <div dir="ltr" className="rounded-xl bg-[#071F49] p-3 text-[11px] font-mono text-white/90">
          <div className="mb-2 flex items-center justify-between text-[10px] text-[#8FAEE4]">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              app.ahmedelgarhy.com
            </span>
            <span className="rounded bg-[#1250C2]/40 px-1.5 py-0.5 text-[#DCE8FF]">99/100</span>
          </div>
          <div className="space-y-1 text-[10px] text-[#B4CCF5]">
            <div><span className="text-[#60A5FA]">export</span> const Architecture = &quot;Full-Stack&quot;;</div>
            <div><span className="text-emerald-300">✓</span> Next.js + Cloud + CRM Ready</div>
          </div>
        </div>
      );
    case "design":
      return (
        <div className="grid grid-cols-3 gap-2 rounded-xl border border-[#DCE2EA] bg-[#F4F7FD] p-2.5">
          <div className="col-span-2 space-y-1.5 rounded-lg bg-white p-2 shadow-2xs">
            <div className="h-2 w-16 rounded-full bg-[#071F49]" />
            <div className="h-1.5 w-24 rounded-full bg-[#1250C2]/40" />
            <div className="mt-2 flex gap-1">
              <span className="h-4 w-10 rounded bg-[#071F49]" />
              <span className="h-4 w-10 rounded bg-[#1250C2]" />
            </div>
          </div>
          <div className="flex flex-col items-center justify-center rounded-lg bg-[#071F49] p-2 text-center text-white">
            <span className="text-xs font-extrabold">+64%</span>
            <span className="text-[9px] text-[#B4CCF5]">UX Lift</span>
          </div>
        </div>
      );
    case "media-buying":
      return (
        <div className="rounded-xl border border-[#DCE2EA] bg-[#F4F7FD] p-2.5">
          <div className="mb-1.5 flex items-center justify-between text-[10px] font-bold text-[#071F49]">
            <span>{locale === "ar" ? "عائد الحملات (ROAS)" : "Campaign ROAS"}</span>
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-emerald-700">4.8x ↑</span>
          </div>
          <div className="flex h-12 items-end gap-1.5 px-1">
            {[38, 52, 66, 82, 100].map((pct, i) => (
              <div
                key={pct}
                style={{ height: `${pct}%` }}
                className={`flex-1 rounded-t-md ${i >= 3 ? "bg-[#1250C2]" : "bg-[#071F49]/75"}`}
              />
            ))}
          </div>
        </div>
      );
    case "marketing":
      return (
        <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-[#DCE2EA] bg-[#F4F7FD] p-2.5 text-center">
          {[
            { n: "01", t: locale === "ar" ? "التموضع" : "Position" },
            { n: "02", t: locale === "ar" ? "الطلب" : "Demand" },
            { n: "03", t: locale === "ar" ? "التوسّع" : "Scale" },
          ].map((step) => (
            <div key={step.n} className="rounded-lg bg-white p-2 shadow-2xs">
              <div className="text-[10px] font-extrabold text-[#1250C2]">{step.n}</div>
              <div className="text-[11px] font-bold text-[#071F49]">{step.t}</div>
            </div>
          ))}
        </div>
      );
    case "coaching":
      return (
        <div className="grid grid-cols-3 gap-1.5 rounded-xl bg-gradient-to-br from-[#071F49] to-[#0E367D] p-2.5 text-center text-white">
          {[
            locale === "ar" ? "الوضوح" : "Clarity",
            locale === "ar" ? "القيادة" : "Leadership",
            locale === "ar" ? "الأداء" : "Execution",
          ].map((pillar) => (
            <div key={pillar} className="rounded-lg border border-white/15 bg-white/10 px-2 py-2 text-[11px] font-bold">
              {pillar}
            </div>
          ))}
        </div>
      );
    case "ai":
      return (
        <div dir="ltr" className="flex items-center justify-between gap-1 rounded-xl border border-[#1250C2]/25 bg-[#F4F7FD] p-2.5 text-[10px] font-bold text-[#071F49]">
          <span className="rounded-lg bg-white px-2 py-1.5 shadow-2xs">Lead</span>
          <span className="text-[#1250C2]">→</span>
          <span className="rounded-lg bg-[#1250C2] px-2 py-1.5 text-white">AI Agent</span>
          <span className="text-[#1250C2]">→</span>
          <span className="rounded-lg bg-[#071F49] px-2 py-1.5 text-white">CRM Deal</span>
        </div>
      );
  }
}

export default function HeroPreviewPage() {
  const { locale, dir, dict } = useLocale();
  const { downloadCvNow, openCvPreview, isGeneratingCv } = useCvEngine();
  const [activeId, setActiveId] = useState<ServiceId>("media-buying");
  const [hoverLocked, setHoverLocked] = useState(false);

  const activeService =
    UPGRADED_SERVICES.find((s) => s.id === activeId) ?? UPGRADED_SERVICES[0];
  const DirectionalArrow = locale === "ar" ? ArrowLeft : ArrowRight;

  return (
    <div className="pb-20">
      {/* Top Preview Banner */}
      <div className="border-b border-[#1250C2]/20 bg-[#071F49] px-4 py-2.5 text-center text-xs font-semibold text-white">
        {locale === "ar"
          ? "معاينة تفاعلية لتطوير الـ 6 أيقونات الـ 3D والواجهة — مرّر الماوس أو اضغط على أي أيقونة لمشاهدة البطاقة الخاصة بها"
          : "Interactive Preview of the Upgraded 6 Sculpted 3D Icons — Hover or click any icon to inspect its investor preview card"}
      </div>

      {/* UPGRADED HERO PREVIEW */}
      <section
        data-hero-theme="pearl-white-luxury"
        style={{
          backgroundColor: "#F8FAFF",
          backgroundImage:
            "radial-gradient(ellipse 68% 62% at 16% 18%, rgba(255,255,255,0.98) 0%, transparent 58%), radial-gradient(ellipse 64% 66% at 84% 22%, rgba(226,236,250,0.78) 0%, transparent 62%), radial-gradient(ellipse 72% 58% at 24% 88%, rgba(18,80,194,0.12) 0%, transparent 64%), linear-gradient(135deg, #FFFFFF 0%, #F5F8FE 44%, #EBF1FB 74%, #F2F6FD 100%)",
        }}
        className="relative overflow-hidden border-b border-[#071F49]/12"
      >
        <div aria-hidden="true" className="hero-fine-grid pointer-events-none absolute inset-0" />

        <div
          dir="ltr"
          className="relative z-20 mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-6 px-4 py-6 sm:px-6 lg:min-h-[720px] lg:grid-cols-12 lg:px-10 lg:py-0"
        >
          {/* RIGHT (Desktop) / TOP (Mobile): Portrait + 6 Sculpted 3D Platinum Icons Orbiting Cleanly */}
          <div className="order-1 relative mx-auto flex h-[340px] w-full max-w-[540px] items-end justify-center sm:h-[400px] lg:order-2 lg:col-span-5 lg:h-[690px] lg:max-w-none lg:pt-8">
            <PortraitFramesBehind reducedMotion={false} />

            <div className="hero-portrait-mask-mobile relative z-20 flex h-full w-full items-end justify-center">
              <img
                src={withBasePath("/images/ahmed-portrait-original.png")}
                alt="Ahmed Elgarhy"
                width={682}
                height={1024}
                className="hero-portrait-pearl-shadow pointer-events-none h-[94%] w-auto max-w-none select-none object-contain object-bottom"
              />
            </div>

            <PortraitFramesLowerAccent reducedMotion={false} />

            {/* 6 FLOATING SCULPTED 3D ICONS WITH GLASS LABELS */}
            {UPGRADED_SERVICES.map((svc) => {
              const isSelected = activeId === svc.id;
              const mobileTop =
                svc.orbitMobile.row === 0
                  ? "6%"
                  : svc.orbitMobile.row === 1
                    ? "39%"
                    : "70%";
              const mobileX =
                svc.orbitMobile.side === "left" ? "left-1 sm:left-3" : "right-1 sm:right-3";

              return (
                <motion.button
                  key={svc.id}
                  type="button"
                  onMouseEnter={() => {
                    setActiveId(svc.id);
                    setHoverLocked(true);
                  }}
                  onClick={() => {
                    setActiveId(svc.id);
                    setHoverLocked(true);
                  }}
                  animate={{ y: [0, -7, 0] }}
                  transition={{
                    duration: 4.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: parseFloat(svc.orbitDesktop.delay) * 0.45,
                  }}
                  style={{
                    // Desktop custom positions via CSS variables
                    ["--desk-left" as string]: svc.orbitDesktop.left,
                    ["--desk-top" as string]: svc.orbitDesktop.top,
                    ["--mob-top" as string]: mobileTop,
                  }}
                  className={`group absolute z-30 flex cursor-pointer flex-col items-center gap-1 focus-visible:outline-none ${mobileX} top-[var(--mob-top)] lg:right-auto lg:left-[var(--desk-left)] lg:top-[var(--desk-top)]`}
                >
                  <span
                    className={`relative flex h-16 w-16 items-center justify-center rounded-2xl border transition-all duration-300 sm:h-20 sm:w-20 lg:h-[88px] lg:w-[88px] ${
                      isSelected
                        ? "scale-110 border-[#1250C2] bg-white/95 shadow-[0_18px_40px_-12px_rgba(18,80,194,0.45)] ring-2 ring-[#1250C2]/25"
                        : "border-white/90 bg-white/75 shadow-[0_14px_30px_-14px_rgba(7,31,73,0.28)] backdrop-blur-md hover:scale-105 hover:border-[#1250C2]/50 hover:bg-white/95"
                    }`}
                  >
                    <img
                      src={svc.iconSrc}
                      alt={svc.shortLabel[locale]}
                      className="h-14 w-14 object-contain drop-shadow-[0_6px_12px_rgba(7,31,73,0.2)] transition-transform duration-300 group-hover:scale-105 sm:h-16 sm:w-16 lg:h-[74px] lg:w-[74px]"
                    />
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[10px] font-bold shadow-xs backdrop-blur-md transition sm:text-[11px] ${
                      isSelected
                        ? "border-[#071F49] bg-[#071F49] text-white"
                        : "border-[#071F49]/15 bg-white/92 text-[#071F49] group-hover:border-[#1250C2]/50"
                    }`}
                  >
                    {svc.shortLabel[locale]}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* LEFT (Desktop) / LOWER (Mobile): Brand Lockup + Trust Bar + Dynamic Hover Preview Card */}
          <div
            dir={dir}
            className="order-2 flex w-full flex-col items-center text-center lg:order-1 lg:col-span-7 lg:mx-auto lg:max-w-[660px] lg:py-10"
          >
            <InteractiveBrandLockup reducedMotion={false} />

            {/* Executive 15-Year Trust Pill */}
            <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-[#1250C2]/25 bg-white/90 px-4 py-1 text-xs font-bold text-[#071F49] shadow-2xs">
              <Sparkles className="h-3.5 w-3.5 text-[#1250C2]" />
              <span>
                {locale === "ar"
                  ? "+15 عامًا من القيادة التنفيذية • تسويق • برمجة • كوتشينج"
                  : "15+ Years Executive Leadership • Marketing • Engineering • Coaching"}
              </span>
            </div>

            <p className="mt-2.5 text-xs font-semibold text-[#2C4670] sm:text-sm">
              {locale === "ar"
                ? "برمجة وتصميم المواقع • التسويق الإلكتروني والميديا باينج • لايف كوتشينج والذكاء الاصطناعي"
                : "Web & UI/UX Engineering • Digital Marketing & Media Buying • Life Coaching & AI"}
            </p>

            {/* 6 Interactive Service Selector Tabs */}
            <div className="mt-3.5 flex flex-wrap justify-center gap-1.5">
              {UPGRADED_SERVICES.map((svc) => {
                const isSelected = activeId === svc.id;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onMouseEnter={() => {
                      setActiveId(svc.id);
                      setHoverLocked(true);
                    }}
                    onClick={() => {
                      setActiveId(svc.id);
                      setHoverLocked(true);
                    }}
                    className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold transition ${
                      isSelected
                        ? "border-[#071F49] bg-[#071F49] text-white shadow-sm"
                        : "border-[#071F49]/15 bg-white/88 text-[#071F49] hover:border-[#1250C2]/50 hover:bg-white"
                    }`}
                  >
                    <img src={svc.iconSrc} alt="" className="h-4 w-4 object-contain" />
                    <span>{svc.shortLabel[locale]}</span>
                  </button>
                );
              })}
            </div>

            {/* LIVE HOVER PREVIEW CARD — Shows EXACTLY what pops up for each hovered icon */}
            <div className="mt-4 w-full text-start">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, scale: 0.98 }}
                  transition={{ duration: 0.22 }}
                  className="rounded-2xl border border-[#1250C2]/25 bg-white/95 p-4 shadow-[0_20px_50px_-20px_rgba(7,31,73,0.25)] backdrop-blur-xl sm:p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#DCE2EA] bg-[#F4F7FD] p-1.5">
                        <img
                          src={activeService.iconSrc}
                          alt={activeService.title[locale]}
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[11px] font-bold text-[#1250C2]">
                            {activeService.tag[locale]}
                          </span>
                          <span className="rounded-full bg-[#071F49]/8 px-2 py-0.5 text-[10px] font-bold text-[#071F49]">
                            {activeService.metricBadge[locale]}
                          </span>
                        </div>
                        <h2 className="text-base font-extrabold text-[#071F49] sm:text-lg">
                          {activeService.title[locale]}
                        </h2>
                      </div>
                    </div>

                    {hoverLocked && (
                      <button
                        type="button"
                        onClick={() => setHoverLocked(false)}
                        aria-label="Reset"
                        className="rounded-lg p-1 text-[#6682AA] hover:bg-[#F4F7FD] hover:text-[#071F49]"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-[#17243A]/80 sm:text-sm">
                    {activeService.valueProp[locale]}
                  </p>

                  <div className="mt-3 grid gap-3 sm:grid-cols-12 sm:items-center">
                    <ul className="space-y-1.5 sm:col-span-7">
                      {activeService.bullets[locale].map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-1.5 text-xs font-medium text-[#17243A]"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1250C2]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="sm:col-span-5">
                      <ServiceMiniVisual id={activeService.id} locale={locale} />
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#DCE2EA]/80 pt-3">
                    <Link
                      href={activeService.ctaHref}
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-gradient-to-br from-[#071F49] via-[#1250C2] to-[#0A2A66] px-4 py-1.5 text-xs font-bold text-white shadow-sm transition hover:brightness-110"
                    >
                      <span>{activeService.ctaLabel[locale]}</span>
                      <DirectionalArrow className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href={activeService.detailsHref}
                      className="inline-flex min-h-9 items-center gap-1 rounded-full border border-[#071F49]/20 bg-[#F7F8FA] px-3.5 py-1.5 text-xs font-bold text-[#071F49] transition hover:bg-white"
                    >
                      <span>{locale === "ar" ? "عرض تفاصيل التخصص" : "Explore Details"}</span>
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Primary Hero Conversion Controls */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-gradient-to-br from-[#071F49] via-[#1250C2] to-[#0A2A66] px-5 py-2 text-xs font-bold text-white shadow-md sm:text-sm"
              >
                <span>
                  {locale === "ar" ? "احجز استشارة / اطلب خدمة" : "Book Consultation / Hire Me"}
                </span>
                <DirectionalArrow className="h-4 w-4" />
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#0D3C91]/20 bg-white/92 px-5 py-2 text-xs font-bold text-[#071F49] sm:text-sm"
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

      {/* ALL 6 HOVER CARDS GALLERY SIDE-BY-SIDE SO USER CAN INSPECT ALL 6 AT ONCE */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="mb-6 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#1250C2]">
            {locale === "ar" ? "نظرة شاملة على جميع البطاقات الـ 6" : "All 6 Icon Hover Cards Overview"}
          </p>
          <h2 className="mt-1 text-2xl font-extrabold text-[#071F49]">
            {locale === "ar"
              ? "ماذا يظهر للمستثمر وصاحب العمل عند الوقوف على كل أيقونة؟"
              : "What Appears When Hovering Over Each of the 6 Icons"}
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {UPGRADED_SERVICES.map((svc) => (
            <div
              key={svc.id}
              onClick={() => setActiveId(svc.id)}
              className={`cursor-pointer rounded-2xl border bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md ${
                activeId === svc.id
                  ? "border-[#1250C2] ring-2 ring-[#1250C2]/15"
                  : "border-[#DCE2EA]"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#DCE2EA] bg-[#F4F7FD] p-2">
                  <img
                    src={svc.iconSrc}
                    alt={svc.title[locale]}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <span className="text-[11px] font-bold text-[#1250C2]">{svc.tag[locale]}</span>
                  <h3 className="text-sm font-extrabold text-[#071F49]">{svc.title[locale]}</h3>
                  <span className="mt-1 inline-block rounded-full bg-[#071F49]/8 px-2 py-0.5 text-[10px] font-bold text-[#071F49]">
                    {svc.metricBadge[locale]}
                  </span>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#17243A]/80">
                {svc.valueProp[locale]}
              </p>
              <div className="mt-3">
                <ServiceMiniVisual id={svc.id} locale={locale} />
              </div>
              <ul className="mt-3 space-y-1">
                {svc.bullets[locale].map((b) => (
                  <li key={b} className="flex items-start gap-1.5 text-[11px] text-[#17243A]/90">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1250C2]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center justify-between border-t border-[#DCE2EA]/70 pt-3">
                <Link
                  href={svc.ctaHref}
                  className="inline-flex items-center gap-1 rounded-full bg-[#071F49] px-3.5 py-1.5 text-[11px] font-bold text-white hover:bg-[#1250C2]"
                >
                  <span>{svc.ctaLabel[locale]}</span>
                  <DirectionalArrow className="h-3 w-3" />
                </Link>
                <Link
                  href={svc.detailsHref}
                  className="text-[11px] font-bold text-[#6682AA] hover:text-[#071F49]"
                >
                  {locale === "ar" ? "التفاصيل" : "Details"}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
