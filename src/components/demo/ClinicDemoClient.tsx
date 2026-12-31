"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  Home,
  MapPin,
  Moon,
  MoveHorizontal,
  Phone,
  Scan,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Star,
  Stethoscope,
  Sun,
  UserCheck,
  Video,
} from "lucide-react";

type ServiceCategory = "all" | "dental" | "ortho" | "cosmetic";
type ConcernId = "whitening" | "veneers" | "aligners" | "implant";
type VisitMode = "clinic" | "video";

const NAV_TABS = [
  { id: "hero", label: "الرئيسية", icon: Home },
  { id: "before-after", label: "قبل وبعد", icon: SlidersHorizontal },
  { id: "ai-simulator", label: "الفحص 3D", icon: Scan },
  { id: "services", label: "الخدمات", icon: Stethoscope },
  { id: "booking", label: "احجز الآن", icon: Calendar },
] as const;

const SERVICES = [
  {
    id: "hollywood",
    category: "dental" as const,
    title: "ابتسامة هوليود الرقمية 3D",
    duration: "جلستان · تصميم رقمي قبل التنفيذ",
    price: "ابتداءً من 18,000 ج.م",
    desc: "عدسات فينير ألمانية فائقة الرقة مع معاينة شكل ابتسامتك ثلاثية الأبعاد قبل لمس أي سن.",
  },
  {
    id: "whitening",
    category: "dental" as const,
    title: "تبييض الأسنان بالليزر البارد (Zoom 4)",
    duration: "جلسة واحدة 45 دقيقة · بدون حساسية",
    price: "ابتداءً من 3,500 ج.م",
    desc: "تفتيح فوري من 6 إلى 8 درجات على مقياس Vita بأمان تام على مينا الأسنان واللثة.",
  },
  {
    id: "implant",
    category: "dental" as const,
    title: "زراعة الأسنان الفورية بالمسح 3D",
    duration: "جلسة واحدة · ضمان مدى الحياة",
    price: "ابتداءً من 12,500 ج.م",
    desc: "زراعات سويسرية وألمانية معتمدة باستخدام الدليل الجراحي الرقمي بدون جراحة تقليدية.",
  },
  {
    id: "aligners",
    category: "ortho" as const,
    title: "التقويم الشفاف المتحرك (Clear Aligners)",
    duration: "6 – 12 شهراً · غير مرئي",
    price: "تقسيط مرن بدون فوائد",
    desc: "محاكاة كاملة لحركة الأسنان أسبوعاً بأسبوع قبل بدء العلاج بدون أسلاك معدنية.",
  },
  {
    id: "skin",
    category: "cosmetic" as const,
    title: "العناية الطبية بالبشرة والليزر",
    duration: "45 دقيقة · نتائج فورية",
    price: "ابتداءً من 2,200 ج.م",
    desc: "جلسات هيدرافيشل طبي، ديرمابن، وليزر كربوني تحت إشراف أطباء جلدية استشاريين.",
  },
];

const SHADE_GUIDE = [
  { code: "A3", label: "طبيعي دافئ", hex: "#E6D5B8", note: "لون المينا الطبيعي قبل التبييض" },
  { code: "A1", label: "أبيض طبيعي", hex: "#F2ECE1", note: "تفتيح ناعم وطبيعي جداً" },
  { code: "B1", label: "أبيض مشرق", hex: "#F7F5EE", note: "الأكثر طلباً في التبييض بالليزر" },
  { code: "BL2", label: "هوليود ناعم", hex: "#FBFBF9", note: "إشراقة سينمائية متوازنة" },
  { code: "BL1", label: "لؤلؤي فائق", hex: "#FFFFFF", note: "أقصى درجة بياض لعدسات الفينير" },
];

const CONCERNS: Record<
  ConcernId,
  {
    label: string;
    service: string;
    tech: string;
    sessions: string;
    budget: string;
    score: number;
    summary: string;
  }
> = {
  whitening: {
    label: "اصفرار وتصبغات الأسنان",
    service: "تبييض الأسنان بالليزر البارد (Zoom 4)",
    tech: "ليزر Zoom 4 البارد + جل حماية المينا",
    sessions: "جلسة واحدة (45 دقيقة)",
    budget: "3,500 – 4,800 ج.م",
    score: 94,
    summary: "إزالة التصبغات العميقة وتفتيح فوري حتى 8 درجات بدون حساسية.",
  },
  veneers: {
    label: "فراغات أو عدم تناسق الابتسامة",
    service: "ابتسامة هوليود الرقمية 3D",
    tech: "ماسح فموي iTero 3D + عدسات E-Max ألمانية",
    sessions: "جلستان خلال 5 أيام",
    budget: "ابتداءً من 18,000 ج.م",
    score: 98,
    summary: "تجربة الابتسامة رقمياً على وجهك أولاً ثم تثبيت عدسات فائقة الرقة.",
  },
  aligners: {
    label: "تزاحم الأسنان بدون سلك معدني",
    service: "التقويم الشفاف المتحرك (Clear Aligners)",
    tech: "تخطيط حركة الأسنان بالذكاء الاصطناعي 3D",
    sessions: "متابعة شهرية مرنة (6–12 شهراً)",
    budget: "تقسيط شهري بدون فوائد",
    score: 92,
    summary: "قوالب شفافة مريحة وغير مرئية قابلة للخلع أثناء الأكل والتفريش.",
  },
  implant: {
    label: "تعويض سن أو ضرس مفقود",
    service: "زراعة الأسنان الفورية بالمسح 3D",
    tech: "أشعة CBCT + دليل جراحي رقمي بدون شق",
    sessions: "جلسة واحدة (30 دقيقة)",
    budget: "ابتداءً من 12,500 ج.م",
    score: 96,
    summary: "زراعة سويسرية دقيقة بدون ألم مع تاج زيركون مطابق للون أسنانك.",
  },
};

