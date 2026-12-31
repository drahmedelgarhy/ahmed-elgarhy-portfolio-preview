"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Moon,
  Phone,
  ShieldCheck,
  SlidersHorizontal,
  Star,
  Stethoscope,
  Sun,
  UserCheck,
} from "lucide-react";

type ServiceCategory = "all" | "dental" | "cosmetic" | "ortho";

const SERVICES = [
  {
    id: "hollywood",
    category: "dental" as const,
    title: "ابتسامة هوليود الرقمية 3D",
    duration: "جلستان · تصميم رقمي قبل التنفيذ",
    price: "ابتداءً من 18,000 ج.م",
    desc: "عدسات فينير ألمانية فائقة الرقة مع معاينة شكل ابتسامتك رقمياً بتقنية 3D Smile Design قبل البدء.",
  },
  {
    id: "implant",
    category: "dental" as const,
    title: "زراعة الأسنان الفورية بدون ألم",
    duration: "جلسة واحدة · ضمان مدى الحياة",
    price: "ابتداءً من 12,500 ج.م",
    desc: "زراعات سويسرية وألمانية معتمدة بالتخدير الموضعي المريح وتصوير أشعة ثلاثي الأبعاد CBCT.",
  },
  {
    id: "aligners",
    category: "ortho" as const,
    title: "التقويم الشفاف المتحرك (Clear Aligners)",
    duration: "6 – 12 شهراً · غير مرئي",
    price: "خطط تقسيط مرنة بدون فوائد",
    desc: "تقويم شفاف مخصص بالكمبيوتر بدون أسلاك معدنية لتعديل اصطفاف الأسنان بأعلى راحة.",
  },
  {
    id: "skin",
    category: "cosmetic" as const,
    title: "نضارة البشرة والليزر العلاجي",
    duration: "45 دقيقة · نتائج فورية",
    price: "ابتداءً من 2,200 ج.م",
    desc: "جلسات هيدرافيشل طبي، ديرمابن، وليزر كربوني تحت إشراف أطباء جلدية استشاريين.",
  },
];

const DOCTORS = [
  {
    name: "د. كريم المنصوري",
    role: "استشاري تجميل وزراعة الأسنان",
    exp: "14 عاماً خبرة · زمالة ألمانيا",
    specialty: "ابتسامة هوليود الرقمية 3D",
  },
  {
    name: "د. سلمى الشريف",
    role: "أخصائية التقويم الشفاف وتقويم الفكين",
    exp: "10 أعوام خبرة · ماجستير تقويم",
    specialty: "التقويم الشفاف المتحرك (Clear Aligners)",
  },
  {
    name: "د. ياسمين طارق",
    role: "استشارية الجلدية والتجميل والليزر",
    exp: "12 عاماً خبرة · البورد العربي",
    specialty: "نضارة البشرة والليزر العلاجي",
  },
];

const REVIEWS = [
  {
    name: "م. طارق عبد الرحمن",
    service: "زراعة أسنان فورية",
    text: "تجربة راقية جداً من أول الحجز أونلاين حتى المتابعة بعد الجلسة — بدون أي ألم وبمستوى تعقيم ممتاز.",
  },
  {
    name: "أ. ندى حسين",
    service: "ابتسامة هوليود 3D",
    text: "أجمل حاجة إني شفت تصميم ابتسامتي على الشاشة قبل ما نبدأ، والنتيجة طلعت طبيعية جداً.",
  },
  {
    name: "د. محمود سامي",
    service: "التقويم الشفاف",
    text: "الالتزام بالمواعيد ممتاز، والعيادة مجهزة بأحدث أجهزة المسح الرقمي بدون مقاسات تقليدية مزعجة.",
  },
];

