"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Moon,
  MoveHorizontal,
  Phone,
  Scan,
  ShieldCheck,
  Star,
  Stethoscope,
  Sun,
  UserCheck,
} from "lucide-react";

type ServiceCategory = "all" | "dental" | "ortho" | "cosmetic";
type ConcernId = "whitening" | "veneers" | "aligners" | "implant";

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
    price: "خطط تقسيط بدون فوائد",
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
    summary: string;
  }
> = {
  whitening: {
    label: "اصفرار وتصبغات الأسنان",
    service: "تبييض الأسنان بالليزر البارد (Zoom 4)",
    tech: "ليزر Zoom 4 البارد + جل حماية المينا",
    sessions: "جلسة واحدة (45 دقيقة)",
    budget: "3,500 – 4,800 ج.م",
    summary: "إزالة التصبغات العميقة وتفتيح فوري حتى 8 درجات بدون حساسية.",
  },
  veneers: {
    label: "فراغات أو عدم تناسق الابتسامة",
    service: "ابتسامة هوليود الرقمية 3D",
    tech: "ماسح فموي iTero 3D + عدسات E-Max ألمانية",
    sessions: "جلستان خلال 5 أيام",
    budget: "ابتداءً من 18,000 ج.م",
    summary: "تجربة الابتسامة رقمياً على وجهك أولاً ثم تثبيت عدسات فائقة الرقة.",
  },
  aligners: {
    label: "تزاحم الأسنان بدون سلك معدني",
    service: "التقويم الشفاف المتحرك (Clear Aligners)",
    tech: "تخطيط حركة الأسنان بالذكاء الاصطناعي 3D",
    sessions: "متابعة شهرية مرنة (6–12 شهراً)",
    budget: "تقسيط شهري بدون فوائد",
    summary: "قوالب شفافة مريحة وغير مرئية قابلة للخلع أثناء الأكل والتفريش.",
  },
  implant: {
    label: "تعويض سن أو ضرس مفقود",
    service: "زراعة الأسنان الفورية بالمسح 3D",
    tech: "أشعة CBCT + دليل جراحي رقمي بدون شق",
    sessions: "جلسة واحدة (30 دقيقة)",
    budget: "ابتداءً من 12,500 ج.م",
    summary: "زراعة سويسرية دقيقة بدون ألم مع تاج زيركون مطابق للون أسنانك.",
  },
};