const DOCTORS = [
  {
    name: "د. كريم المنصوري",
    role: "استشاري تجميل وزراعة الأسنان الرقمية",
    exp: "14 عاماً خبرة · زمالة ألمانيا",
    rating: "4.9",
  },
  {
    name: "د. سلمى الشريف",
    role: "أخصائية التقويم الشفاف وتقويم الفكين",
    exp: "10 أعوام خبرة · ماجستير تقويم",
    rating: "4.9",
  },
  {
    name: "د. ياسمين طارق",
    role: "استشارية الجلدية والليزر الطبي",
    exp: "12 عاماً خبرة · البورد العربي",
    rating: "4.8",
  },
];

const REVIEWS = [
  {
    name: "م. طارق عبد الرحمن",
    service: "زراعة أسنان رقمية 3D",
    text: "أول مرة أدخل عيادة أسنان أحس إني في مركز طبي أوروبي — المسح الرقمي بدون مقاسات مزعجة والحجز أونلاين دقيق بالثانية.",
  },
  {
    name: "أ. ندى حسين",
    service: "ابتسامة هوليود 3D",
    text: "اخترنا درجة البياض BL2 مع الدكتور وشفت النتيجة ثلاثية الأبعاد قبل التنفيذ، والنتيجة طبيعية جداً.",
  },
  {
    name: "د. محمود سامي",
    service: "تبييض بالليزر البارد",
    text: "الفرق بين قبل وبعد كان واضح جداً من أول جلسة بدون أي حساسية في الأسنان، والتعقيم ممتاز.",
  },
];

const DAYS = [
  { id: "2026-01-03", day: "السبت", num: "03" },
  { id: "2026-01-04", day: "الأحد", num: "04" },
  { id: "2026-01-05", day: "الإثنين", num: "05" },
  { id: "2026-01-06", day: "الثلاثاء", num: "06" },
  { id: "2026-01-07", day: "الأربعاء", num: "07" },
  { id: "2026-01-08", day: "الخميس", num: "08" },
];

const TIME_SLOTS = ["12:00 ظهراً", "02:30 ظهراً", "05:00 مساءً", "07:00 مساءً", "08:30 مساءً"];

/**
 * 60fps GPU-Accelerated Liquid Curved-Notch Frosted-Glass Dock.
 * Exact concave U-cradle with visible transparent air-gap around the active circular orb,
 * sliding via pure GPU translate3d (zero layout thrash, zero unmasked blur layer).
 */