export function ClinicDemoClient() {
  const [dark, setDark] = useState(false);
  const [category, setCategory] = useState<ServiceCategory>("all");
  const [sliderPos, setSliderPos] = useState(52);
  const [patientName, setPatientName] = useState("");
  const [patientPhone, setPatientPhone] = useState("");
  const [selectedService, setSelectedService] = useState(SERVICES[0].title);
  const [selectedDate, setSelectedDate] = useState("2026-01-05");
  const [selectedTime, setSelectedTime] = useState("06:00 مساءً");
  const [booked, setBooked] = useState(false);

  const filtered =
    category === "all" ? SERVICES : SERVICES.filter((s) => s.category === category);

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName.trim() || !patientPhone.trim()) return;
    setBooked(true);
  };

  const whatsappSummary = `https://wa.me/mrelgarhy?text=${encodeURIComponent(
    `مرحباً عيادة نخبة، أرغب بتأكيد حجز موعد:\nالاسم: ${patientName || "عميل جديد"}\nالخدمة: ${selectedService}\nالتاريخ: ${selectedDate} الساعة ${selectedTime}`
  )}`;

  const bg = dark ? "bg-[#060D1A] text-white" : "bg-[#F8FAFC] text-[#0B1526]";
  const card = dark
    ? "bg-[#0F1D34] border-white/10 text-white"
    : "bg-white border-slate-200/90 text-[#0B1526]";
  const muted = dark ? "text-slate-300" : "text-slate-600";

  return (
    <div dir="rtl" className={`min-h-screen transition-colors duration-300 ${bg}`}>
      {/* Course Demo Banner */}
      <div className="bg-[#0B1526] px-4 py-2 text-center text-xs font-bold text-slate-200">
        <span>نموذج تطبيقي حيّ من كورس برمجة وتصميم المواقع بالذكاء الاصطناعي ($0) — </span>
        <Link href="/courses/free-ai-coding-websites" className="text-sky-300 underline">
          شاهد كيف بنيناه خطوة بخطوة
        </Link>
      </div>

      {/* Navbar */}
      <header
        className={`sticky top-0 z-30 border-b backdrop-blur-md ${
          dark ? "border-white/10 bg-[#060D1A]/90" : "border-slate-200/80 bg-white/90"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1526] text-sky-400">
              <Stethoscope className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-black">عيادة نُخبة للأسنان والتجميل</p>
              <p className={`text-[11px] ${muted}`}>Nukhba Dental & Aesthetic Center</p>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-xs font-bold md:flex">
            <a href="#services" className="hover:text-sky-500">الخدمات والأسعار</a>
            <a href="#before-after" className="hover:text-sky-500">قبل وبعد</a>
            <a href="#doctors" className="hover:text-sky-500">الأطباء</a>
            <a href="#reviews" className="hover:text-sky-500">آراء المرضى</a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDark((d) => !d)}
              aria-label="تبديل الوضع"
              className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border ${
                dark ? "border-white/15 bg-[#0F1D34] text-sky-300" : "border-slate-200 bg-slate-50 text-[#0B1526]"
              }`}
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <a
              href="#booking"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#0B1526] px-4 text-xs font-extrabold text-white transition hover:bg-[#132440]"
            >
              <Calendar className="h-3.5 w-3.5 text-sky-300" />
              <span>احجز موعدك</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 pb-14 pt-10 sm:px-6 lg:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1.5 text-xs font-bold text-sky-600 dark:text-sky-300">
              <ShieldCheck className="h-4 w-4" />
              <span>تعقيم ألماني معتمد · تصميم ابتسامة 3D رقمي</span>
            </div>

            <h1 className="text-3xl font-black leading-[1.22] sm:text-5xl">
              ابتسامتك المثالية تبدأ بفحص{" "}
              <span className="text-sky-600 dark:text-sky-400">رقمي دقيق</span> بدون ألم
            </h1>

            <p className={`max-w-xl text-sm leading-relaxed sm:text-base ${muted}`}>
              نجمع بين استشاريي زراعة وتجميل الأسنان وأحدث أجهزة المسح ثلاثي الأبعاد لنمنحك
              نتائج طبيعية تدوم لسنوات — مع نظام حجز إلكتروني فوري بدون انتظار.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#booking"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#0B1526] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg transition hover:bg-[#132440]"
              >
                <span>احجز استشارتك الآن</span>
                <ArrowLeft className="h-4 w-4" />
              </a>
              <a
                href={whatsappSummary}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-2xl border px-5 py-3.5 text-sm font-bold transition ${card}`}
              >
                <Phone className="h-4 w-4 text-sky-500" />
                <span>استشارة واتساب فورية</span>
              </a>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2">
              {[
                { val: "+12,000", lbl: "حالة ناجحة" },
                { val: "4.9 / 5", lbl: "تقييم المرضى" },
                { val: "100%", lbl: "تعقيم رقمي" },
              ].map((s) => (
                <div key={s.lbl} className={`rounded-2xl border p-3.5 text-center ${card}`}>
                  <p dir="ltr" className="text-lg font-black text-sky-600 dark:text-sky-400 sm:text-xl">
                    {s.val}
                  </p>
                  <p className={`mt-0.5 text-[11px] font-semibold ${muted}`}>{s.lbl}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Clinic Visual Card */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-slate-300/25 bg-gradient-to-br from-[#0B1526] via-[#0F1D34] to-[#060D1A] p-6 text-white shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="font-mono text-[11px] text-sky-300">LIVE CLINIC STATUS</p>
                  <p className="mt-0.5 text-base font-black">أقرب موعد متاح اليوم</p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-[11px] font-bold text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  مفتوح الآن
                </span>
              </div>

              <div className="mt-5 space-y-3">
                {[
                  { icon: Clock, title: "مواعيد العمل", sub: "السبت – الخميس · 10 صباحاً – 10 مساءً" },
                  { icon: MapPin, title: "الموقع", sub: "التجمع الخامس · محور التسعين الشمالي" },
                  { icon: UserCheck, title: "فحص 3D مجاني", sub: "ضمن باقة استشارة ابتسامة هوليود والزراعة" },
                ].map(({ icon: Icon, title, sub }) => (
                  <div
                    key={title}
                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-3.5"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-500/20 text-sky-300">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-extrabold">{title}</p>
                      <p className="mt-0.5 text-[11px] text-slate-300">{sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services with Interactive Filter */}
      <section id="services" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold text-sky-600 dark:text-sky-400">خدماتنا الطبية</p>
            <h2 className="mt-1 text-2xl font-black sm:text-3xl">تخصصات متكاملة تحت سقف واحد</h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                ["all", "الكل"],
                ["dental", "زراعة وتجميل الأسنان"],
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
                    ? "bg-[#0B1526] text-white"
                    : dark
                      ? "border border-white/15 bg-[#0F1D34] text-slate-200"
                      : "border border-slate-200 bg-white text-slate-700"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-7 grid gap-5 sm:grid-cols-2">
          {filtered.map((svc) => (
            <div key={svc.id} className={`rounded-3xl border p-6 shadow-xs transition hover:shadow-md ${card}`}>
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-black">{svc.title}</h3>
                <span className="shrink-0 rounded-full bg-sky-500/10 px-3 py-1 text-[11px] font-extrabold text-sky-600 dark:text-sky-300">
                  {svc.price}
                </span>
              </div>
              <p className={`mt-1 text-xs font-semibold ${muted}`}>{svc.duration}</p>
              <p className={`mt-3 text-sm leading-relaxed ${muted}`}>{svc.desc}</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedService(svc.title);
                  document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-xs font-extrabold text-sky-600 hover:underline dark:text-sky-400"
              >
                <span>احجز هذه الخدمة</span>
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Before & After Slider */}
      <section id="before-after" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className={`rounded-3xl border p-6 sm:p-8 ${card}`}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-extrabold text-sky-600 dark:text-sky-400">مقارنة تفاعلية حيّة</p>
              <h2 className="mt-1 text-2xl font-black">شاهد الفرق (قبل وبعد) بسحب المؤشر</h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1.5 text-xs font-bold text-sky-600 dark:text-sky-300">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>اسحب للمقارنة: {sliderPos}%</span>
            </div>
          </div>

          <div className="relative mt-6 h-56 overflow-hidden rounded-2xl border border-slate-300/30 bg-slate-900 sm:h-64">
            {/* After Layer */}
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#0B1526] via-[#132A4E] to-[#0284C7] p-6 text-center text-white">
              <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold">بعد — ابتسامة هوليود 3D</span>
              <p className="mt-3 text-xl font-black sm:text-2xl">تناسق طبيعي وإشراقة متوازنة بنسبة 100%</p>
              <p className="mt-1 text-xs text-sky-100">عدسات ألمانية فائقة الرقة بدون برد زائد للأسنان</p>
            </div>
            {/* Before Layer clipped */}
            <div
              className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900 p-6 text-center text-slate-200"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold">قبل الجلسة</span>
              <p className="mt-3 text-xl font-black sm:text-2xl">تصبغات وفراغات غير متناسقة</p>
              <p className="mt-1 text-xs text-slate-400">قبل الفحص الرقمي وتصميم الابتسامة 3D</p>
            </div>
            {/* Vertical Divider */}
            <div
              className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_white]"
              style={{ left: `${sliderPos}%` }}
            />
          </div>

          <input
            type="range"
            min={5}
            max={95}
            value={sliderPos}
            onChange={(e) => setSliderPos(Number(e.target.value))}
            aria-label="مؤشر المقارنة قبل وبعد"
            className="mt-4 w-full cursor-pointer accent-sky-600"
          />
        </div>
      </section>

      {/* Doctors */}
      <section id="doctors" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <p className="text-xs font-extrabold text-sky-600 dark:text-sky-400">فريقنا الطبي</p>
        <h2 className="mt-1 text-2xl font-black sm:text-3xl">نخبة من الاستشاريين المعتمدين</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {DOCTORS.map((doc) => (
            <div key={doc.name} className={`rounded-3xl border p-6 ${card}`}>
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0B1526] text-sky-300">
                <UserCheck className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-base font-black">{doc.name}</h3>
              <p className="mt-1 text-xs font-bold text-sky-600 dark:text-sky-400">{doc.role}</p>
              <p className={`mt-2 text-xs ${muted}`}>{doc.exp}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <h2 className="text-2xl font-black">آراء وتجارب مرضانا</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {REVIEWS.map((r) => (
            <div key={r.name} className={`rounded-3xl border p-5 ${card}`}>
              <div className="flex items-center gap-1 text-sky-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className={`mt-3 text-sm leading-relaxed ${muted}`}>«{r.text}»</p>
              <p className="mt-4 text-xs font-black">{r.name}</p>
              <p className={`text-[11px] ${muted}`}>{r.service}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Live Appointment Booking Form */}
      <section id="booking" className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <div className={`rounded-3xl border p-6 shadow-xl sm:p-10 ${card}`}>
          <div className="text-center">
            <p className="text-xs font-extrabold text-sky-600 dark:text-sky-400">حجز إلكتروني فوري</p>
            <h2 className="mt-1 text-2xl font-black sm:text-3xl">احجز موعدك في 30 ثانية</h2>
          </div>

          {booked ? (
            <div className="mt-8 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500" />
              <h3 className="mt-3 text-lg font-black">تم تسجيل طلب حجزك بنجاح يا {patientName}!</h3>
              <p className={`mt-1 text-xs ${muted}`}>
                الخدمة: {selectedService} · الموعد: {selectedDate} الساعة {selectedTime}
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <a
                  href={whatsappSummary}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0B1526] px-5 py-2.5 text-xs font-extrabold text-white"
                >
                  <Phone className="h-3.5 w-3.5 text-sky-300" />
                  <span>تأكيد فوري عبر واتساب</span>
                </a>
                <button
                  type="button"
                  onClick={() => setBooked(false)}
                  className="cursor-pointer rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-bold"
                >
                  حجز موعد آخر
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleBook} className="mt-7 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold">الاسم الكامل *</label>
                <input
                  required
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="مثال: أحمد محمد"
                  className={`w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-sky-500 ${card}`}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold">رقم الهاتف / واتساب *</label>
                <input
                  required
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  placeholder="010xxxxxxxx"
                  className={`w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-sky-500 ${card}`}
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-bold">الخدمة المطلوبة</label>
                <select
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className={`w-full rounded-xl border px-4 py-3 text-sm outline-none focus:border-sky-500 ${card}`}
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1.5 block text-xs font-bold">التاريخ</label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className={`w-full rounded-xl border px-3 py-3 text-sm outline-none focus:border-sky-500 ${card}`}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-bold">الوقت المفضل</label>
                  <select
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    className={`w-full rounded-xl border px-3 py-3 text-sm outline-none focus:border-sky-500 ${card}`}
                  >
                    <option>02:00 ظهراً</option>
                    <option>04:00 عصراً</option>
                    <option>06:00 مساءً</option>
                    <option>08:00 مساءً</option>
                  </select>
                </div>
              </div>
              <div className="sm:col-span-2 pt-2">
                <button
                  type="submit"
                  className="w-full cursor-pointer rounded-2xl bg-[#0B1526] py-3.5 text-sm font-black text-white shadow-lg transition hover:bg-[#132440]"
                >
                  تأكيد حجز الموعد الآن
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      <footer className="border-t border-slate-200/20 py-6 text-center text-xs text-slate-400">
        نموذج تطبيقي حيّ لكورس برمجة المواقع بالذكاء الاصطناعي المجاني — Ahmed Elgarhy Academy
      </footer>
    </div>
  );
}