const DOCTORS = [
  {
    name: "د. كريم المنصوري",
    role: "استشاري تجميل وزراعة الأسنان الرقمية",
    exp: "14 عاماً خبرة · زمالة ألمانيا في الزراعة الرقمية",
  },
  {
    name: "د. سلمى الشريف",
    role: "أخصائية التقويم الشفاف وتقويم الفكين",
    exp: "10 أعوام خبرة · ماجستير تقويم الأسنان",
  },
  {
    name: "د. ياسمين طارق",
    role: "استشارية الجلدية والتجميل والليزر الطبي",
    exp: "12 عاماً خبرة · البورد العربي للأمراض الجلدية",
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

const TIME_SLOTS = ["12:00 ظهراً", "02:30 ظهراً", "05:00 مساءً", "07:00 مساءً", "08:30 مساءً"];

export function ClinicDemoClient() {
  const [dark, setDark] = useState(false);
  const [category, setCategory] = useState<ServiceCategory>("all");
  const [sliderPos, setSliderPos] = useState(50);
  const [concern, setConcern] = useState<ConcernId>("whitening");
  const [targetShade, setTargetShade] = useState("B1");
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [selectedService, setSelectedService] = useState(SERVICES[0].title);
  const [selectedDate, setSelectedDate] = useState("2026-01-05");
  const [selectedTime, setSelectedTime] = useState(TIME_SLOTS[2]);
  const [booked, setBooked] = useState(false);

  const sliderRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const updateSliderFromClientX = (clientX: number) => {
    const el = sliderRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.round(Math.max(4, Math.min(96, pct))));
  };

  const filtered =
    category === "all" ? SERVICES : SERVICES.filter((s) => s.category === category);
  const activePlan = CONCERNS[concern];
  const activeShadeObj = SHADE_GUIDE.find((s) => s.code === targetShade) || SHADE_GUIDE[2];

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !patientPhone.trim()) return;
    setBooked(true);
  };

  const whatsappSummary = `https://wa.me/mrelgarhy?text=${encodeURIComponent(
    `مرحباً عيادة نخبة للأسنان، أرغب بتأكيد حجز موعد:\nالاسم: ${patientName || "مريض جديد"}\nالخدمة: ${selectedService}\nدرجة البياض المفضلة: ${targetShade}\nالتاريخ: ${selectedDate} الساعة ${selectedTime}`
  )}`;

  const bg = dark ? "bg-[#041518] text-white" : "bg-[#F3FAFA] text-[#0F172A]";
  const card = dark
    ? "bg-[#092328] border-teal-500/20 text-white"
    : "bg-white border-teal-900/10 text-[#0F172A]";
  const muted = dark ? "text-teal-100/75" : "text-slate-600";

  return (
    <div dir="rtl" className={`min-h-screen transition-colors duration-300 ${bg}`}>
      {/* Course Demo Banner */}
      <div className="bg-[#0F766E] px-4 py-2 text-center text-xs font-bold text-white">
        <span>نموذج تطبيقي حيّ من كورس برمجة وتصميم المواقع بالذكاء الاصطناعي ($0) — </span>
        <Link href="/courses/free-ai-coding-websites" className="text-teal-100 underline">
          شاهد كيف بنيناه خطوة بخطوة
        </Link>
      </div>

      {/* Medical Navbar */}
      <header
        className={`sticky top-0 z-30 border-b backdrop-blur-md ${
          dark ? "border-teal-500/15 bg-[#041518]/90" : "border-teal-900/10 bg-white/92"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0D9488] to-[#0F766E] text-white shadow-sm">
              <Stethoscope className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-black">عيادة نُخبة للأسنان الرقمية</p>
              <p className={`text-[11px] ${muted}`}>Nukhba 3D Dental & Aesthetic Clinic</p>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-xs font-bold md:flex">
            <a href="#before-after" className="transition hover:text-[#0D9488]">قبل وبعد (حقيقي)</a>
            <a href="#ai-simulator" className="transition hover:text-[#0D9488]">محاكي الابتسامة 3D</a>
            <a href="#services" className="transition hover:text-[#0D9488]">الخدمات والأسعار</a>
            <a href="#doctors" className="transition hover:text-[#0D9488]">الأطباء</a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              aria-label="تبديل الوضع"
              className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border ${
                dark ? "border-teal-500/25 bg-[#092328] text-teal-300" : "border-teal-900/15 bg-teal-50/70 text-[#0F766E]"
              }`}
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <a
              href="#booking"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#0D9488] px-4 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#0F766E]"
            >
              <Calendar className="h-3.5 w-3.5" />
              <span>احجز موعدك</span>
            </a>
          </div>
        </div>
      </header>

      {/* ═══ FUTURISTIC DENTAL CLINIC HERO ═══ */}
      <section className="mx-auto max-w-6xl px-4 pb-14 pt-8 sm:px-6 lg:pt-12">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0D9488]/30 bg-[#0D9488]/10 px-3.5 py-1.5 text-xs font-bold text-[#0F766E] dark:text-teal-300">
              <Scan className="h-4 w-4" />
              <span>عيادة أسنان رقمية 2026 · مسح فموي 3D بدون ألم</span>
            </div>

            <h1 className="text-3xl font-black leading-[1.2] sm:text-5xl">
              صمّم ابتسامتك{" "}
              <span className="bg-gradient-to-l from-[#0D9488] to-[#0284C7] bg-clip-text text-transparent">
                ثلاثية الأبعاد
              </span>{" "}
              وشاهدها قبل البدء
            </h1>

            <p className={`max-w-xl text-sm leading-relaxed sm:text-base ${muted}`}>
              نستبدل الطرق التقليدية المزعجة بأحدث أجهزة المسح الرقمي 3D والليزر البارد — لتصل إلى
              ابتسامة طبيعية ناصعة البياض في جلسة واحدة بأعلى معايير التعقيم الألماني.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#ai-simulator"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#0D9488] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-teal-600/25 transition hover:bg-[#0F766E]"
              >
                <Activity className="h-4 w-4" />
                <span>جرّب محاكي الابتسامة الذكي</span>
              </a>
              <a
                href="#booking"
                className={`inline-flex items-center gap-2 rounded-2xl border px-5 py-3.5 text-sm font-bold transition ${card}`}
              >
                <Calendar className="h-4 w-4 text-[#0D9488]" />
                <span>احجز فحص 3D الآن</span>
              </a>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2">
              {[
                { val: "+12,400", lbl: "ابتسامة ناجحة" },
                { val: "0.02mm", lbl: "دقة المسح 3D" },
                { val: "4.9 / 5", lbl: "تقييم المرضى" },
              ].map((s) => (
                <div key={s.lbl} className={`rounded-2xl border p-3.5 text-center ${card}`}>
                  <p dir="ltr" className="text-base font-black text-[#0D9488] dark:text-teal-300 sm:text-xl">
                    {s.val}
                  </p>
                  <p className={`mt-0.5 text-[11px] font-semibold ${muted}`}>{s.lbl}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 8K Futuristic Dental Clinic Hero Photo + Floating 3D Telemetry */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[28px] border border-teal-500/25 shadow-2xl">
              <img
                src="/demo/clinic/clinic-hero-3d.jpg"
                alt="عيادة نخبة للأسنان الرقمية — جهاز المسح ثلاثي الأبعاد"
                className="aspect-[16/11] w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#041518]/80 via-transparent to-transparent" />

              {/* Top Floating Live Status Pill */}
              <div className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#041518]/70 px-3.5 py-1.5 text-[11px] font-bold text-white backdrop-blur-md">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                <span>مفتوح الآن · التجمع الخامس</span>
              </div>

              {/* Bottom Floating Telemetry Dock */}
              <div className="absolute inset-x-4 bottom-4 grid grid-cols-2 gap-2.5">
                <div className="rounded-2xl border border-white/20 bg-[#041518]/75 p-3 text-white backdrop-blur-md">
                  <p className="font-mono text-[10px] text-teal-300">3D INTRAORAL SCANNER</p>
                  <p className="mt-0.5 text-xs font-extrabold">تصميم الابتسامة قبل التنفيذ</p>
                </div>
                <div className="rounded-2xl border border-white/20 bg-[#041518]/75 p-3 text-white backdrop-blur-md">
                  <p className="font-mono text-[10px] text-teal-300">PAIN-FREE LASER</p>
                  <p className="mt-0.5 text-xs font-extrabold">تعقيم ألماني · راحة تامة</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ REAL PHOTOREALISTIC BEFORE & AFTER TEETH SLIDER ═══ */}
      <section id="before-after" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className={`rounded-[28px] border p-5 shadow-lg sm:p-8 ${card}`}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold text-[#0D9488] dark:text-teal-300">
                نتائج حقيقية موثّقة · اسحب للمقارنة
              </p>
              <h2 className="mt-1 text-2xl font-black sm:text-3xl">
                شاهد تحوّل الأسنان من الاصفرار إلى بياض هوليود الطبيعي
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0D9488]/30 bg-[#0D9488]/10 px-4 py-1.5 text-xs font-bold text-[#0F766E] dark:text-teal-300">
              <MoveHorizontal className="h-4 w-4" />
              <span>اسحب الدائرة يميناً ويساراً ({sliderPos}%)</span>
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
            className="relative mt-6 aspect-[16/9] w-full cursor-ew-resize select-none overflow-hidden rounded-3xl border border-teal-500/25 shadow-xl touch-none"
          >
            {/* AFTER (Brilliant White Smile) — Base Layer */}
            <img
              src="/demo/clinic/smile-after.jpg"
              alt="بعد تبييض وعدسات الأسنان 3D — أسنان بيضاء ناصعة"
              draggable={false}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-[#0D9488]/90 px-3.5 py-1.5 text-xs font-black text-white shadow-md backdrop-blur-sm">
              بعد · ابتسامة هوليود 3D (BL2)
            </span>

            {/* BEFORE (Yellowed / Stained Teeth) — Clipped Overlay */}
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
            <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-slate-900/80 px-3.5 py-1.5 text-xs font-black text-white shadow-md backdrop-blur-sm">
              قبل · اصفرار وتصبغات (A3)
            </span>

            {/* Draggable Vertical Line + Circular Handle */}
            <div
              className="pointer-events-none absolute inset-y-0 z-10 w-1 -translate-x-1/2 bg-white shadow-[0_0_16px_rgba(0,0,0,0.55)]"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#0D9488] text-white shadow-xl">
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

      {/* ═══ FUTURISTIC INTERACTIVE AI SMILE SHADE & TREATMENT SIMULATOR ═══ */}
      <section id="ai-simulator" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div
          className={`overflow-hidden rounded-[28px] border p-6 shadow-xl sm:p-8 ${
            dark
              ? "border-teal-500/25 bg-gradient-to-br from-[#092328] via-[#061A1E] to-[#041518]"
              : "border-teal-600/20 bg-gradient-to-br from-white via-[#F0FDFA] to-[#E6F7F7]"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D9488]/15 px-3 py-1 font-mono text-[11px] font-bold text-[#0F766E] dark:text-teal-300">
                SMART DIGITAL CLINIC · AI PLANNER 2026
              </span>
              <h2 className="mt-2 text-2xl font-black sm:text-3xl">
                محاكي خطة العلاج ودرجة بياض الأسنان الفوري
              </h2>
            </div>
            <p className={`text-xs font-semibold ${muted}`}>
              اختر هدفك ودرجة البياض لتحصل على خطة علاج تقديرية فورية
            </p>
          </div>

          <div className="mt-7 grid gap-6 lg:grid-cols-12">
            {/* Interactive Controls */}
            <div className="space-y-6 lg:col-span-7">
              <div>
                <p className="mb-2.5 text-xs font-extrabold">1. ما الذي ترغب في تحسينه؟</p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {(Object.entries(CONCERNS) as Array<[ConcernId, (typeof CONCERNS)[ConcernId]]>).map(
                    ([id, item]) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setConcern(id)}
                        className={`cursor-pointer rounded-2xl border px-4 py-3.5 text-start text-xs font-extrabold transition ${
                          concern === id
                            ? "border-[#0D9488] bg-[#0D9488] text-white shadow-md shadow-teal-600/20"
                            : card
                        }`}
                      >
                        {item.label}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div>
                <div className="mb-2.5 flex items-center justify-between">
                  <p className="text-xs font-extrabold">2. اختر درجة البياض المستهدفة (Vita Shade Guide)</p>
                  <span className="font-mono text-xs font-black text-[#0D9488] dark:text-teal-300">
                    {activeShadeObj.code} · {activeShadeObj.label}
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {SHADE_GUIDE.map((shade) => {
                    const active = targetShade === shade.code;
                    return (
                      <button
                        key={shade.code}
                        type="button"
                        onClick={() => setTargetShade(shade.code)}
                        className={`flex cursor-pointer flex-col items-center gap-1.5 rounded-2xl border p-2.5 transition ${
                          active
                            ? "border-[#0D9488] ring-2 ring-[#0D9488]/40"
                            : dark
                              ? "border-white/10 bg-[#041518]/60"
                              : "border-slate-200 bg-white"
                        }`}
                      >
                        <span
                          className="h-9 w-full rounded-xl border border-slate-300/70 shadow-inner"
                          style={{ backgroundColor: shade.hex }}
                        />
                        <span className="font-mono text-[11px] font-black">{shade.code}</span>
                        <span className={`text-[10px] font-semibold ${muted}`}>{shade.label}</span>
                      </button>
                    );
                  })}
                </div>
                <p className={`mt-2 text-xs ${muted}`}>{activeShadeObj.note}</p>
              </div>
            </div>

            {/* Instant Smart Diagnosis Result Card */}
            <div className="lg:col-span-5">
              <div className="flex h-full flex-col justify-between rounded-3xl border border-teal-400/30 bg-[#041518] p-6 text-white shadow-2xl">
                <div>
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span className="font-mono text-[11px] font-bold text-teal-300">
                      RECOMMENDED 3D PLAN
                    </span>
                    <span className="rounded-full bg-teal-500/20 px-2.5 py-0.5 font-mono text-[11px] font-bold text-teal-200">
                      SHADE {targetShade}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-black text-white">{activePlan.service}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-teal-100/80">{activePlan.summary}</p>

                  <div className="mt-5 space-y-2.5 text-xs">
                    <div className="flex items-center justify-between rounded-xl bg-white/5 px-3.5 py-2.5">
                      <span className="text-teal-200/75">التقنية المستخدمة</span>
                      <span className="font-bold text-white">{activePlan.tech}</span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-white/5 px-3.5 py-2.5">
                      <span className="text-teal-200/75">المدة التقديرية</span>
                      <span className="font-bold text-white">{activePlan.sessions}</span>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-white/5 px-3.5 py-2.5">
                      <span className="text-teal-200/75">التكلفة التقديرية</span>
                      <span className="font-extrabold text-teal-300">{activePlan.budget}</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedService(activePlan.service);
                    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#0D9488] py-3.5 text-xs font-black text-white transition hover:bg-[#14B8A6]"
                >
                  <span>احجز بهذه الخطة الرقمية الآن</span>
                  <ArrowLeft className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services with Filter */}
      <section id="services" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold text-[#0D9488] dark:text-teal-300">الخدمات الطبية</p>
            <h2 className="mt-1 text-2xl font-black sm:text-3xl">تخصصات الأسنان والتجميل تحت سقف واحد</h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                ["all", "الكل"],
                ["dental", "تجميل وزراعة الأسنان"],
                ["ortho", "التقويم الشفاف"],
                ["cosmetic", "الجلدية والليزر"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setCategory(key)}
                className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition ${
                  category === key
                    ? "bg-[#0D9488] text-white"
                    : dark
                      ? "border border-teal-500/20 bg-[#092328] text-teal-100"
                      : "border border-teal-900/15 bg-white text-slate-700"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((svc) => (
            <div key={svc.id} className={`flex flex-col justify-between rounded-3xl border p-6 transition hover:shadow-md ${card}`}>
              <div>
                <span className="inline-block rounded-full bg-[#0D9488]/12 px-3 py-1 text-[11px] font-extrabold text-[#0F766E] dark:text-teal-300">
                  {svc.price}
                </span>
                <h3 className="mt-3 text-base font-black">{svc.title}</h3>
                <p className={`mt-1 text-[11px] font-semibold ${muted}`}>{svc.duration}</p>
                <p className={`mt-3 text-xs leading-relaxed ${muted}`}>{svc.desc}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedService(svc.title);
                  document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="mt-5 inline-flex cursor-pointer items-center gap-1.5 text-xs font-extrabold text-[#0D9488] hover:underline dark:text-teal-300"
              >
                <span>احجز هذه الخدمة</span>
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Lead Doctor Spotlight + Team */}
      <section id="doctors" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className={`grid items-center gap-8 rounded-[28px] border p-6 sm:p-8 lg:grid-cols-12 ${card}`}>
          <div className="lg:col-span-5">
            <img
              src="/demo/clinic/doctor-studio.jpg"
              alt="د. كريم المنصوري — استشاري تجميل وزراعة الأسنان الرقمية"
              className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lg"
            />
          </div>
          <div className="space-y-4 lg:col-span-7">
            <p className="text-xs font-extrabold text-[#0D9488] dark:text-teal-300">القيادة الطبية للعيادة</p>
            <h2 className="text-2xl font-black sm:text-3xl">فريق استشاري بخبرة دولية في طب الأسنان الرقمي</h2>
            <p className={`text-sm leading-relaxed ${muted}`}>
              يشرف على كل حالة فريق متكامل من استشاريي التجميل والزراعة والتقويم باستخدام بروتوكول
              الفحص ثلاثي الأبعاد لضمان أعلى درجات الدقة والأمان.
            </p>
            <div className="grid gap-3 pt-2 sm:grid-cols-3">
              {DOCTORS.map((doc) => (
                <div
                  key={doc.name}
                  className={`rounded-2xl border p-3.5 ${
                    dark ? "border-teal-500/20 bg-[#041518]" : "border-teal-900/10 bg-[#F3FAFA]"
                  }`}
                >
                  <UserCheck className="h-4 w-4 text-[#0D9488]" />
                  <p className="mt-2 text-xs font-black">{doc.name}</p>
                  <p className="mt-0.5 text-[11px] font-bold text-[#0D9488] dark:text-teal-300">{doc.role}</p>
                  <p className={`mt-1 text-[10px] ${muted}`}>{doc.exp}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <h2 className="text-2xl font-black">آراء وتجارب مرضانا</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {REVIEWS.map((r) => (
            <div key={r.name} className={`rounded-3xl border p-5 ${card}`}>
              <div className="flex items-center gap-1 text-[#0D9488]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className={`mt-3 text-xs leading-relaxed sm:text-sm ${muted}`}>«{r.text}»</p>
              <p className="mt-4 text-xs font-black">{r.name}</p>
              <p className={`text-[11px] ${muted}`}>{r.service}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Live Appointment Booking Form with Time-Slot Grid */}
      <section id="booking" className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <div className={`rounded-[28px] border p-6 shadow-xl sm:p-10 ${card}`}>
          <div className="text-center">
            <p className="text-xs font-extrabold text-[#0D9488] dark:text-teal-300">حجز إلكتروني فوري</p>
            <h2 className="mt-1 text-2xl font-black sm:text-3xl">احجز موعدك في 30 ثانية</h2>
            <p className={`mt-1.5 text-xs ${muted}`}>
              <Clock className="ml-1 inline h-3.5 w-3.5 text-[#0D9488]" />
              السبت – الخميس (10 صباحاً – 10 مساءً) ·{" "}
              <MapPin className="ml-1 inline h-3.5 w-3.5 text-[#0D9488]" />
              التجمع الخامس، محور التسعين
            </p>
          </div>

          {booked ? (
            <div className="mt-8 rounded-2xl border border-[#0D9488]/30 bg-[#0D9488]/10 p-6 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#0D9488]" />
              <h3 className="mt-3 text-lg font-black">تم تسجيل موعدك بنجاح يا {patientName}!</h3>
              <p className={`mt-1 text-xs ${muted}`}>
                الخدمة: {selectedService} (درجة {targetShade}) · الموعد: {selectedDate} الساعة {selectedTime}
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <a
                  href={whatsappSummary}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-5 py-2.5 text-xs font-extrabold text-white"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>تأكيد فوري عبر واتساب</span>
                </a>
                <button
                  type="button"
                  onClick={() => setBooked(false)}
                  className="cursor-pointer rounded-xl border border-teal-600/30 px-4 py-2.5 text-xs font-bold"
                >
                  حجز موعد آخر
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleBook} className="mt-7 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-bold">الاسم الكامل *</label>
                  <input
                    required
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="مثال: أحمد محمد"
                    className={`w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-[#0D9488] ${card}`}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold">رقم الهاتف / واتساب *</label>
                  <input
                    required
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    placeholder="010xxxxxxxx"
                    className={`w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-[#0D9488] ${card}`}
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-bold">الخدمة المطلوبة</label>
                  <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className={`w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-[#0D9488] ${card}`}
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold">تاريخ الزيارة</label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className={`w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-[#0D9488] ${card}`}
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-bold">اختر الموعد المتاح</label>
                <div className="flex flex-wrap gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedTime(slot)}
                      className={`cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                        selectedTime === slot
                          ? "border-[#0D9488] bg-[#0D9488] text-white"
                          : card
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full cursor-pointer rounded-2xl bg-[#0D9488] py-3.5 text-sm font-black text-white shadow-lg shadow-teal-600/25 transition hover:bg-[#0F766E]"
              >
                تأكيد حجز الموعد الآن
              </button>
            </form>
          )}
        </div>
      </section>

      <footer className="border-t border-teal-500/15 py-6 text-center text-xs text-slate-400">
        <ShieldCheck className="ml-1 inline h-3.5 w-3.5 text-[#0D9488]" />
        نموذج تطبيقي حيّ لكورس برمجة المواقع بالذكاء الاصطناعي المجاني — Ahmed Elgarhy Academy
      </footer>
    </div>
  );
}