function LiquidGlassBottomNav({
  activeIdx,
  dark,
  onSelect,
}: {
  activeIdx: number;
  dark: boolean;
  onSelect: (idx: number, sectionId: string) => void;
}) {
  const count = NAV_TABS.length;
  // In RTL, idx 0 is rightmost (90%), idx 4 is leftmost (10%)
  const slotCenterPct = ((count - 1 - activeIdx + 0.5) / count) * 100;
  const glassFill = dark ? "rgba(24, 24, 27, 0.80)" : "rgba(255, 255, 255, 0.82)";
  const glassStroke = dark ? "rgba(255, 255, 255, 0.16)" : "rgba(0, 0, 0, 0.08)";

  return (
    <nav
      aria-label="التنقل السريع في العيادة"
      className="pointer-events-none fixed inset-x-0 bottom-4 z-50 mx-auto w-full max-w-[420px] px-3"
    >
      <div className="pointer-events-auto relative h-[68px] w-full">
        {/* Floating Circular Orb nestled inside the visible concave cradle with crisp air-gap */}
        <div
          key={activeIdx}
          className="pointer-events-none absolute -top-[18px] z-20 flex h-[50px] w-[50px] items-center justify-center rounded-full border shadow-[0_10px_24px_rgba(0,0,0,0.22)]"
          style={{
            left: `${slotCenterPct}%`,
            marginLeft: "-25px",
            backgroundColor: dark ? "#FFFFFF" : "#1D1D1F",
            color: dark ? "#1D1D1F" : "#FFFFFF",
            borderColor: dark ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.9)",
            transition: "left 260ms cubic-bezier(0.22, 1, 0.36, 1)",
            animation: "liquidOrbPop 260ms cubic-bezier(0.34, 1.56, 0.64, 1)",
          }}
        >
          {(() => {
            const ActiveIcon = NAV_TABS[activeIdx].icon;
            return <ActiveIcon className="h-[20px] w-[20px] stroke-[2.2]" />;
          })()}
        </div>

        {/* True Carved Concave Frosted-Glass Bar (3-part GPU-sliding track so the cutout is 100% transparent!) */}
        <div
          className="relative h-full w-full overflow-hidden rounded-[26px]"
          style={{
            filter: dark
              ? "drop-shadow(0 12px 28px rgba(0,0,0,0.45))"
              : "drop-shadow(0 12px 28px rgba(0,0,0,0.12))",
          }}
        >
          {/* GPU Sliding 3-Part Carved Glass Surface: [Left Wing 100%] [104px Concave Cradle] [Right Wing 100%] */}
          <div
            className="pointer-events-none absolute inset-y-0 flex items-stretch will-change-transform"
            style={{
              left: `${slotCenterPct}%`,
              width: "calc(200% + 104px)",
              transform: "translate3d(-50%, 0, 0)",
              transition: "left 280ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            {/* Left Frosted Glass Wing */}
            <div
              className="flex-1 border-y"
              style={{
                background: glassFill,
                borderColor: glassStroke,
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
              }}
            />

            {/* Center Carved Concave Liquid Cradle (104px wide x 68px tall — exact deep U-cutout!) */}
            <svg
              width="104"
              height="68"
              viewBox="0 0 104 68"
              fill="none"
              className="h-full w-[104px] shrink-0"
              preserveAspectRatio="none"
            >
              <path
                d="M0 0 H10 C22 0 25 38 52 38 C79 38 82 0 94 0 H104 V68 H0 Z"
                fill={glassFill}
              />
              <path
                d="M0 0.5 H10 C22 0.5 25 38.5 52 38.5 C79 38.5 82 0.5 94 0.5 H104"
                stroke={glassStroke}
                strokeWidth="1"
              />
              <path d="M0 67.5 H104" stroke={glassStroke} strokeWidth="1" />
            </svg>

            {/* Right Frosted Glass Wing */}
            <div
              className="flex-1 border-y"
              style={{
                background: glassFill,
                borderColor: glassStroke,
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
              }}
            />
          </div>

          {/* 5 Interactive Tab Buttons */}
          <div className="relative z-10 grid h-full grid-cols-5 items-center">
            {NAV_TABS.map((tab, idx) => {
              const Icon = tab.icon;
              const isActive = idx === activeIdx;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onSelect(idx, tab.id)}
                  className="flex h-full cursor-pointer flex-col items-center justify-center gap-0.5 active:scale-95"
                >
                  <Icon
                    className={`h-[19px] w-[19px] transition-all duration-200 ${
                      isActive
                        ? "translate-y-3 scale-0 opacity-0"
                        : dark
                          ? "text-neutral-400 hover:text-white"
                          : "text-[#6E6E73] hover:text-[#1D1D1F]"
                    }`}
                  />
                  <span
                    className={`text-[10px] font-bold transition-all duration-200 ${
                      isActive
                        ? dark
                          ? "translate-y-2.5 text-white"
                          : "translate-y-2.5 text-[#1D1D1F]"
                        : dark
                          ? "text-neutral-500"
                          : "text-[#86868B]"
                    }`}
                  >
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes liquidOrbPop {
          0% {
            transform: scale(0.72) translateY(8px);
          }
          65% {
            transform: scale(1.06) translateY(-2px);
          }
          100% {
            transform: scale(1) translateY(0);
          }
        }
      `}</style>
    </nav>
  );
}

export function ClinicDemoClient() {
  const [dark, setDark] = useState(false);
  const [activeNav, setActiveNav] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState<ServiceCategory>("all");
  const [sliderPos, setSliderPos] = useState(50);
  const [concern, setConcern] = useState<ConcernId>("whitening");
  const [targetShade, setTargetShade] = useState("B1");
  const [visitMode, setVisitMode] = useState<VisitMode>("clinic");
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [selectedService, setSelectedService] = useState(SERVICES[0].title);
  const [selectedDate, setSelectedDate] = useState(DAYS[2].id);
  const [selectedTime, setSelectedTime] = useState(TIME_SLOTS[2]);
  const [booked, setBooked] = useState(false);

  const sliderRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);
  const scrollLockUntilRef = useRef(0);

  // Isolate standalone /demo/clinic from main site's global html.dark navy CSS overrides
  useEffect(() => {
    const root = document.documentElement;
    const hadDark = root.classList.contains("dark");
    const stripDark = () => {
      if (root.classList.contains("dark")) root.classList.remove("dark");
    };
    stripDark();
    const observer = new MutationObserver(stripDark);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => {
      observer.disconnect();
      if (hadDark) root.classList.add("dark");
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (Date.now() < scrollLockUntilRef.current) return;
      const y = window.scrollY + 260;
      let current = 0;
      NAV_TABS.forEach((tab, idx) => {
        const el = document.getElementById(tab.id);
        if (el && el.offsetTop <= y) current = idx;
      });
      setActiveNav(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavSelect = (idx: number, sectionId: string) => {
    scrollLockUntilRef.current = Date.now() + 750;
    setActiveNav(idx);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const updateSliderFromClientX = (clientX: number) => {
    const el = sliderRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.round(Math.max(4, Math.min(96, pct))));
  };

  const filtered = SERVICES.filter((s) => {
    const matchCat = category === "all" || s.category === category;
    const q = searchQuery.trim().toLowerCase();
    const matchQ = !q || s.title.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  const activePlan = CONCERNS[concern];
  const activeShadeObj = SHADE_GUIDE.find((s) => s.code === targetShade) || SHADE_GUIDE[2];

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !patientPhone.trim()) return;
    setBooked(true);
  };

  const whatsappSummary = `https://wa.me/mrelgarhy?text=${encodeURIComponent(
    `مرحباً عيادة نخبة للأسنان الرقمية، أرغب بتأكيد حجز موعد (${
      visitMode === "clinic" ? "زيارة بالعيادة" : "استشارة فيديو أونلاين"
    }):\nالاسم: ${patientName || "مريض جديد"}\nالخدمة: ${selectedService}\nدرجة البياض المفضلة: ${targetShade}\nالتاريخ: ${selectedDate} الساعة ${selectedTime}`
  )}`;

  // Pure Apple Surface Tokens — `!` important overrides make /demo/clinic 100% immune to global site .dark rules!
  const pageBg = dark ? "!bg-[#000000] !text-[#F5F5F7]" : "!bg-[#FFFFFF] !text-[#1D1D1F]";
  const sectionSurface = dark
    ? "!bg-[#111113] !border-white/10 !text-[#F5F5F7]"
    : "!bg-[#F5F5F7] !border-black/[0.07] !text-[#1D1D1F]";
  const tileSurface = dark
    ? "!bg-[#1C1C1E] !border-white/12 !text-[#F5F5F7]"
    : "!bg-[#FFFFFF] !border-black/[0.08] !text-[#1D1D1F]";
  const muted = dark ? "!text-[#A1A1A6]" : "!text-[#6E6E73]";
  const primaryBtn = dark
    ? "!bg-[#FFFFFF] !text-[#1D1D1F] hover:!bg-[#E8E8ED]"
    : "!bg-[#1D1D1F] !text-[#FFFFFF] hover:!bg-[#000000]";

  return (
    <div dir="rtl" className={`min-h-screen overflow-x-hidden pb-32 transition-colors duration-300 ${pageBg}`}>
      {/* ═══ APPLE-STYLE FROSTED CRYSTAL HEADER ═══ */}
      <header className="sticky top-3 z-40 mx-auto max-w-6xl px-3 sm:px-6">
        <div
          className={`flex items-center justify-between rounded-full border px-4 py-2.5 backdrop-blur-2xl ${
            dark
              ? "border-white/12 bg-[#1D1D1F]/80 shadow-[0_8px_28px_rgba(0,0,0,0.45)]"
              : "border-black/[0.08] bg-white/80 shadow-[0_8px_28px_rgba(0,0,0,0.06)]"
          }`}
        >
          <div className="flex items-center gap-2.5">
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-full ${
                dark ? "bg-white text-[#1D1D1F]" : "bg-[#1D1D1F] text-white"
              }`}
            >
              <Stethoscope className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs font-black tracking-tight sm:text-sm">عيادة نُخبة للأسنان</p>
              <p className={`text-[10px] font-medium ${muted}`}>Nukhba Dental · 3D Precision</p>
            </div>
          </div>

          <nav className="hidden items-center gap-7 text-xs font-semibold md:flex">
            {NAV_TABS.slice(0, 4).map((t, idx) => (
              <button
                key={t.id}
                type="button"
                onClick={() => handleNavSelect(idx, t.id)}
                className={`cursor-pointer transition ${
                  activeNav === idx
                    ? dark
                      ? "font-bold text-white"
                      : "font-bold text-[#1D1D1F]"
                    : `${muted} hover:text-current`
                }`}
              >
                {t.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/courses/free-ai-coding-websites"
              className={`hidden items-center gap-1 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition sm:inline-flex ${tileSurface}`}
            >
              <span>العودة للكورس</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              aria-label="تبديل الوضع"
              className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition ${tileSurface}`}
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => handleNavSelect(4, "booking")}
              className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-4 text-xs font-bold transition ${primaryBtn}`}
            >
              <span>احجز موعدك</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* ═══ APPLE-GRADE EDITORIAL HERO (PURE WHITE/BLACK CANVAS + REAL PHOTOGRAPHY) ═══ */}
      <section id="hero" className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wide text-[#007A78] dark:text-[#2DD4BF]">
              <span className="h-2 w-2 rounded-full bg-[#007A78] dark:bg-[#2DD4BF]" />
              <span>طب الأسنان الرقمي 2026 · مسح فموي 3D بدقة 0.02 ملم</span>
            </div>

            <h1 className="text-4xl font-black leading-[1.14] tracking-[-0.02em] sm:text-5xl lg:text-[56px]">
              ابتسامة مصممة بدقة{" "}
              <span className="text-[#007A78] dark:text-[#2DD4BF]">ثلاثية الأبعاد.</span>
              <br />
              شاهدها قبل أن تبدأ.
            </h1>

            <p className={`max-w-xl text-base leading-relaxed sm:text-lg ${muted}`}>
              عيادة رقمية متكاملة تجمع بين المسح الفموي ثلاثي الأبعاد، الليزر البارد بدون ألم،
              ومحاكاة درجة بياض أسنانك الطبيعية في جلسة واحدة.
            </p>

            {/* Minimal Apple Search Field */}
            <div className={`flex items-center gap-2 rounded-2xl border p-1.5 ${sectionSurface}`}>
              <Search className={`mr-2.5 h-4 w-4 shrink-0 ${muted}`} />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث عن خدمة: تبييض، هوليود 3D، زراعة، تقويم شفاف..."
                className="w-full bg-transparent px-1 py-2 text-xs font-medium outline-none sm:text-sm"
              />
              <button
                type="button"
                onClick={() => handleNavSelect(3, "services")}
                className={`shrink-0 cursor-pointer rounded-xl px-4 py-2 text-xs font-bold transition ${primaryBtn}`}
              >
                بحث
              </button>
            </div>

            {/* Clean Apple Action Pills */}
            <div className="grid grid-cols-4 gap-2.5">
              {[
                { icon: Scan, label: "مسح 3D", target: 2, id: "ai-simulator" },
                { icon: SlidersHorizontal, label: "قبل وبعد", target: 1, id: "before-after" },
                { icon: Video, label: "استشارة فيديو", target: 4, id: "booking" },
                { icon: Calendar, label: "حجز فوري", target: 4, id: "booking" },
              ].map(({ icon: Icon, label, target, id }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => {
                    if (label === "استشارة فيديو") setVisitMode("video");
                    handleNavSelect(target, id);
                  }}
                  className={`flex cursor-pointer flex-col items-center gap-2 rounded-2xl border p-3.5 text-center transition hover:-translate-y-0.5 ${sectionSurface}`}
                >
                  <Icon className="h-4 w-4 text-[#007A78] dark:text-[#2DD4BF]" />
                  <span className="text-[11px] font-bold">{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Right: Pure Apple Hardware-Showcase Bento Grid */}
          <div className="grid grid-cols-12 gap-4 lg:col-span-6">
            <div className="relative col-span-12 overflow-hidden rounded-[28px] border border-black/[0.06] shadow-[0_20px_50px_rgba(0,0,0,0.08)] sm:col-span-7 dark:border-white/10">
              <img
                src="/demo/clinic/clinic-hero-3d.jpg"
                alt="عيادة نخبة الرقمية 2026"
                className="h-full min-h-[290px] w-full object-cover"
              />
              <div className="absolute inset-x-3.5 bottom-3.5 rounded-2xl border border-white/20 bg-black/65 px-4 py-3 text-white backdrop-blur-xl">
                <p className="font-mono text-[10px] tracking-wider text-neutral-300">
                  LIVE CLINIC · التجمع الخامس
                </p>
                <p className="mt-0.5 text-xs font-bold">مفتوح الآن · أقرب موعد: 05:00 مساءً</p>
              </div>
            </div>

            <div className="col-span-12 flex flex-col gap-4 sm:col-span-5">
              <div className={`overflow-hidden rounded-[28px] border p-2.5 ${sectionSurface}`}>
                <img
                  src="/demo/clinic/tooth-3d-glass.jpg"
                  alt="السن الزجاجي اللؤلؤي ثلاثي الأبعاد"
                  className="aspect-square w-full rounded-[20px] object-cover"
                />
              </div>

              <div className={`flex items-center justify-between rounded-[24px] border p-4 ${sectionSurface}`}>
                <div>
                  <p className={`text-[11px] font-semibold ${muted}`}>دقة المسح الرقمي</p>
                  <p className="mt-0.5 text-2xl font-black tracking-tight">98.4%</p>
                  <p className={`text-[10px] ${muted}`}>+12,400 ابتسامة ناجحة</p>
                </div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#007A78] text-white">
                  <Scan className="h-5 w-5" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ REAL PHOTOREALISTIC BEFORE & AFTER TEETH SLIDER ═══ */}
      <section id="before-after" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className={`rounded-[32px] border p-6 sm:p-10 ${sectionSurface}`}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold text-[#007A78] dark:text-[#2DD4BF]">
                نتائج حقيقية موثّقة
              </p>
              <h2 className="mt-1.5 text-2xl font-black tracking-tight sm:text-4xl">
                من الاصفرار إلى بياض طبيعي متوازن.
              </h2>
            </div>
            <div className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-bold ${tileSurface}`}>
              <MoveHorizontal className="h-4 w-4 text-[#007A78] dark:text-[#2DD4BF]" />
              <span>اسحب للمقارنة ({sliderPos}%)</span>
            </div>
          </div>

          <div
            ref={sliderRef}
            onPointerDown={(e) => {
              draggingRef.current = true;
              (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
              updateSliderFromClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (draggingRef.current) updateSliderFromClientX(e.clientX);
            }}
            onPointerUp={() => {
              draggingRef.current = false;
            }}
            className="relative mt-7 aspect-[16/9] w-full cursor-ew-resize select-none overflow-hidden rounded-[26px] border border-black/10 shadow-xl touch-none dark:border-white/15"
          >
            <img
              src="/demo/clinic/smile-after.jpg"
              alt="بعد تبييض وعدسات الأسنان 3D"
              draggable={false}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[#1D1D1F] shadow-sm backdrop-blur-md sm:left-4 sm:top-4 sm:px-3.5 sm:py-1.5 sm:text-xs">
              <span className="sm:hidden">بعد (BL2)</span>
              <span className="hidden sm:inline">بعد · ابتسامة هوليود 3D (BL2)</span>
            </span>

            <div
              className="pointer-events-none absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 0 0 ${sliderPos}%)` }}
            >
              <img
                src="/demo/clinic/smile-before.jpg"
                alt="قبل الجلسة — اصفرار وتصبغات"
                draggable={false}
                className="h-full w-full object-cover"
              />
            </div>
            <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-[#1D1D1F]/90 px-3 py-1 text-[11px] font-bold text-white shadow-sm backdrop-blur-md sm:right-4 sm:top-4 sm:px-3.5 sm:py-1.5 sm:text-xs">
              <span className="sm:hidden">قبل (A3)</span>
              <span className="hidden sm:inline">قبل · اصفرار وتصبغات (A3)</span>
            </span>

            <div
              className="pointer-events-none absolute inset-y-0 z-10 w-[2px] -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(0,0,0,0.45)]"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-black/10 bg-white text-[#1D1D1F] shadow-xl">
                <MoveHorizontal className="h-5 w-5" />
              </div>
            </div>
          </div>

          <input
            type="range"
            min={4}
            max={96}
            value={sliderPos}
            onChange={(e) => setSliderPos(Number(e.target.value))}
            aria-label="تحريك مؤشر المقارنة قبل وبعد"
            className="mt-5 w-full cursor-pointer accent-[#1D1D1F] dark:accent-white"
          />
        </div>
      </section>

      {/* ═══ APPLE-STYLE 3D DENTAL ARCH & VITA SHADE SIMULATOR (ZERO GRADIENTS) ═══ */}
      <section id="ai-simulator" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className={`rounded-[32px] border p-6 sm:p-10 ${sectionSurface}`}>
          <div className="max-w-2xl">
            <p className="text-xs font-bold text-[#007A78] dark:text-[#2DD4BF]">
              3D DENTAL ARCH · VITA SHADE GUIDE
            </p>
            <h2 className="mt-1.5 text-2xl font-black tracking-tight sm:text-4xl">
              اختر هدفك ودرجة البياض. واحصل على خطتك الفورية.
            </h2>
          </div>

          <div className="mt-8 grid items-start gap-6 lg:grid-cols-12">
            {/* 3D Dental Arch Stage + Vita Shade Swatches */}
            <div className="space-y-4 lg:col-span-5">
              <div className={`relative overflow-hidden rounded-[26px] border ${tileSurface}`}>
                <img
                  src="/demo/clinic/dental-arch-3d.jpg"
                  alt="نموذج المسح الرقمي ثلاثي الأبعاد للفك"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="flex items-center justify-between border-t border-black/[0.06] px-4 py-3 dark:border-white/10">
                  <div>
                    <p className={`text-[10px] font-semibold ${muted}`}>نسبة توافق الابتسامة</p>
                    <p className="text-sm font-black">{activePlan.score}% توافق رقمي 3D</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold">{targetShade}</span>
                    <span
                      className="h-6 w-6 rounded-full border border-black/15 shadow-inner"
                      style={{ backgroundColor: activeShadeObj.hex }}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-5 gap-2">
                {SHADE_GUIDE.map((shade) => {
                  const active = targetShade === shade.code;
                  return (
                    <button
                      key={shade.code}
                      type="button"
                      onClick={() => setTargetShade(shade.code)}
                      className={`flex cursor-pointer flex-col items-center gap-1.5 rounded-2xl border p-2 transition ${
                        active
                          ? dark
                            ? "border-white bg-[#1C1C1E] ring-1 ring-white"
                            : "border-[#1D1D1F] bg-white ring-1 ring-[#1D1D1F]"
                          : tileSurface
                      }`}
                    >
                      <span
                        className="h-8 w-full rounded-xl border border-black/10"
                        style={{ backgroundColor: shade.hex }}
                      />
                      <span className="font-mono text-[11px] font-bold">{shade.code}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Pure Apple Spec Sheet Widget (NO Gradients, NO Colored Glows!) */}
            <div className="space-y-4 lg:col-span-7">
              <div className="grid grid-cols-2 gap-2.5">
                {(
                  [
                    ["whitening", "تبييض بالليزر", "45 دقيقة · فوري", Sun],
                    ["veneers", "ابتسامة هوليود 3D", "عدسات E-Max ألمانية", Scan],
                    ["aligners", "تقويم شفاف", "غير مرئي · مريح", SlidersHorizontal],
                    ["implant", "زراعة فورية 3D", "بدون ألم · سويسري", ShieldCheck],
                  ] as const
                ).map(([id, shortTitle, microSub, Icon]) => {
                  const active = concern === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setConcern(id)}
                      className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-3.5 text-start transition ${
                        active
                          ? dark
                            ? "!border-white !bg-white !text-[#1D1D1F]"
                            : "!border-[#1D1D1F] !bg-[#1D1D1F] !text-white"
                          : tileSurface
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                          active
                            ? dark
                              ? "bg-black/10 text-[#1D1D1F]"
                              : "bg-white/15 text-white"
                            : dark
                              ? "bg-white/10 text-white"
                              : "bg-[#F5F5F7] text-[#1D1D1F]"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-extrabold sm:text-[13px]">{shortTitle}</p>
                        <p
                          className={`mt-0.5 truncate text-[10px] font-medium ${
                            active
                              ? dark
                                ? "text-[#6E6E73]"
                                : "text-neutral-300"
                              : muted
                          }`}
                        >
                          {microSub}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Clean Apple Monochrome Spec Card */}
              <div className={`rounded-[26px] border p-6 shadow-xs ${tileSurface}`}>
                <div className="flex items-start justify-between gap-4 border-b border-black/[0.07] pb-5 dark:border-white/10">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] font-bold tracking-wider text-[#007A78] dark:text-[#2DD4BF]">
                        TREATMENT SPEC · VITA {targetShade}
                      </span>
                      <span className={`text-[11px] font-medium ${muted}`}>
                        · {activeShadeObj.label}
                      </span>
                    </div>
                    <h3 className="mt-2 text-xl font-black tracking-tight sm:text-2xl">
                      {activePlan.service}
                    </h3>
                    <p className={`mt-1.5 text-xs leading-relaxed sm:text-sm ${muted}`}>
                      {activePlan.summary}
                    </p>
                  </div>

                  {/* Minimal Circular Match Gauge */}
                  <div className="relative flex h-14 w-14 shrink-0 items-center justify-center">
                    <svg className="h-14 w-14 -rotate-90" viewBox="0 0 64 64">
                      <circle
                        cx="32"
                        cy="32"
                        r="26"
                        fill="none"
                        stroke={dark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.08)"}
                        strokeWidth="4.5"
                      />
                      <circle
                        cx="32"
                        cy="32"
                        r="26"
                        fill="none"
                        stroke={dark ? "#2DD4BF" : "#007A78"}
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        strokeDasharray={`${(activePlan.score / 100) * 163.36} 163.36`}
                      />
                    </svg>
                    <span dir="ltr" className="absolute text-xs font-black">
                      {activePlan.score}%
                    </span>
                  </div>
                </div>

                {/* 3 Crisp Neutral Spec Columns */}
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className={`rounded-2xl border p-3.5 ${sectionSurface}`}>
                    <p className={`text-[11px] font-semibold ${muted}`}>التقنية الرقمية</p>
                    <p className="mt-1 text-xs font-bold leading-snug">{activePlan.tech}</p>
                  </div>
                  <div className={`rounded-2xl border p-3.5 ${sectionSurface}`}>
                    <p className={`text-[11px] font-semibold ${muted}`}>مدة التنفيذ</p>
                    <p className="mt-1 text-xs font-bold leading-snug">{activePlan.sessions}</p>
                  </div>
                  <div className={`rounded-2xl border p-3.5 ${sectionSurface}`}>
                    <p className={`text-[11px] font-semibold ${muted}`}>التكلفة التقديرية</p>
                    <p className="mt-1 text-xs font-black text-[#007A78] dark:text-[#2DD4BF]">
                      {activePlan.budget}
                    </p>
                  </div>
                </div>

                {/* Clean Solid Enamel Brightness Bar */}
                <div className="mt-5">
                  <div className="flex items-center justify-between text-[11px] font-semibold">
                    <span className={muted}>مستوى التفتيح المختار</span>
                    <span dir="ltr" className="font-mono font-bold">
                      A3 → {targetShade}
                    </span>
                  </div>
                  <div
                    className={`mt-2 h-1.5 w-full overflow-hidden rounded-full ${
                      dark ? "bg-white/10" : "bg-black/[0.08]"
                    }`}
                  >
                    <div
                      className="h-full rounded-full bg-[#007A78] transition-all duration-500 dark:bg-[#2DD4BF]"
                      style={{
                        width: `${((SHADE_GUIDE.findIndex((s) => s.code === targetShade) + 1) / SHADE_GUIDE.length) * 100}%`,
                      }}
                    />
                  </div>
                </div>

                {/* Solid Deep Medical Pine-Teal CTA + Circular Arrow (inspired by luxury medical app) */}
                <div className="mt-6 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedService(activePlan.service);
                      handleNavSelect(4, "booking");
                    }}
                    className="flex flex-1 cursor-pointer items-center justify-between rounded-full !bg-[#0F4C4C] py-2 pl-2 pr-5 text-xs font-bold !text-white transition hover:!bg-[#0B3A3A]"
                  >
                    <span>احجز بهذه الخطة الآن · {activePlan.budget}</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full !bg-white !text-[#0F4C4C]">
                      <ArrowLeft className="h-4 w-4" />
                    </span>
                  </button>
                  <a
                    href={whatsappSummary}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="تأكيد عبر واتساب"
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition ${sectionSurface}`}
                  >
                    <Phone className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ SERVICES + DOCTORS ═══ */}
      <section id="services" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold text-[#007A78] dark:text-[#2DD4BF]">الخدمات التخصصية</p>
            <h2 className="mt-1.5 text-2xl font-black tracking-tight sm:text-4xl">
              رعاية شاملة بأحدث التقنيات الرقمية.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                ["all", "الكل"],
                ["dental", "تجميل وزراعة"],
                ["ortho", "تقويم شفاف"],
                ["cosmetic", "الجلدية والليزر"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setCategory(key)}
                className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-bold transition ${
                  category === key ? `${primaryBtn} border-transparent` : sectionSurface
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((svc) => (
            <div key={svc.id} className={`flex flex-col justify-between rounded-[26px] border p-6 transition hover:-translate-y-0.5 ${sectionSurface}`}>
              <div>
                <span className={`inline-block rounded-full border px-3 py-1 text-[11px] font-bold ${tileSurface}`}>
                  {svc.price}
                </span>
                <h3 className="mt-3.5 text-base font-black">{svc.title}</h3>
                <p className={`mt-1 text-[11px] font-medium ${muted}`}>{svc.duration}</p>
                <p className={`mt-2.5 text-xs leading-relaxed ${muted}`}>{svc.desc}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedService(svc.title);
                  handleNavSelect(4, "booking");
                }}
                className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-[#007A78] hover:underline dark:text-[#2DD4BF]"
              >
                <span>احجز هذه الخدمة</span>
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Editorial Doctor Showcase */}
        <div className={`mt-12 grid items-center gap-8 rounded-[32px] border p-6 sm:p-10 lg:grid-cols-12 ${sectionSurface}`}>
          <div className="lg:col-span-5">
            <img
              src="/demo/clinic/doctor-studio.jpg"
              alt="د. كريم المنصوري — استشاري طب الأسنان الرقمي"
              className="aspect-[4/3] w-full rounded-[24px] object-cover shadow-md"
            />
          </div>
          <div className="space-y-5 lg:col-span-7">
            <p className="text-xs font-bold text-[#007A78] dark:text-[#2DD4BF]">فريقنا الاستشاري</p>
            <h3 className="text-2xl font-black tracking-tight sm:text-3xl">
              نخبة من استشاريي التجميل والزراعة الرقمية.
            </h3>
            <div className="grid gap-3 sm:grid-cols-3">
              {DOCTORS.map((doc) => (
                <div key={doc.name} className={`rounded-2xl border p-4 ${tileSurface}`}>
                  <div className="flex items-center justify-between">
                    <UserCheck className="h-4 w-4 text-[#007A78] dark:text-[#2DD4BF]" />
                    <span className="inline-flex items-center gap-0.5 text-[11px] font-bold">
                      <Star className="h-3 w-3 fill-current text-[#007A78] dark:text-[#2DD4BF]" />
                      {doc.rating}
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs font-black">{doc.name}</p>
                  <p className="mt-0.5 text-[11px] font-semibold text-[#007A78] dark:text-[#2DD4BF]">
                    {doc.role}
                  </p>
                  <p className={`mt-1 text-[10px] ${muted}`}>{doc.exp}</p>
                </div>
              ))}
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {REVIEWS.map((r) => (
                <div key={r.name} className={`rounded-2xl border p-3.5 ${tileSurface}`}>
                  <p className={`text-[11px] leading-relaxed ${muted}`}>«{r.text}»</p>
                  <p className="mt-2 text-[11px] font-bold">{r.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CLEAN APPLE BOOKING SECTION ═══ */}
      <section id="booking" className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className={`rounded-[32px] border p-6 sm:p-10 ${sectionSurface}`}>
          <div className="text-center">
            <p className="text-xs font-bold text-[#007A78] dark:text-[#2DD4BF]">حجز فوري</p>
            <h2 className="mt-1.5 text-2xl font-black tracking-tight sm:text-4xl">
              اختر اليوم والوقت وأكّد موعدك.
            </h2>
            <p className={`mt-2 text-xs ${muted}`}>
              <Clock className="ml-1 inline h-3.5 w-3.5" />
              السبت – الخميس (10 ص – 10 م) ·{" "}
              <MapPin className="ml-1 inline h-3.5 w-3.5" />
              التجمع الخامس، محور التسعين
            </p>
          </div>

          {booked ? (
            <div className={`mt-8 rounded-3xl border p-7 text-center ${tileSurface}`}>
              <CheckCircle2 className="mx-auto h-11 w-11 text-[#007A78] dark:text-[#2DD4BF]" />
              <h3 className="mt-3 text-lg font-black">تم تسجيل موعدك بنجاح يا {patientName}!</h3>
              <p className={`mt-1 text-xs ${muted}`}>
                {visitMode === "clinic" ? "زيارة بالعيادة" : "استشارة فيديو أونلاين"} · {selectedService} (Vita {targetShade}) · {selectedDate} الساعة {selectedTime}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a
                  href={whatsappSummary}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold transition ${primaryBtn}`}
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>تأكيد فوري عبر واتساب</span>
                </a>
                <button
                  type="button"
                  onClick={() => setBooked(false)}
                  className={`cursor-pointer rounded-full border px-5 py-2.5 text-xs font-bold ${sectionSurface}`}
                >
                  حجز موعد آخر
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleBook} className="mt-8 space-y-5">
              <div className="grid grid-cols-2 gap-2.5">
                {(
                  [
                    ["clinic", "زيارة بالعيادة", MapPin],
                    ["video", "استشارة فيديو أونلاين", Video],
                  ] as const
                ).map(([mode, lbl, Icon]) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setVisitMode(mode)}
                    className={`flex cursor-pointer items-center justify-center gap-2 rounded-2xl border py-3 text-xs font-bold transition ${
                      visitMode === mode ? `${primaryBtn} border-transparent` : tileSurface
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{lbl}</span>
                  </button>
                ))}
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold">اختر اليوم المناسب</label>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                  {DAYS.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setSelectedDate(d.id)}
                      className={`flex cursor-pointer flex-col items-center rounded-2xl border py-2.5 transition ${
                        selectedDate === d.id ? `${primaryBtn} border-transparent` : tileSurface
                      }`}
                    >
                      <span className="text-[10px] font-semibold opacity-75">{d.day}</span>
                      <span className="mt-0.5 text-base font-black">{d.num}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold">اختر الساعة</label>
                <div className="flex flex-wrap gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedTime(slot)}
                      className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-bold transition ${
                        selectedTime === slot ? `${primaryBtn} border-transparent` : tileSurface
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-3">
                <input
                  required
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="الاسم الكامل *"
                  className={`w-full rounded-2xl border px-4 py-3 text-xs font-medium outline-none focus:border-[#007A78] sm:text-sm ${tileSurface}`}
                />
                <input
                  required
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  placeholder="رقم الهاتف / واتساب *"
                  className={`w-full rounded-2xl border px-4 py-3 text-xs font-medium outline-none focus:border-[#007A78] sm:text-sm ${tileSurface}`}
                />
                <div className="relative">
                  <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className={`w-full cursor-pointer appearance-none rounded-2xl border py-3 pl-10 pr-4 text-xs font-medium outline-none focus:border-[#007A78] sm:text-sm ${tileSurface}`}
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className={`pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 ${muted}`}
                  />
                </div>
              </div>

              <button
                type="submit"
                className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-full py-4 text-sm font-bold transition ${primaryBtn}`}
              >
                <Activity className="h-4 w-4" />
                <span>تأكيد حجز الموعد الآن</span>
              </button>
            </form>
          )}
        </div>
      </section>

      <footer className={`py-8 text-center text-xs ${muted}`}>
        <ShieldCheck className="ml-1 inline h-3.5 w-3.5 text-[#007A78] dark:text-[#2DD4BF]" />
        نموذج تطبيقي حيّ لكورس برمجة المواقع بالذكاء الاصطناعي — Ahmed Elgarhy Academy
      </footer>

      {/* ═══ APPLE-GRADE LIQUID CURVED-NOTCH FROSTED-GLASS NAVBAR ═══ */}
      <LiquidGlassBottomNav activeIdx={activeNav} dark={dark} onSelect={handleNavSelect} />
    </div>
  );
}
