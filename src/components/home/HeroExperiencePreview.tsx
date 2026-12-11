"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Bot,
  CalendarCheck2,
  Check,
  CheckCircle2,
  Compass,
  Cpu,
  Database,
  Globe,
  Layers,
  LayoutDashboard,
  MessageSquare,
  Play,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Target,
  TrendingUp,
  X,
  Zap,
} from "lucide-react";
import type { HeroDiscipline } from "./hero3d-data";

interface HeroExperiencePreviewProps {
  discipline: HeroDiscipline;
  locale: "ar" | "en";
  reducedMotion: boolean;
  onClose: () => void;
}

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* ============================================================================
   1. SOFTWARE ENGINEERING — LIVE LANDING PAGE + ADMIN DASHBOARD + E-COMMERCE
============================================================================ */
type SoftTab = "landing" | "dashboard" | "store";

function SoftwareInteractiveStage({
  locale,
  reducedMotion,
}: {
  locale: "ar" | "en";
  reducedMotion: boolean;
}) {
  const isAr = locale === "ar";
  const [tab, setTab] = useState<SoftTab>("landing");
  const [userInteracted, setUserInteracted] = useState(false);
  const [selectedBar, setSelectedBar] = useState(5);
  const [approvedOrder, setApprovedOrder] = useState(false);
  const [cartCount, setCartCount] = useState(2);
  const [cartTotal, setCartTotal] = useState(890);

  // Subtle auto-showcase cycle if user hasn't clicked a specific tab yet
  useEffect(() => {
    if (reducedMotion || userInteracted) return;
    const order: SoftTab[] = ["landing", "dashboard", "store"];
    const timer = window.setInterval(() => {
      setTab((prev) => order[(order.indexOf(prev) + 1) % order.length]);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [reducedMotion, userInteracted]);

  const chooseTab = (next: SoftTab) => {
    setUserInteracted(true);
    setTab(next);
  };

  const bars = [
    { m: isAr ? "ين" : "Jan", h: 48, v: "$58K" },
    { m: isAr ? "فب" : "Feb", h: 62, v: "$79K" },
    { m: isAr ? "مار" : "Mar", h: 56, v: "$72K" },
    { m: isAr ? "أبر" : "Apr", h: 78, v: "$114K" },
    { m: isAr ? "ماي" : "May", h: 88, v: "$136K" },
    { m: isAr ? "يون" : "Jun", h: 100, v: "$162K" },
  ];

  const storeItems = [
    {
      name: isAr ? "ساعة كرونوغراف ملكي" : "Royal Chronograph",
      price: 420,
      tag: isAr ? "الأكثر مبيعًا" : "Bestseller",
    },
    {
      name: isAr ? "حقيبة جلد تنفيذية" : "Executive Briefcase",
      price: 310,
      tag: isAr ? "عرض خاص" : "Featured",
    },
    {
      name: isAr ? "عطر أوبسيديان فاخر" : "Obsidian Extrait",
      price: 195,
      tag: isAr ? "جديد" : "New Drop",
    },
  ];

  return (
    <div className="overflow-hidden rounded-xl border border-[#38BDF8]/25 bg-[#051026]">
      {/* Realistic Browser Chrome + Interactive 3-Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#0A1C40] px-2.5 py-2">
        <div dir="ltr" className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-400" />
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="ms-1.5 hidden items-center gap-1 rounded bg-[#051026] px-2 py-0.5 font-mono text-[9px] text-[#9EC2FA] sm:inline-flex">
            <ShieldCheck className="h-2.5 w-2.5 text-emerald-400" />
            {tab === "landing"
              ? "luxury-brand.com"
              : tab === "dashboard"
                ? "admin.enterprise.io"
                : "shop.luxury-store.com"}
          </span>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-[#051026] p-0.5">
          {(
            [
              { id: "landing", icon: Globe, label: isAr ? "لاندينج بيدج" : "Landing" },
              { id: "dashboard", icon: LayoutDashboard, label: isAr ? "لوحة تحكم" : "Dashboard" },
              { id: "store", icon: ShoppingBag, label: isAr ? "متجر إلكتروني" : "Store" },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => chooseTab(item.id)}
                className={`flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-[10px] font-bold transition ${
                  active
                    ? "bg-[#1250C2] text-white shadow-xs"
                    : "text-[#9AB8E8] hover:text-white"
                }`}
              >
                <Icon className="h-3 w-3" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Animated Viewport */}
      <div className="h-[228px] overflow-hidden p-2.5">
        <AnimatePresence mode="wait">
          {tab === "landing" && (
            <motion.div
              key="landing"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="relative flex h-full flex-col justify-between overflow-hidden rounded-lg border border-white/15 bg-gradient-to-br from-[#FFFFFF] via-[#F4F8FF] to-[#E5EFFD] p-3 text-[#071F49]"
            >
              {/* Mini Site Top Nav */}
              <div className="flex items-center justify-between border-b border-[#071F49]/10 pb-1.5">
                <div className="flex items-center gap-1.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded bg-[#071F49] text-[9px] font-black text-white">
                    AE
                  </span>
                  <span className="text-[10px] font-black tracking-wide">ROYAL PLATFORM</span>
                </div>
                <div className="flex items-center gap-2 text-[9px] font-bold text-[#3C5A8A]">
                  <span>{isAr ? "الرئيسية" : "Home"}</span>
                  <span>{isAr ? "المشاريع" : "Work"}</span>
                  <span className="rounded-full bg-[#1250C2] px-2 py-0.5 text-white">
                    {isAr ? "ابدأ الآن" : "Start"}
                  </span>
                </div>
              </div>

              {/* Animated Scrolling Landing Content */}
              <div className="grid items-center gap-2.5 py-2 sm:grid-cols-12">
                <div className="sm:col-span-7">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#1250C2]/12 px-2 py-0.5 text-[8.5px] font-extrabold text-[#1250C2]">
                    <Sparkles className="h-2.5 w-2.5" />
                    {isAr ? "سرعة 99/100 • Next.js + Cloud" : "99/100 Speed • Next.js"}
                  </span>
                  <h4 className="mt-1.5 text-xs font-black leading-snug text-[#071F49] sm:text-[13px]">
                    {isAr
                      ? "مواقع ومنصات فاخرة تحوّل زوارك إلى عملاء ومستثمرين فورًا"
                      : "Luxury web platforms built to convert investors instantly"}
                  </h4>
                  <div className="mt-2 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => chooseTab("dashboard")}
                      className="cursor-pointer rounded-full bg-gradient-to-r from-[#071F49] to-[#1250C2] px-2.5 py-1 text-[9.5px] font-bold text-white shadow-xs transition hover:brightness-110"
                    >
                      {isAr ? "افتح لوحة التحكم ←" : "Open Admin Panel →"}
                    </button>
                    <button
                      type="button"
                      onClick={() => chooseTab("store")}
                      className="cursor-pointer rounded-full border border-[#071F49]/20 bg-white px-2.5 py-1 text-[9.5px] font-bold text-[#071F49]"
                    >
                      {isAr ? "تصفّح المتجر" : "View Store"}
                    </button>
                  </div>
                </div>

                {/* Live Floating Telemetry Card inside Landing Page */}
                <motion.div
                  animate={reducedMotion ? undefined : { y: [0, -4, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="rounded-xl bg-[#071F49] p-2.5 text-white shadow-lg sm:col-span-5"
                >
                  <div className="flex items-center justify-between text-[8.5px] text-[#9EC2FA]">
                    <span>{isAr ? "أداء الموقع الحي" : "Live Metrics"}</span>
                    <span className="text-emerald-300">LIVE ●</span>
                  </div>
                  <div className="mt-2 grid grid-cols-2 gap-1.5">
                    <div className="rounded-md bg-white/10 p-1.5">
                      <div className="text-[8px] text-[#B4CCF5]">LCP</div>
                      <div className="font-mono text-xs font-black text-emerald-300">0.38s</div>
                    </div>
                    <div className="rounded-md bg-white/10 p-1.5">
                      <div className="text-[8px] text-[#B4CCF5]">SEO</div>
                      <div className="font-mono text-xs font-black text-[#7DD3FC]">100%</div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Animated Feature Strip Marquee */}
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { t: isAr ? "مواقع شركات" : "Corporate Sites", v: "+64% Conv." },
                  { t: isAr ? "لوحات تحكم SaaS" : "SaaS Dashboards", v: "Real-Time" },
                  { t: isAr ? "متاجر متكاملة" : "E-Commerce", v: "Apple Pay ✓" },
                ].map((f, i) => (
                  <motion.div
                    key={f.t}
                    animate={
                      reducedMotion
                        ? undefined
                        : { borderColor: ["rgba(18,80,194,0.15)", "rgba(18,80,194,0.65)", "rgba(18,80,194,0.15)"] }
                    }
                    transition={{ duration: 2.8, delay: i * 0.7, repeat: Infinity }}
                    className="rounded-lg border bg-white/95 px-2 py-1.5 text-center shadow-2xs"
                  >
                    <div className="text-[9px] font-extrabold text-[#071F49]">{f.t}</div>
                    <div className="text-[8px] font-bold text-[#1250C2]">{f.v}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {tab === "dashboard" && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="grid h-full grid-cols-12 gap-2"
            >
              {/* Mini Admin KPI + Revenue Chart */}
              <div className="col-span-7 flex flex-col justify-between rounded-lg border border-white/10 bg-[#0A1C40] p-2.5">
                <div className="grid grid-cols-2 gap-1.5">
                  <div className="rounded-lg bg-[#051026] p-2">
                    <div className="text-[8.5px] text-[#8FB1E6]">
                      {isAr ? "إجمالي الإيرادات" : "Total Revenue"}
                    </div>
                    <div className="mt-0.5 flex items-baseline justify-between">
                      <span className="font-mono text-xs font-black text-white">
                        {approvedOrder ? "$168,400" : "$148,900"}
                      </span>
                      <span className="text-[8.5px] font-bold text-emerald-300">+28%</span>
                    </div>
                  </div>
                  <div className="rounded-lg bg-[#051026] p-2">
                    <div className="text-[8.5px] text-[#8FB1E6]">
                      {isAr ? "وقت التشغيل" : "Cloud Uptime"}
                    </div>
                    <div className="mt-0.5 flex items-baseline justify-between">
                      <span className="font-mono text-xs font-black text-[#38BDF8]">99.98%</span>
                      <span className="text-[8.5px] font-bold text-emerald-300">24ms</span>
                    </div>
                  </div>
                </div>

                {/* Clickable Animated Revenue Bars */}
                <div className="mt-2 flex-1 rounded-lg bg-[#051026] p-2">
                  <div className="mb-1 flex items-center justify-between text-[9px]">
                    <span className="font-bold text-[#CBE0FF]">
                      {isAr ? "الإيراد الشهري" : "Monthly Revenue"}
                    </span>
                    <span className="font-mono font-extrabold text-[#38BDF8]">
                      {bars[selectedBar].v}
                    </span>
                  </div>
                  <div className="flex h-[76px] items-end gap-1.5 pt-2">
                    {bars.map((b, i) => (
                      <button
                        key={b.m}
                        type="button"
                        onClick={() => {
                          setUserInteracted(true);
                          setSelectedBar(i);
                        }}
                        className="flex flex-1 cursor-pointer flex-col items-center justify-end gap-1"
                      >
                        <div
                          style={{ height: `${Math.round((b.h / 100) * 62)}px` }}
                          className={`w-full rounded-t transition-all duration-500 ${
                            selectedBar === i
                              ? "bg-gradient-to-t from-[#1250C2] to-[#38BDF8] shadow-[0_0_14px_rgba(56,189,248,0.75)]"
                              : "bg-white/25 hover:bg-[#38BDF8]/65"
                          }`}
                        />
                        <span className="text-[8px] font-bold text-[#8FB1E6]">{b.m}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Live Orders & Interactive Approval */}
              <div className="col-span-5 flex flex-col justify-between rounded-lg border border-white/10 bg-[#0A1C40] p-2.5">
                <div className="flex items-center justify-between text-[9.5px] font-bold text-white">
                  <span className="flex items-center gap-1">
                    <Layers className="h-3 w-3 text-[#38BDF8]" />
                    {isAr ? "طلبات حية" : "Live Orders"}
                  </span>
                  <span className="text-emerald-300">LIVE ●</span>
                </div>

                <div className="my-1.5 space-y-1.5">
                  <div className="rounded-lg border border-white/10 bg-[#051026] p-2">
                    <div className="text-[9.5px] font-bold text-white">
                      {isAr ? "النخيل العقارية" : "Al-Nakheel Group"}
                    </div>
                    <div className="mt-0.5 flex items-center justify-between text-[8.5px]">
                      <span className="font-mono text-[#7DD3FC]">$14,500</span>
                      <span className="rounded-full bg-emerald-400/20 px-1.5 py-0.5 font-bold text-emerald-300">
                        {isAr ? "مكتمل ✓" : "Paid ✓"}
                      </span>
                    </div>
                  </div>

                  <div className="rounded-lg border border-[#38BDF8]/35 bg-[#051026] p-2">
                    <div className="text-[9.5px] font-bold text-white">
                      {isAr ? "أفق للاستثمار" : "Ofoq Capital"}
                    </div>
                    <div className="mt-1 flex items-center justify-between text-[8.5px]">
                      <span className="font-mono text-[#7DD3FC]">$19,500</span>
                      {approvedOrder ? (
                        <span className="rounded-full bg-emerald-400/20 px-1.5 py-0.5 font-bold text-emerald-300">
                          {isAr ? "تم الاعتماد ✓" : "Approved ✓"}
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setUserInteracted(true);
                            setApprovedOrder(true);
                          }}
                          className="cursor-pointer rounded-full bg-[#1250C2] px-2 py-0.5 font-bold text-white hover:bg-[#38BDF8] hover:text-[#041026]"
                        >
                          {isAr ? "اعتماد ✓" : "Approve ✓"}
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                <div className="rounded-md bg-emerald-400/10 px-2 py-1 text-center text-[8.5px] font-bold text-emerald-300">
                  {isAr ? "✓ CRM + بوابات الدفع متصلة" : "✓ CRM & Payments Synced"}
                </div>
              </div>
            </motion.div>
          )}

          {tab === "store" && (
            <motion.div
              key="store"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="flex h-full flex-col justify-between rounded-lg border border-white/15 bg-gradient-to-br from-[#F8FAFF] to-[#EBF2FD] p-2.5 text-[#071F49]"
            >
              {/* Mini Store Header with Live Cart */}
              <div className="flex items-center justify-between border-b border-[#071F49]/10 pb-1.5">
                <div className="flex items-center gap-1.5">
                  <ShoppingBag className="h-3.5 w-3.5 text-[#1250C2]" />
                  <span className="text-[10.5px] font-black">
                    {isAr ? "متجر إلكتروني تفاعلي فاخر" : "Luxury E-Commerce Store"}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#071F49] px-2.5 py-0.5 font-mono text-[9.5px] font-bold text-white">
                  <span>{isAr ? "السلة:" : "Cart:"} {cartCount}</span>
                  <span className="text-[#7DD3FC]">${cartTotal}</span>
                </span>
              </div>

              {/* Clickable Product Cards */}
              <div className="grid grid-cols-3 gap-2 py-2">
                {storeItems.map((item) => (
                  <div
                    key={item.name}
                    className="flex flex-col justify-between rounded-xl border border-[#071F49]/12 bg-white p-2 shadow-2xs"
                  >
                    <div>
                      <span className="inline-block rounded bg-[#1250C2]/10 px-1.5 py-0.5 text-[7.5px] font-bold text-[#1250C2]">
                        {item.tag}
                      </span>
                      <div className="mt-1.5 text-[9.5px] font-extrabold leading-tight text-[#071F49]">
                        {item.name}
                      </div>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="font-mono text-[10px] font-black text-[#071F49]">
                        ${item.price}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setUserInteracted(true);
                          setCartCount((c) => c + 1);
                          setCartTotal((t) => t + item.price);
                        }}
                        className="cursor-pointer rounded-md bg-[#1250C2] px-1.5 py-0.5 text-[8.5px] font-bold text-white hover:bg-[#071F49]"
                      >
                        {isAr ? "+ أضف" : "+ Add"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Checkout Conversion Bar */}
              <div className="flex items-center justify-between rounded-lg bg-[#071F49] px-3 py-1.5 text-[9px] text-white">
                <span className="text-[#B4CCF5]">
                  {isAr ? "دفع فوري: Apple Pay • Visa • مدى" : "Instant Checkout: Apple Pay • Visa"}
                </span>
                <span className="font-bold text-emerald-300">
                  {isAr ? "تحويل +4.9% ↑" : "+4.9% Conv. ↑"}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ============================================================================
   2. DIGITAL MARKETING — LIVE AD CAMPAIGNS & INTERACTIVE ROAS LAB
============================================================================ */
type AdChannel = "meta" | "google" | "tiktok";

function DigitalMarketingStage({
  locale,
  reducedMotion,
}: {
  locale: "ar" | "en";
  reducedMotion: boolean;
}) {
  const isAr = locale === "ar";
  const [channel, setChannel] = useState<AdChannel>("meta");
  const [scaled, setScaled] = useState(false);

  const channels: Record<
    AdChannel,
    { label: string; roas: string; leads: string; ctr: string; rev: string; bars: number[] }
  > = {
    meta: {
      label: "Meta Ads",
      roas: scaled ? "5.4x" : "4.8x",
      leads: scaled ? "1,690" : "1,420",
      ctr: "3.9%",
      rev: scaled ? "$94K" : "$78K",
      bars: [42, 58, 66, 80, 96],
    },
    google: {
      label: "Google Ads",
      roas: scaled ? "6.1x" : "5.5x",
      leads: scaled ? "1,120" : "940",
      ctr: "5.4%",
      rev: scaled ? "$118K" : "$98K",
      bars: [50, 64, 72, 86, 100],
    },
    tiktok: {
      label: "TikTok Ads",
      roas: scaled ? "4.9x" : "4.3x",
      leads: scaled ? "2,340" : "1,980",
      ctr: "4.8%",
      rev: scaled ? "$82K" : "$69K",
      bars: [36, 54, 70, 84, 94],
    },
  };

  const d = channels[channel];

  return (
    <div className="space-y-2.5 rounded-xl border border-[#38BDF8]/25 bg-[#051026] p-3">
      {/* Platform Tabs + Scale Trigger */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1 rounded-lg bg-[#0A1C40] p-0.5">
          {(["meta", "google", "tiktok"] as const).map((ch) => (
            <button
              key={ch}
              type="button"
              onClick={() => {
                setChannel(ch);
                setScaled(false);
              }}
              className={`cursor-pointer rounded-md px-2.5 py-1 text-[10px] font-bold transition ${
                channel === ch
                  ? "bg-[#1250C2] text-white"
                  : "text-[#9AB8E8] hover:text-white"
              }`}
            >
              {channels[ch].label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setScaled((s) => !s)}
          className={`cursor-pointer rounded-full px-2.5 py-1 text-[10px] font-extrabold transition ${
            scaled
              ? "bg-emerald-400 text-[#041026]"
              : "bg-[#1250C2]/40 text-[#7DD3FC] hover:bg-[#1250C2] hover:text-white"
          }`}
        >
          {scaled
            ? isAr
              ? "تم التوسيع +20% ⚡"
              : "Scaled +20% ⚡"
            : isAr
              ? "تسريع الحملة ⚡"
              : "Boost ROAS ⚡"}
        </button>
      </div>

      {/* 4 Live Animated KPI Tiles */}
      <div className="grid grid-cols-4 gap-2">
        {[
          { k: "ROAS", v: d.roas, hi: true },
          { k: isAr ? "المبيعات" : "Revenue", v: d.rev, hi: false },
          { k: isAr ? "عملاء مؤهلون" : "Leads", v: d.leads, hi: false },
          { k: "CTR", v: d.ctr, hi: false },
        ].map((kpi) => (
          <div
            key={kpi.k}
            className={`rounded-lg border p-2 text-center ${
              kpi.hi
                ? "border-emerald-400/40 bg-emerald-400/10"
                : "border-white/10 bg-[#0A1C40]"
            }`}
          >
            <div className="text-[8.5px] text-[#9AB8E8]">{kpi.k}</div>
            <div
              className={`mt-0.5 font-mono text-sm font-black ${
                kpi.hi ? "text-emerald-300" : "text-white"
              }`}
            >
              {kpi.v}
            </div>
          </div>
        ))}
      </div>

      {/* Campaign Growth Chart + Live Active Ad Card */}
      <div className="grid grid-cols-12 gap-2">
        <div className="col-span-7 rounded-lg border border-white/10 bg-[#0A1C40] p-2.5">
          <div className="mb-1.5 flex items-center justify-between text-[9px]">
            <span className="font-bold text-white">
              {isAr ? "تصاعد العائد الأسبوعي" : "Weekly ROAS Lift"}
            </span>
            <span className="font-bold text-emerald-300">CAPI Active ●</span>
          </div>
          <div className="flex h-[74px] items-end gap-1.5">
            {d.bars.map((pct, i) => (
              <motion.div
                key={`${channel}-${i}`}
                initial={reducedMotion ? false : { height: "15%" }}
                animate={{ height: `${pct}%` }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: EASE_OUT }}
                className={`flex-1 rounded-t ${
                  i >= 3
                    ? "bg-gradient-to-t from-[#1250C2] to-[#38BDF8]"
                    : "bg-white/20"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="col-span-5 flex flex-col justify-between rounded-lg border border-emerald-400/30 bg-gradient-to-br from-[#0D2452] to-[#0A1C40] p-2.5">
          <div className="flex items-center justify-between text-[8.5px]">
            <span className="font-extrabold text-emerald-300">
              {isAr ? "الإعلان الرابح ★" : "Winning Ad ★"}
            </span>
            <Target className="h-3 w-3 text-[#38BDF8]" />
          </div>
          <div className="my-1.5 text-[10px] font-bold leading-snug text-white">
            {isAr ? "حملة إعادة الاستهداف الذكية + فيديو تحويل" : "Retargeting Funnel + UGC Video"}
          </div>
          <div className="rounded bg-emerald-400/15 px-2 py-1 text-center font-mono text-[9px] font-extrabold text-emerald-300">
            CPL -38% • {d.roas}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   3. PRODUCT DESIGN — LIVE INTERACTIVE FIGMA UI/UX STUDIO
============================================================================ */
type ThemeKey = "royal" | "pearl" | "obsidian";

function ProductDesignStage({ locale }: { locale: "ar" | "en" }) {
  const isAr = locale === "ar";
  const [theme, setTheme] = useState<ThemeKey>("royal");
  const [guides, setGuides] = useState(true);

  const palette: Record<
    ThemeKey,
    { label: string; bg: string; text: string; muted: string; btn: string; swatch: string }
  > = {
    royal: {
      label: isAr ? "ملكي كحلي" : "Royal",
      bg: "from-[#071F49] via-[#0E3173] to-[#06183A] border-sky-400/50",
      text: "text-white",
      muted: "text-[#B4CCF5]",
      btn: "bg-gradient-to-r from-[#2563EB] to-[#38BDF8] text-white",
      swatch: "#1250C2",
    },
    pearl: {
      label: isAr ? "لؤلؤي" : "Pearl",
      bg: "from-[#FFFFFF] via-[#F4F8FF] to-[#E6EFFC] border-[#1250C2]/40",
      text: "text-[#071F49]",
      muted: "text-[#3B5988]",
      btn: "bg-[#071F49] text-white",
      swatch: "#F4F8FF",
    },
    obsidian: {
      label: isAr ? "أوبسيديان" : "Dark",
      bg: "from-[#090D16] via-[#111827] to-[#0B1220] border-sky-400/40",
      text: "text-slate-50",
      muted: "text-slate-300",
      btn: "bg-sky-300 text-[#041026]",
      swatch: "#111827",
    },
  };

  const p = palette[theme];

  return (
    <div className="space-y-2.5 rounded-xl border border-[#38BDF8]/25 bg-[#051026] p-3">
      {/* Figma Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1">
          {(["royal", "pearl", "obsidian"] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setTheme(k)}
              className={`flex cursor-pointer items-center gap-1 rounded-md border px-2 py-1 text-[10px] font-bold transition ${
                theme === k
                  ? "border-[#38BDF8] bg-[#1250C2] text-white"
                  : "border-white/10 bg-[#0A1C40] text-[#9AB8E8]"
              }`}
            >
              <span
                className="h-2.5 w-2.5 rounded-full border border-white/40"
                style={{ backgroundColor: palette[k].swatch }}
              />
              <span>{palette[k].label}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setGuides((g) => !g)}
          className={`flex cursor-pointer items-center gap-1 rounded-md border px-2 py-1 text-[9.5px] font-bold ${
            guides
              ? "border-rose-400/50 bg-rose-500/20 text-rose-200"
              : "border-white/10 bg-[#0A1C40] text-[#9AB8E8]"
          }`}
        >
          <Ruler className="h-3 w-3" />
          <span>{isAr ? "خطوط Figma" : "Guides"}</span>
        </button>
      </div>

      {/* Live Artboard */}
      <div className="relative rounded-xl border border-white/10 bg-[#040C1D] p-3.5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage: "radial-gradient(#60A5FA 1px, transparent 1px)",
            backgroundSize: "14px 14px",
          }}
        />
        <div
          className={`relative z-10 rounded-xl border bg-gradient-to-br p-3 transition-all duration-300 ${p.bg}`}
        >
          {guides && (
            <>
              <span className="absolute -top-1 -left-1 h-2 w-2 border border-sky-400 bg-white" />
              <span className="absolute -top-1 -right-1 h-2 w-2 border border-sky-400 bg-white" />
              <span className="absolute -bottom-1 -left-1 h-2 w-2 border border-sky-400 bg-white" />
              <span className="absolute -bottom-1 -right-1 h-2 w-2 border border-sky-400 bg-white" />
              <span
                dir="ltr"
                className="absolute -top-5 left-2 rounded bg-sky-500 px-1.5 py-0.5 font-mono text-[8px] font-bold text-white"
              >
                Figma System • Grid 8pt • AAA
              </span>
            </>
          )}

          <div className="grid items-center gap-3 sm:grid-cols-12">
            <div className="sm:col-span-7">
              <div className="text-[9px] font-bold text-[#38BDF8]">
                {isAr ? "هوية بصرية وواجهة UI/UX" : "UI/UX & Brand System"}
              </div>
              <h4 className={`mt-1 text-xs font-black leading-snug ${p.text}`}>
                {isAr
                  ? "تصميم يرفع قيمة مشروعك ويضاعف تحويل العملاء"
                  : "Executive interface crafted for instant authority"}
              </h4>
              <div className="mt-2 flex items-center gap-2">
                <span className={`rounded-full px-3 py-1 text-[9.5px] font-extrabold ${p.btn}`}>
                  {isAr ? "اطلب تصميمك" : "Launch UI"}
                </span>
                {guides && (
                  <span className="rounded bg-rose-500/20 px-1.5 py-0.5 font-mono text-[8.5px] font-bold text-rose-300">
                    16px
                  </span>
                )}
              </div>
            </div>

            <div className="rounded-lg border border-white/15 bg-black/20 p-2.5 sm:col-span-5">
              <div className="flex items-center justify-between text-[9px]">
                <span className={p.muted}>{isAr ? "رفع التحويل" : "UX Lift"}</span>
                <span className="font-mono text-xs font-black text-emerald-400">+64%</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/15">
                <div className="h-full w-[94%] rounded-full bg-gradient-to-r from-[#38BDF8] to-emerald-400" />
              </div>
              <div className="mt-1.5 flex justify-between text-[8px] text-[#9AB8E8]">
                <span>WCAG AAA</span>
                <span>96% Trust</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   4. BUSINESS GROWTH — LIVE SECTOR TRAJECTORY & CONVERSION FUNNEL
============================================================================ */
function BusinessGrowthStage({
  locale,
  reducedMotion,
}: {
  locale: "ar" | "en";
  reducedMotion: boolean;
}) {
  const isAr = locale === "ar";
  const [sector, setSector] = useState<"re" | "b2b">("re");

  const funnel =
    sector === "re"
      ? [
          { t: isAr ? "الوصول المستهدف" : "Targeted Reach", n: "420K", w: 100 },
          { t: isAr ? "عملاء مؤهلون SQL" : "Qualified Leads", n: "1,420", w: 62 },
          { t: isAr ? "عقود ومبيعات مغلقة" : "Closed Deals", n: "64", w: 34 },
        ]
      : [
          { t: isAr ? "صنّاع القرار C-Suite" : "C-Suite Reach", n: "185K", w: 100 },
          { t: isAr ? "اجتماعات مبيعات" : "Discovery Calls", n: "148", w: 58 },
          { t: isAr ? "شراكات وعقود B2B" : "Signed Retainers", n: "36", w: 32 },
        ];

  return (
    <div className="space-y-2.5 rounded-xl border border-[#38BDF8]/25 bg-[#051026] p-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex gap-1 rounded-lg bg-[#0A1C40] p-0.5">
          <button
            type="button"
            onClick={() => setSector("re")}
            className={`cursor-pointer rounded-md px-2.5 py-1 text-[10px] font-bold ${
              sector === "re" ? "bg-[#1250C2] text-white" : "text-[#9AB8E8]"
            }`}
          >
            {isAr ? "التسويق العقاري" : "Real Estate"}
          </button>
          <button
            type="button"
            onClick={() => setSector("b2b")}
            className={`cursor-pointer rounded-md px-2.5 py-1 text-[10px] font-bold ${
              sector === "b2b" ? "bg-[#1250C2] text-white" : "text-[#9AB8E8]"
            }`}
          >
            {isAr ? "شركات B2B" : "B2B Scale"}
          </button>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400/15 px-2.5 py-0.5 font-mono text-[10px] font-black text-emerald-300">
          <TrendingUp className="h-3 w-3" />
          {sector === "re" ? "+184% Growth" : "+210% ARR"}
        </span>
      </div>

      <div className="grid grid-cols-12 gap-2.5">
        {/* Glowing SVG Trajectory */}
        <div className="col-span-6 rounded-lg border border-white/10 bg-[#0A1C40] p-2.5">
          <div className="mb-1 text-[9px] font-bold text-[#CBE0FF]">
            {isAr ? "منحنى التوسّع والربحية" : "Revenue Scale Curve"}
          </div>
          <svg viewBox="0 0 200 84" className="h-[92px] w-full overflow-visible">
            <defs>
              <linearGradient id="heroGrowthFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#1250C2" stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <path
              d="M 8 72 L 54 58 L 100 42 L 146 24 L 192 8 L 192 80 L 8 80 Z"
              fill="url(#heroGrowthFill)"
            />
            <motion.path
              key={sector}
              d="M 8 72 L 54 58 L 100 42 L 146 24 L 192 8"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="3"
              strokeLinecap="round"
              initial={reducedMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.9, ease: EASE_OUT }}
            />
            <circle cx="192" cy="8" r="4.5" fill="#34D399" stroke="#051026" strokeWidth="1.5" />
          </svg>
        </div>

        {/* Animated Funnel Bars */}
        <div className="col-span-6 flex flex-col justify-between rounded-lg border border-white/10 bg-[#0A1C40] p-2.5">
          <div className="text-[9px] font-bold text-white">
            {isAr ? "مسار المبيعات الحي" : "Live Sales Funnel"}
          </div>
          <div className="space-y-2">
            {funnel.map((st, idx) => (
              <div key={st.t}>
                <div className="mb-0.5 flex justify-between text-[9px]">
                  <span className="text-[#B4CCF5]">{st.t}</span>
                  <span className="font-mono font-extrabold text-white">{st.n}</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    key={`${sector}-${idx}`}
                    initial={reducedMotion ? false : { width: 0 }}
                    animate={{ width: `${st.w}%` }}
                    transition={{ duration: 0.5, delay: idx * 0.08 }}
                    className="h-full rounded-full bg-gradient-to-r from-[#1250C2] to-[#38BDF8]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   5. AI & AUTOMATION — LIVE AI AGENT CHAT + WORKFLOW PIPELINE
============================================================================ */
function AiAutomationStage({
  locale,
  reducedMotion,
}: {
  locale: "ar" | "en";
  reducedMotion: boolean;
}) {
  const isAr = locale === "ar";
  const [step, setStep] = useState(reducedMotion ? 4 : 1);
  const [run, setRun] = useState(1);

  useEffect(() => {
    if (reducedMotion) return;
    const t1 = window.setTimeout(() => setStep(2), 650);
    const t2 = window.setTimeout(() => setStep(3), 1400);
    const t3 = window.setTimeout(() => setStep(4), 2100);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [run, reducedMotion]);

  const nodes = [
    { idx: 1, icon: MessageSquare, label: isAr ? "رسالة العميل" : "Inbound Lead" },
    { idx: 2, icon: Bot, label: isAr ? "رد AI فوري 0.8s" : "AI Reply 0.8s" },
    { idx: 3, icon: Database, label: isAr ? "تسجيل CRM" : "CRM Sync 96%" },
    { idx: 4, icon: CalendarCheck2, label: isAr ? "حجز تلقائي ✓" : "Booked ✓" },
  ];

  return (
    <div className="grid grid-cols-12 gap-2.5 rounded-xl border border-[#38BDF8]/25 bg-[#051026] p-3">
      {/* Live AI Chat */}
      <div className="col-span-7 flex flex-col justify-between rounded-lg border border-white/10 bg-[#0A1C40] p-2.5">
        <div className="mb-1.5 flex items-center justify-between text-[9.5px]">
          <span className="flex items-center gap-1 font-bold text-white">
            <Cpu className="h-3 w-3 text-[#38BDF8]" />
            {isAr ? "وكيل AI — 24/7" : "AI Agent — 24/7"}
          </span>
          <button
            type="button"
            onClick={() => {
              setStep(1);
              setRun((r) => r + 1);
            }}
            className="flex cursor-pointer items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[8.5px] font-bold text-[#7DD3FC] hover:bg-[#1250C2] hover:text-white"
          >
            <Play className="h-2.5 w-2.5" />
            {isAr ? "إعادة" : "Replay"}
          </button>
        </div>

        <div className="space-y-1.5 text-[9.5px]">
          {step >= 1 && (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-[92%] rounded-lg bg-white/10 px-2.5 py-1.5 text-white"
            >
              {isAr
                ? "أريد موقعًا وحملات إعلانية لشركتنا هذا الشهر."
                : "Need a corporate site & ad campaign this month."}
            </motion.div>
          )}
          {step >= 2 && (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="ms-auto max-w-[92%] rounded-lg bg-gradient-to-r from-[#1250C2] to-[#2563EB] px-2.5 py-1.5 text-white"
            >
              {isAr
                ? "أهلًا بك! تم تأهيل طلبك وحجز مكالمة غدًا 5م."
                : "Welcome! Qualified & booked discovery call tomorrow 5 PM."}
            </motion.div>
          )}
          {step >= 4 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center gap-1.5 rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-1.5 font-bold text-emerald-200"
            >
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
              <span>{isAr ? "تمت الأتمتة وحفظ الصفقة في CRM ✓" : "Deal synced to CRM & calendar ✓"}</span>
            </motion.div>
          )}
        </div>
      </div>

      {/* Synchronized Pipeline */}
      <div className="col-span-5 flex flex-col justify-between space-y-1.5">
        {nodes.map((n) => {
          const Icon = n.icon;
          const active = step >= n.idx;
          return (
            <div
              key={n.idx}
              className={`flex items-center justify-between rounded-lg border px-2 py-1.5 text-[9.5px] font-bold transition-all ${
                active
                  ? "border-[#38BDF8]/60 bg-[#1250C2]/30 text-white shadow-[0_0_14px_-4px_rgba(56,189,248,0.6)]"
                  : "border-white/8 bg-[#0A1C40]/60 text-[#6F8DBB]"
              }`}
            >
              <span className="flex items-center gap-1.5">
                <Icon className="h-3 w-3 text-[#38BDF8]" />
                <span>{n.label}</span>
              </span>
              {active && <Check className="h-3 w-3 text-emerald-400" />}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================================
   6. STRATEGIC PLANNING & LEADERSHIP — EXECUTIVE RADAR + Q1-Q4 BOARDROOM
============================================================================ */
function StrategicPlanningStage({ locale }: { locale: "ar" | "en" }) {
  const isAr = locale === "ar";
  const [quarter, setQuarter] = useState<number>(3);
  const [aligned, setAligned] = useState<boolean>(true);

  const quarters = [
    {
      q: "Q1",
      title: { ar: "التشخيص والتموضع", en: "Positioning Audit" },
      kpi: isAr ? "خطة سوقية + إعادة هيكلة" : "Market Blueprint",
      progress: 100,
    },
    {
      q: "Q2",
      title: { ar: "بناء المنظومة والفرق", en: "Systems & Teams" },
      kpi: isAr ? "مضاعفة كفاءة الفريق" : "Team Velocity 2.4x",
      progress: 100,
    },
    {
      q: "Q3",
      title: { ar: "التوسّع والمبيعات", en: "Revenue Expansion" },
      kpi: isAr ? "نمو حصة السوق +38%" : "+38% Market Share",
      progress: 92,
    },
    {
      q: "Q4",
      title: { ar: "القيادة والاستدامة", en: "Executive Scale" },
      kpi: isAr ? "عائد استثماري 6.4x" : "6.4x Blended ROI",
      progress: 96,
    },
  ];

  const axes = [
    { ar: "الرؤية", en: "Vision", v: aligned ? 96 : 46 },
    { ar: "السوق", en: "Market", v: aligned ? 92 : 42 },
    { ar: "المنتج", en: "Product", v: aligned ? 95 : 50 },
    { ar: "المبيعات", en: "Sales", v: aligned ? 94 : 40 },
    { ar: "الفريق", en: "Team", v: aligned ? 91 : 48 },
    { ar: "العائد", en: "ROI", v: aligned ? 97 : 44 },
  ];

  const cx = 86;
  const cy = 76;
  const maxR = 52;
  const toXY = (idx: number, val: number) => {
    const a = (Math.PI * 2 * idx) / 6 - Math.PI / 2;
    const r = (val / 100) * maxR;
    return {
      x: Number((cx + r * Math.cos(a)).toFixed(1)),
      y: Number((cy + r * Math.sin(a)).toFixed(1)),
    };
  };
  const coords = axes.map((ax, i) => toXY(i, ax.v));
  const poly = coords.map((pt) => `${pt.x},${pt.y}`).join(" ");

  return (
    <div className="grid grid-cols-12 gap-2.5 rounded-xl border border-[#38BDF8]/25 bg-[#051026] p-3">
      {/* Executive Alignment Radar */}
      <div className="col-span-5 flex flex-col items-center justify-between rounded-lg border border-white/10 bg-[#0A1C40] p-2">
        <div className="flex w-full items-center justify-between text-[9px]">
          <span className="flex items-center gap-1 font-bold text-white">
            <Compass className="h-3 w-3 text-[#38BDF8]" />
            {isAr ? "مؤشر القيادة" : "Alignment"}
          </span>
          <button
            type="button"
            onClick={() => setAligned((a) => !a)}
            className={`cursor-pointer rounded-full px-2 py-0.5 font-mono text-[8.5px] font-black ${
              aligned
                ? "bg-emerald-400/20 text-emerald-300"
                : "bg-amber-400/20 text-amber-300"
            }`}
          >
            {aligned ? "94% ★" : "45%"}
          </button>
        </div>

        <svg viewBox="0 0 172 152" className="h-[132px] w-full overflow-visible">
          {[33, 66, 100].map((r) => (
            <polygon
              key={r}
              points={axes.map((_, i) => `${toXY(i, r).x},${toXY(i, r).y}`).join(" ")}
              fill="none"
              stroke="rgba(255,255,255,0.12)"
            />
          ))}
          <motion.g
            key={aligned ? "on" : "off"}
            initial={{ opacity: 0.4, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 220, damping: 18 }}
            style={{ transformOrigin: `${cx}px ${cy}px` }}
          >
            <polygon
              points={poly}
              fill={aligned ? "rgba(56,189,248,0.36)" : "rgba(251,191,36,0.28)"}
              stroke={aligned ? "#38BDF8" : "#FBBF24"}
              strokeWidth="2.2"
            />
            {coords.map((pt, i) => (
              <circle
                key={i}
                cx={pt.x}
                cy={pt.y}
                r="3"
                fill={aligned ? "#34D399" : "#FBBF24"}
              />
            ))}
          </motion.g>
          {axes.map((ax, i) => {
            const a = (Math.PI * 2 * i) / 6 - Math.PI / 2;
            const lx = cx + (maxR + 16) * Math.cos(a);
            const ly = cy + (maxR + 12) * Math.sin(a);
            return (
              <text
                key={ax.en}
                x={lx}
                y={ly}
                textAnchor="middle"
                fill="#CBE0FF"
                fontSize="8"
                fontWeight="700"
              >
                {isAr ? ax.ar : ax.en}
              </text>
            );
          })}
        </svg>
      </div>

      {/* Interactive Q1–Q4 Executive Roadmap */}
      <div className="col-span-7 flex flex-col justify-between space-y-2">
        <div className="grid grid-cols-2 gap-1.5">
          {quarters.map((item, idx) => (
            <button
              key={item.q}
              type="button"
              onClick={() => setQuarter(idx)}
              className={`cursor-pointer rounded-lg border p-2 text-start transition ${
                quarter === idx
                  ? "border-[#38BDF8] bg-[#1250C2]/40 text-white"
                  : "border-white/10 bg-[#0A1C40] text-[#9AB8E8] hover:border-white/25"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9.5px] font-black text-[#38BDF8]">
                  {item.q}
                </span>
                <span className="font-mono text-[8.5px] font-bold text-emerald-300">
                  {item.progress}%
                </span>
              </div>
              <div className="mt-0.5 text-[10px] font-extrabold text-white">
                {item.title[locale]}
              </div>
            </button>
          ))}
        </div>

        <div className="flex items-center justify-between rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-2">
          <div>
            <div className="text-[9px] font-bold text-emerald-200">
              {quarters[quarter].q} • {quarters[quarter].title[locale]}
            </div>
            <div className="text-[10.5px] font-black text-white">
              {quarters[quarter].kpi}
            </div>
          </div>
          <BarChart3 className="h-4 w-4 text-emerald-300" />
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   MAIN FLOATING INTERACTIVE SHOWCASE CARD (OPENS RIGHT INSIDE THE HERO!)
============================================================================ */
export function HeroExperiencePreview({
  discipline,
  locale,
  reducedMotion,
  onClose,
}: HeroExperiencePreviewProps) {
  const dir = locale === "ar" ? "rtl" : "ltr";
  const ActionArrow = locale === "ar" ? ArrowLeft : ArrowRight;

  const renderInteractiveStage = () => {
    switch (discipline.id) {
      case "software-engineering":
        return <SoftwareInteractiveStage locale={locale} reducedMotion={reducedMotion} />;
      case "digital-marketing":
        return <DigitalMarketingStage locale={locale} reducedMotion={reducedMotion} />;
      case "product-design":
        return <ProductDesignStage locale={locale} />;
      case "business-growth":
        return <BusinessGrowthStage locale={locale} reducedMotion={reducedMotion} />;
      case "ai-automation":
        return <AiAutomationStage locale={locale} reducedMotion={reducedMotion} />;
      case "strategic-planning":
        return <StrategicPlanningStage locale={locale} />;
    }
  };

  return (
    <div
      dir={dir}
      data-hero-ui="preview-card"
      data-hero-preview-id={discipline.id}
      className="overflow-hidden rounded-2xl border border-[#38BDF8]/35 bg-gradient-to-br from-[#071B3E]/98 via-[#061533]/98 to-[#040E24]/98 p-3 text-white shadow-[0_28px_72px_-16px_rgba(3,12,35,0.85)] backdrop-blur-2xl sm:p-3.5"
    >
      {/* Sleek Dark-Sapphire Header */}
      <div className="mb-2.5 flex items-center justify-between gap-2 border-b border-white/10 pb-2">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[9.5px] font-extrabold text-[#7DD3FC]">
            <Activity className="h-3 w-3 text-[#38BDF8]" />
            <span>{locale === "ar" ? "معاينة تفاعلية حية" : "LIVE INTERACTIVE"}</span>
            <span className="text-white/30">•</span>
            <span className="truncate text-[#9AB8E8]">
              {locale === "ar" ? discipline.categoryTag.ar : discipline.categoryTag.en}
            </span>
          </div>
          <h2 className="mt-0.5 truncate text-xs font-black text-white sm:text-sm">
            {locale === "ar" ? discipline.title.ar : discipline.title.en}
          </h2>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <Link
            href={discipline.href}
            data-hero-preview-explore="true"
            className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#1250C2] via-[#2563EB] to-[#0EA5E9] px-3 py-1.5 text-[10px] font-extrabold text-white shadow-sm transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            <span>{locale === "ar" ? "استكشف التخصص" : "Explore"}</span>
            <ActionArrow aria-hidden="true" className="h-3 w-3" />
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label={locale === "ar" ? "إغلاق المعاينة" : "Close Preview"}
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Live Interactive Mini-Page Stage */}
      {renderInteractiveStage()}
    </div>
  );
}
