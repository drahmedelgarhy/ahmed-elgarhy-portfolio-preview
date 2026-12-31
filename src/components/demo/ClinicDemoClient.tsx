"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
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
 * Liquid Morphing Curved-Notch Frosted-Glass Dock (inspired by smooth concave SVG tab transitions).
 * Smoothly glides the concave liquid cutout & rising circular glass/teal orb to the active tab.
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
  // In RTL, index 0 is rightmost and index (count-1) is leftmost.
  // Compute LTR percentage position for the SVG notch and floating orb:
  const slotCenterPct = ((count - 1 - activeIdx + 0.5) / count) * 100;

  return (
    <nav
      aria-label="التنقل السريع في العيادة"
      className="pointer-events-none fixed inset-x-0 bottom-3.5 z-50 mx-auto w-full max-w-[430px] px-3.5"
    >
      <div className="pointer-events-auto relative h-[72px] w-full">
        {/* Floating Rising Circular Active Orb */}
        <div
          className="pointer-events-none absolute -top-5 z-20 flex h-[54px] w-[54px] -translate-x-1/2 items-center justify-center rounded-full border-2 border-white/80 bg-gradient-to-br from-[#0D9488] to-[#0284C7] text-white shadow-[0_12px_28px_rgba(13,148,136,0.45)]"
          style={{
            left: `${slotCenterPct}%`,
            transition: "left 460ms cubic-bezier(0.34, 1.48, 0.64, 1)",
          }}
        >
          {(() => {
            const ActiveIcon = NAV_TABS[activeIdx].icon;
            return <ActiveIcon className="h-5 w-5" />;
          })()}
        </div>

        {/* Frosted Translucent Glass Bar with Animated Liquid Concave Cutout */}
        <div className="relative h-full w-full overflow-hidden rounded-[28px] shadow-[0_16px_42px_rgba(15,23,42,0.18)]">
          {/* SVG Liquid Cutout Layer */}
          <svg
            viewBox="0 0 1000 100"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
            style={{
              filter: "drop-shadow(0 -1px 0 rgba(255,255,255,0.6))",
            }}
          >
            <defs>
              <mask id="liquid-notch-mask">
                <rect x="0" y="0" width="1000" height="100" fill="white" />
                <g
                  style={{
                    transform: `translateX(${(slotCenterPct / 100) * 1000}px)`,
                    transition: "transform 460ms cubic-bezier(0.34, 1.48, 0.64, 1)",
                  }}
                >
                  {/* Smooth organic concave curve */}
                  <path
                    d="M -115 0 C -72 0, -64 56, 0 56 C 64 56, 72 0, 115 0 Z"
                    fill="black"
                  />
                </g>
              </mask>
            </defs>
            <rect
              x="0"
              y="0"
              width="1000"
              height="100"
              mask="url(#liquid-notch-mask)"
              fill={dark ? "rgba(7, 30, 36, 0.80)" : "rgba(255, 255, 255, 0.78)"}
            />
          </svg>

          {/* True Frosted Glass Blur Backdrop clipped identically */}
          <div
            className="pointer-events-none absolute inset-0 rounded-[28px] border border-white/60 backdrop-blur-2xl"
            style={{
              WebkitBackdropFilter: "blur(22px)",
              background: dark
                ? "linear-gradient(180deg, rgba(13,148,136,0.10), rgba(4,21,24,0.22))"
                : "linear-gradient(180deg, rgba(255,255,255,0.38), rgba(240,253,250,0.22))",
            }}
          />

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
                  className="flex h-full cursor-pointer flex-col items-center justify-center gap-0.5 transition-all"
                >
                  <Icon
                    className={`h-[19px] w-[19px] transition-all duration-300 ${
                      isActive
                        ? "translate-y-2 scale-50 opacity-0"
                        : dark
                          ? "text-teal-100/75 hover:text-white"
                          : "text-slate-600 hover:text-[#0D9488]"
                    }`}
                  />
                  <span
                    className={`text-[10px] font-extrabold transition-all duration-300 ${
                      isActive
                        ? "translate-y-2 text-[#0D9488] dark:text-teal-300"
                        : dark
                          ? "text-teal-100/65"
                          : "text-slate-500"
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

  // Sync liquid bottom navbar with scroll position
  useEffect(() => {
    const onScroll = () => {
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

  const glassCard = dark
    ? "border-white/12 bg-[#072026]/75 text-white backdrop-blur-2xl shadow-[0_16px_44px_rgba(0,0,0,0.35)]"
    : "border-white/85 bg-white/76 text-[#0F172A] backdrop-blur-2xl shadow-[0_14px_40px_rgba(13,148,136,0.08)]";
  const muted = dark ? "text-teal-100/75" : "text-slate-600";

  return (
    <div
      dir="rtl"
      className={`relative min-h-screen overflow-x-hidden pb-32 transition-colors duration-300 ${
        dark ? "bg-[#031317] text-white" : "bg-[#EEF8F9] text-[#0F172A]"
      }`}
    >
      {/* Atmospheric Misty Pearl-Aqua Background Orbs */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
        <div
          className="absolute -right-24 -top-24 h-[460px] w-[460px] rounded-full blur-[120px]"
          style={{
            background: dark ? "rgba(13,148,136,0.22)" : "rgba(56,189,248,0.22)",
          }}
        />
        <div
          className="absolute -left-24 top-[28%] h-[420px] w-[420px] rounded-full blur-[120px]"
          style={{
            background: dark ? "rgba(2,132,199,0.18)" : "rgba(20,184,166,0.18)",
          }}
        />
      </div>

      {/* ═══ TOP FLOATING FROSTED-GLASS PILL NAVBAR ═══ */}
      <header className="sticky top-3 z-40 mx-auto max-w-6xl px-3 sm:px-6">
        <div
          className={`flex items-center justify-between rounded-full border px-3.5 py-2.5 sm:px-5 ${glassCard}`}
        >
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#0D9488] to-[#0284C7] text-white shadow-md shadow-teal-500/30">
              <Stethoscope className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-black sm:text-sm">عيادة نُخبة 3D للأسنان</p>
              <p className={`text-[10px] font-semibold ${muted}`}>Nukhba Smart Dental · 2026</p>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-xs font-bold md:flex">
            {NAV_TABS.slice(0, 4).map((t, idx) => (
              <button
                key={t.id}
                type="button"
                onClick={() => handleNavSelect(idx, t.id)}
                className={`cursor-pointer transition ${
                  activeNav === idx
                    ? "text-[#0D9488] dark:text-teal-300"
                    : "hover:text-[#0D9488]"
                }`}
              >
                {t.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/courses/free-ai-coding-websites"
              className={`hidden items-center gap-1 rounded-full border px-3 py-1.5 text-[11px] font-bold transition sm:inline-flex ${
                dark
                  ? "border-white/15 bg-white/5 text-teal-200 hover:bg-white/10"
                  : "border-teal-900/10 bg-teal-50/80 text-[#0F766E] hover:bg-teal-100/70"
              }`}
            >
              <span>العودة للكورس</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              aria-label="تبديل الوضع الليلي والنهاري"
              className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition ${
                dark
                  ? "border-white/15 bg-white/10 text-teal-300"
                  : "border-teal-900/10 bg-white/90 text-[#0F766E]"
              }`}
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={() => handleNavSelect(4, "booking")}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-l from-[#0D9488] to-[#0284C7] px-4 text-xs font-extrabold text-white shadow-md shadow-teal-600/25 transition hover:opacity-95"
            >
              <span>احجز الآن</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* ═══ MONUMENTAL AIRY GLASS BENTO HERO ═══ */}
      <section id="hero" className="relative z-10 mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 lg:pt-12">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Left/RTL Content Column */}
          <div className="space-y-5 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0D9488]/30 bg-white/70 px-3.5 py-1.5 text-xs font-bold text-[#0F766E] shadow-xs backdrop-blur-md dark:bg-[#072026]/80 dark:text-teal-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              <span>طب الأسنان الرقمي 2026 · مسح 3D فوري بدون ألم</span>
            </div>

            <h1 className="text-3xl font-black leading-[1.18] tracking-tight sm:text-5xl lg:text-[52px]">
              ابتسامة{" "}
              <span className="bg-gradient-to-l from-[#0D9488] via-[#0284C7] to-[#0F766E] bg-clip-text text-transparent">
                ثلاثية الأبعاد
              </span>{" "}
              بذكاء المستقبل الطبي
            </h1>

            <p className={`max-w-xl text-sm leading-relaxed sm:text-base ${muted}`}>
              عيادة رقمية متكاملة تجمع بين المسح الفموي ثلاثي الأبعاد، الليزر البارد، ومحاكاة
              درجة بياض أسنانك قبل بدء العلاج بدقة 0.02 ملم.
            </p>

            {/* Glass Smart Search Pill */}
            <div className={`flex items-center gap-2 rounded-2xl border p-2 ${glassCard}`}>
              <Search className="mr-2 h-4 w-4 shrink-0 text-[#0D9488]" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث عن خدمة: تبييض، ابتسامة هوليود، زراعة، تقويم..."
                className="w-full bg-transparent px-1 py-1.5 text-xs font-semibold outline-none sm:text-sm"
              />
              <button
                type="button"
                onClick={() => handleNavSelect(3, "services")}
                className="shrink-0 cursor-pointer rounded-xl bg-[#0D9488] px-4 py-2 text-xs font-extrabold text-white transition hover:bg-[#0F766E]"
              >
                بحث
              </button>
            </div>

            {/* Quick Action Glass Chips */}
            <div className="grid grid-cols-4 gap-2.5 pt-1">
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
                  className={`flex cursor-pointer flex-col items-center gap-1.5 rounded-2xl border p-3 text-center transition hover:-translate-y-0.5 ${glassCard}`}
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0D9488]/12 text-[#0D9488] dark:text-teal-300">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-[11px] font-extrabold">{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Right/LTR Futuristic 3D Dental Glass Bento Showcase */}
          <div className="grid grid-cols-12 gap-3.5 lg:col-span-6">
            {/* Main 8K Futuristic Clinic Interior Card */}
            <div className="relative col-span-12 overflow-hidden rounded-[28px] border border-white/80 shadow-2xl sm:col-span-7">
              <img
                src="/demo/clinic/clinic-hero-3d.jpg"
                alt="عيادة نخبة الرقمية 2026"
                className="h-full min-h-[260px] w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#031317]/80 via-transparent to-transparent" />
              <div className="absolute inset-x-3.5 bottom-3.5 rounded-2xl border border-white/25 bg-[#031317]/65 p-3 text-white backdrop-blur-xl">
                <p className="font-mono text-[10px] text-teal-300">LIVE CLINIC · التجمع الخامس</p>
                <p className="mt-0.5 text-xs font-extrabold">أقرب موعد متاح اليوم: 05:00 مساءً</p>
              </div>
            </div>

            {/* 3D Floating Pearl Glass Tooth + Health Score Column */}
            <div className="col-span-12 flex flex-col gap-3.5 sm:col-span-5">
              <div className={`relative overflow-hidden rounded-[28px] border p-3 ${glassCard}`}>
                <img
                  src="/demo/clinic/tooth-3d-glass.jpg"
                  alt="السن الزجاجي اللؤلؤي ثلاثي الأبعاد"
                  className="aspect-square w-full rounded-2xl object-cover"
                />
                <span className="absolute left-5 top-5 rounded-full bg-[#0D9488]/90 px-2.5 py-1 font-mono text-[10px] font-bold text-white backdrop-blur-md">
                  3D CARE
                </span>
              </div>

              <div className={`flex items-center justify-between rounded-[24px] border p-4 ${glassCard}`}>
                <div>
                  <p className="text-[11px] font-bold text-[#0D9488] dark:text-teal-300">مؤشر دقة 3D</p>
                  <p className="text-xl font-black">98.4%</p>
                  <p className={`text-[10px] ${muted}`}>+12,400 ابتسامة ناجحة</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0D9488] to-[#0284C7] text-white shadow-md">
                  <Scan className="h-5 w-5" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ REAL PHOTOREALISTIC BEFORE & AFTER TEETH SLIDER ═══ */}
      <section id="before-after" className="relative z-10 mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className={`rounded-[32px] border p-5 sm:p-8 ${glassCard}`}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold text-[#0D9488] dark:text-teal-300">
                نتائج حقيقية موثّقة · اسحب للمقارنة
              </p>
              <h2 className="mt-1 text-2xl font-black sm:text-3xl">
                شاهد الفرق الحقيقي بين الأسنان الصفراء وبياض هوليود الطبيعي
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0D9488]/30 bg-[#0D9488]/10 px-4 py-1.5 text-xs font-bold text-[#0F766E] dark:text-teal-300">
              <MoveHorizontal className="h-4 w-4" />
              <span>اسحب المؤشر ({sliderPos}%)</span>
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
            className="relative mt-6 aspect-[16/9] w-full cursor-ew-resize select-none overflow-hidden rounded-[26px] border border-white/70 shadow-2xl touch-none"
          >
            <img
              src="/demo/clinic/smile-after.jpg"
              alt="بعد تبييض وعدسات الأسنان 3D — أسنان بيضاء ناصعة"
              draggable={false}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-[#0D9488]/90 px-3.5 py-1.5 text-xs font-black text-white shadow-md backdrop-blur-md">
              بعد · ابتسامة هوليود 3D (BL2)
            </span>

            <div
              className="pointer-events-none absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 0 0 ${sliderPos}%)` }}
            >
              <img
                src="/demo/clinic/smile-before.jpg"
                alt="قبل الجلسة — أسنان مصفرة وتصبغات"
                draggable={false}
                className="h-full w-full object-cover"
              />
            </div>
            <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-slate-900/80 px-3.5 py-1.5 text-xs font-black text-white shadow-md backdrop-blur-md">
              قبل · اصفرار وتصبغات (A3)
            </span>

            <div
              className="pointer-events-none absolute inset-y-0 z-10 w-1 -translate-x-1/2 bg-white shadow-[0_0_16px_rgba(0,0,0,0.55)]"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-[#0D9488] to-[#0284C7] text-white shadow-xl">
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
            className="mt-4 w-full cursor-pointer accent-[#0D9488]"
          />
        </div>
      </section>

      {/* ═══ INTERACTIVE 3D DENTAL ARCH & VITA SHADE SIMULATOR ═══ */}
      <section id="ai-simulator" className="relative z-10 mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className={`rounded-[32px] border p-6 sm:p-8 ${glassCard}`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D9488]/12 px-3 py-1 font-mono text-[11px] font-bold text-[#0F766E] dark:text-teal-300">
                3D DENTAL ARCH SCAN · AI SMILE SIMULATOR
              </span>
              <h2 className="mt-2 text-2xl font-black sm:text-3xl">
                محاكي الفك الرقمي 3D واختيار درجة البياض (Vita Shade)
              </h2>
            </div>
          </div>

          <div className="mt-7 grid items-center gap-6 lg:grid-cols-12">
            {/* 3D Dental Arch Glass Stage */}
            <div className="space-y-4 lg:col-span-5">
              <div className="relative overflow-hidden rounded-[26px] border border-teal-500/20 shadow-lg">
                <img
                  src="/demo/clinic/dental-arch-3d.jpg"
                  alt="نموذج المسح الرقمي ثلاثي الأبعاد للفك والأسنان"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-2xl border border-white/30 bg-[#041518]/75 px-4 py-2.5 text-white backdrop-blur-xl">
                  <div>
                    <p className="font-mono text-[10px] text-teal-300">DENTAL HEALTH SCORE</p>
                    <p className="text-sm font-black">توافق الابتسامة: {activePlan.score}%</p>
                  </div>
                  <span
                    className="h-8 w-8 rounded-full border-2 border-white shadow-inner"
                    style={{ backgroundColor: activeShadeObj.hex }}
                  />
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
                      className={`flex cursor-pointer flex-col items-center gap-1 rounded-2xl border p-2 transition ${
                        active
                          ? "border-[#0D9488] bg-[#0D9488]/10 ring-2 ring-[#0D9488]/40"
                          : dark
                            ? "border-white/10 bg-white/5"
                            : "border-slate-200 bg-white/90"
                      }`}
                    >
                      <span
                        className="h-8 w-full rounded-xl border border-slate-300/70 shadow-inner"
                        style={{ backgroundColor: shade.hex }}
                      />
                      <span className="font-mono text-[11px] font-black">{shade.code}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Concern Selector + Futuristic Diagnostic Cockpit Card */}
            <div className="space-y-4 lg:col-span-7">
              {/* 2x2 Tactile Glass Selector Grid with Icons & Micro-Tags */}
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
                      className={`group flex cursor-pointer items-center gap-3 rounded-[22px] border p-3.5 text-start transition-all duration-300 ${
                        active
                          ? "border-[#0D9488] bg-gradient-to-l from-[#0D9488] to-[#0284C7] text-white shadow-[0_12px_28px_rgba(13,148,136,0.32)] -translate-y-0.5"
                          : `${glassCard} hover:border-[#0D9488]/40`
                      }`}
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl transition ${
                          active
                            ? "bg-white/20 text-white backdrop-blur-md"
                            : "bg-[#0D9488]/12 text-[#0D9488] dark:text-teal-300"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-black sm:text-[13px]">{shortTitle}</p>
                        <p
                          className={`mt-0.5 truncate text-[10px] font-semibold ${
                            active ? "text-teal-50/90" : muted
                          }`}
                        >
                          {microSub}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Futuristic 2026 Glass Diagnostic Blueprint Widget */}
              <div className="relative overflow-hidden rounded-[28px] border border-teal-300/30 bg-gradient-to-br from-[#062229] via-[#04181E] to-[#031015] p-5 text-white shadow-[0_24px_60px_rgba(4,24,30,0.45)] sm:p-6">
                {/* Ambient Glow + Subtle Medical Blueprint Grid */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-teal-400/20 blur-3xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(94,234,212,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(94,234,212,0.14) 1px, transparent 1px)",
                    backgroundSize: "28px 28px",
                  }}
                />

                {/* Top Diagnostic Header with Circular SVG Match Ring */}
                <div className="relative z-10 flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-300/30 bg-teal-400/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-teal-200">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal-300" />
                        AI 3D BLUEPRINT
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-[10px] font-bold text-white backdrop-blur-md">
                        <span
                          className="h-3 w-3 rounded-full border border-white/70"
                          style={{ backgroundColor: activeShadeObj.hex }}
                        />
                        <span>VITA {targetShade} · {activeShadeObj.label}</span>
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-lg font-black leading-snug text-white sm:text-xl">
                      {activePlan.service}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-teal-100/75">
                      {activePlan.summary}
                    </p>
                  </div>

                  {/* Circular SVG Match Score Ring */}
                  <div className="relative flex h-16 w-16 shrink-0 items-center justify-center">
                    <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64">
                      <circle
                        cx="32"
                        cy="32"
                        r="26"
                        fill="none"
                        stroke="rgba(255,255,255,0.12)"
                        strokeWidth="5"
                      />
                      <circle
                        cx="32"
                        cy="32"
                        r="26"
                        fill="none"
                        stroke="url(#scoreGrad)"
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeDasharray={`${(activePlan.score / 100) * 163.36} 163.36`}
                      />
                      <defs>
                        <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#2DD4BF" />
                          <stop offset="100%" stopColor="#38BDF8" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span dir="ltr" className="text-xs font-black text-white">
                        {activePlan.score}%
                      </span>
                      <span className="text-[8px] font-bold text-teal-200/80">توافق</span>
                    </div>
                  </div>
                </div>

                {/* Live 3-Column Bento Telemetry Metrics */}
                <div className="relative z-10 mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-3 backdrop-blur-md">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-teal-300">
                      <Scan className="h-3.5 w-3.5" />
                      <span>التقنية الرقمية</span>
                    </div>
                    <p className="mt-1.5 text-xs font-extrabold leading-snug text-white">
                      {activePlan.tech}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-3 backdrop-blur-md">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-teal-300">
                      <Clock className="h-3.5 w-3.5" />
                      <span>مدة التنفيذ</span>
                    </div>
                    <p className="mt-1.5 text-xs font-extrabold leading-snug text-white">
                      {activePlan.sessions}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-teal-400/25 bg-teal-400/10 p-3 backdrop-blur-md">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-teal-200">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      <span>التكلفة التقديرية</span>
                    </div>
                    <p className="mt-1.5 text-xs font-black leading-snug text-teal-200">
                      {activePlan.budget}
                    </p>
                  </div>
                </div>

                {/* Interactive Enamel Brightness Lift Meter */}
                <div className="relative z-10 mt-4 rounded-2xl border border-white/10 bg-black/25 px-3.5 py-2.5">
                  <div className="flex items-center justify-between text-[10px] font-bold">
                    <span className="text-teal-200/80">مؤشر تفتيح درجة المينا المستهدف</span>
                    <span dir="ltr" className="font-mono text-teal-300">
                      A3 → {targetShade}
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-l from-white via-teal-300 to-sky-400 transition-all duration-500"
                      style={{
                        width: `${((SHADE_GUIDE.findIndex((s) => s.code === targetShade) + 1) / SHADE_GUIDE.length) * 100}%`,
                      }}
                    />
                  </div>
                </div>

                {/* Dual Action Bar: Book Plan + Instant WhatsApp */}
                <div className="relative z-10 mt-5 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedService(activePlan.service);
                      handleNavSelect(4, "booking");
                    }}
                    className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-[#14B8A6] to-[#0284C7] py-3.5 text-xs font-black text-white shadow-[0_10px_28px_rgba(20,184,166,0.35)] transition hover:brightness-110"
                  >
                    <span>احجز بهذه الخطة الرقمية الآن</span>
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <a
                    href={whatsappSummary}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="تأكيد الخطة عبر واتساب"
                    className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-teal-200 backdrop-blur-md transition hover:bg-white/20 hover:text-white"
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
      <section id="services" className="relative z-10 mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold text-[#0D9488] dark:text-teal-300">الخدمات التخصصية</p>
            <h2 className="mt-1 text-2xl font-black sm:text-3xl">رعاية شاملة بأحدث التقنيات الرقمية</h2>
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
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition ${
                  category === key
                    ? "bg-[#0D9488] text-white shadow-sm"
                    : glassCard
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((svc) => (
            <div key={svc.id} className={`flex flex-col justify-between rounded-[26px] border p-5 transition hover:-translate-y-0.5 ${glassCard}`}>
              <div>
                <span className="inline-block rounded-full bg-[#0D9488]/12 px-3 py-1 text-[11px] font-extrabold text-[#0F766E] dark:text-teal-300">
                  {svc.price}
                </span>
                <h3 className="mt-3 text-base font-black">{svc.title}</h3>
                <p className={`mt-1 text-[11px] font-semibold ${muted}`}>{svc.duration}</p>
                <p className={`mt-2.5 text-xs leading-relaxed ${muted}`}>{svc.desc}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedService(svc.title);
                  handleNavSelect(4, "booking");
                }}
                className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-xs font-extrabold text-[#0D9488] hover:underline dark:text-teal-300"
              >
                <span>احجز هذه الخدمة</span>
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Lead Doctor Editorial Glass Card */}
        <div className={`mt-10 grid items-center gap-6 rounded-[32px] border p-6 sm:p-8 lg:grid-cols-12 ${glassCard}`}>
          <div className="lg:col-span-5">
            <img
              src="/demo/clinic/doctor-studio.jpg"
              alt="د. كريم المنصوري — استشاري طب الأسنان الرقمي"
              className="aspect-[4/3] w-full rounded-[24px] object-cover shadow-lg"
            />
          </div>
          <div className="space-y-4 lg:col-span-7">
            <p className="text-xs font-extrabold text-[#0D9488] dark:text-teal-300">فريقنا الاستشاري</p>
            <h3 className="text-2xl font-black">نخبة من استشاريي التجميل والزراعة الرقمية</h3>
            <div className="grid gap-3 sm:grid-cols-3">
              {DOCTORS.map((doc) => (
                <div
                  key={doc.name}
                  className={`rounded-2xl border p-3.5 ${
                    dark ? "border-white/10 bg-white/5" : "border-teal-900/10 bg-white/90"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <UserCheck className="h-4 w-4 text-[#0D9488]" />
                    <span className="inline-flex items-center gap-0.5 text-[11px] font-black text-[#0D9488]">
                      <Star className="h-3 w-3 fill-current" />
                      {doc.rating}
                    </span>
                  </div>
                  <p className="mt-2 text-xs font-black">{doc.name}</p>
                  <p className="mt-0.5 text-[11px] font-bold text-[#0D9488] dark:text-teal-300">{doc.role}</p>
                  <p className={`mt-1 text-[10px] ${muted}`}>{doc.exp}</p>
                </div>
              ))}
            </div>
            <div className="grid gap-3 pt-1 sm:grid-cols-3">
              {REVIEWS.map((r) => (
                <div
                  key={r.name}
                  className={`rounded-2xl border p-3.5 ${
                    dark ? "border-white/10 bg-[#041518]/60" : "border-teal-900/10 bg-[#F4FAFA]"
                  }`}
                >
                  <p className={`text-[11px] leading-relaxed ${muted}`}>«{r.text}»</p>
                  <p className="mt-2 text-[11px] font-black">{r.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ SMART INTERACTIVE BOOKING CARD (DATE STRIP + IN-CLINIC/VIDEO) ═══ */}
      <section id="booking" className="relative z-10 mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div className={`rounded-[32px] border p-6 sm:p-9 ${glassCard}`}>
          <div className="text-center">
            <p className="text-xs font-extrabold text-[#0D9488] dark:text-teal-300">حجز ذكي فوري</p>
            <h2 className="mt-1 text-2xl font-black sm:text-3xl">اختر اليوم والوقت وأكّد موعدك</h2>
            <p className={`mt-1.5 text-xs ${muted}`}>
              <Clock className="ml-1 inline h-3.5 w-3.5 text-[#0D9488]" />
              السبت – الخميس (10 ص – 10 م) ·{" "}
              <MapPin className="ml-1 inline h-3.5 w-3.5 text-[#0D9488]" />
              التجمع الخامس، محور التسعين
            </p>
          </div>

          {booked ? (
            <div className="mt-7 rounded-3xl border border-[#0D9488]/30 bg-[#0D9488]/10 p-6 text-center">
              <CheckCircle2 className="mx-auto h-11 w-11 text-[#0D9488]" />
              <h3 className="mt-3 text-lg font-black">تم تسجيل موعدك بنجاح يا {patientName}!</h3>
              <p className={`mt-1 text-xs ${muted}`}>
                {visitMode === "clinic" ? "زيارة بالعيادة" : "استشارة فيديو أونلاين"} · {selectedService} (Vita {targetShade}) · {selectedDate} الساعة {selectedTime}
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <a
                  href={whatsappSummary}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-l from-[#0D9488] to-[#0284C7] px-6 py-2.5 text-xs font-extrabold text-white shadow-md"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>تأكيد فوري عبر واتساب</span>
                </a>
                <button
                  type="button"
                  onClick={() => setBooked(false)}
                  className="cursor-pointer rounded-full border border-teal-600/30 px-5 py-2.5 text-xs font-bold"
                >
                  حجز موعد آخر
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleBook} className="mt-7 space-y-5">
              {/* Visit Mode Toggle */}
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
                    className={`flex cursor-pointer items-center justify-center gap-2 rounded-2xl border py-3 text-xs font-extrabold transition ${
                      visitMode === mode
                        ? "border-[#0D9488] bg-[#0D9488] text-white shadow-sm"
                        : glassCard
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{lbl}</span>
                  </button>
                ))}
              </div>

              {/* Horizontal Calendar Day Strip */}
              <div>
                <label className="mb-2 block text-xs font-bold">اختر اليوم المناسب</label>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                  {DAYS.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setSelectedDate(d.id)}
                      className={`flex cursor-pointer flex-col items-center rounded-2xl border py-2.5 transition ${
                        selectedDate === d.id
                          ? "border-[#0D9488] bg-gradient-to-b from-[#0D9488] to-[#0284C7] text-white shadow-md"
                          : glassCard
                      }`}
                    >
                      <span className="text-[10px] font-bold opacity-80">{d.day}</span>
                      <span className="mt-0.5 text-base font-black">{d.num}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Slots */}
              <div>
                <label className="mb-2 block text-xs font-bold">اختر الساعة</label>
                <div className="flex flex-wrap gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedTime(slot)}
                      className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-bold transition ${
                        selectedTime === slot
                          ? "border-[#0D9488] bg-[#0D9488] text-white"
                          : glassCard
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
                  className={`w-full rounded-2xl border px-4 py-3 text-xs font-semibold outline-none focus:border-[#0D9488] sm:text-sm ${glassCard}`}
                />
                <input
                  required
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  placeholder="رقم الهاتف / واتساب *"
                  className={`w-full rounded-2xl border px-4 py-3 text-xs font-semibold outline-none focus:border-[#0D9488] sm:text-sm ${glassCard}`}
                />
                <select
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className={`w-full rounded-2xl border px-4 py-3 text-xs font-semibold outline-none focus:border-[#0D9488] sm:text-sm ${glassCard}`}
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-[#0D9488] to-[#0284C7] py-4 text-sm font-black text-white shadow-xl shadow-teal-600/25 transition hover:opacity-95"
              >
                <Activity className="h-4 w-4" />
                <span>تأكيد حجز الموعد الآن</span>
              </button>
            </form>
          )}
        </div>
      </section>

      <footer className="relative z-10 py-6 text-center text-xs text-slate-500">
        <ShieldCheck className="ml-1 inline h-3.5 w-3.5 text-[#0D9488]" />
        نموذج تطبيقي حيّ لكورس برمجة المواقع بالذكاء الاصطناعي — Ahmed Elgarhy Academy
      </footer>

      {/* ═══ FLOATING LIQUID CURVED-NOTCH FROSTED-GLASS NAVBAR ═══ */}
      <LiquidGlassBottomNav activeIdx={activeNav} dark={dark} onSelect={handleNavSelect} />
    </div>
  );
}
