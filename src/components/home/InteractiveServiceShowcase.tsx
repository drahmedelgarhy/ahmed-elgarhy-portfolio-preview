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
  Code2,
  Compass,
  Cpu,
  Database,
  Globe,
  Layers,
  LayoutDashboard,
  MessageSquare,
  Monitor,
  Play,
  RefreshCw,
  Ruler,
  Settings,
  ShieldCheck,
  Sliders,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  X,
  Zap,
} from "lucide-react";
import {
  UPGRADED_HERO_SERVICES,
  type HeroServiceId,
  type UpgradedHeroService,
} from "@/data/hero-services";

/* ============================================================================
   1. SOFTWARE ENGINEERING — LIVE INTERACTIVE WEBSITE + ADMIN CONTROL PANEL
============================================================================ */
type SoftMode = "site" | "admin" | "code";
type SitePage = "home" | "services" | "pricing";
type AdminTab = "overview" | "orders" | "clients" | "settings";

interface SimOrder {
  id: string;
  clientAr: string;
  clientEn: string;
  planAr: string;
  planEn: string;
  amount: number;
  status: "completed" | "pending";
}

function SoftwareLiveDemo({ locale }: { locale: "ar" | "en" }) {
  const isAr = locale === "ar";
  const [mode, setMode] = useState<SoftMode>("admin");
  const [sitePage, setSitePage] = useState<SitePage>("home");
  const [siteDevice, setSiteDevice] = useState<"desktop" | "mobile">("desktop");
  const [adminTab, setAdminTab] = useState<AdminTab>("overview");
  const [selectedMonth, setSelectedMonth] = useState<number>(5);
  const [unreadOrders, setUnreadOrders] = useState<number>(2);
  const [siteToast, setSiteToast] = useState<string | null>(null);
  const [speedRunKey, setSpeedRunKey] = useState<number>(1);
  const [orders, setOrders] = useState<SimOrder[]>([
    {
      id: "#AE-409",
      clientAr: "مجموعة النخيل العقارية",
      clientEn: "Al-Nakheel Real Estate",
      planAr: "منصة عقارية + CRM",
      planEn: "Real Estate Portal + CRM",
      amount: 14500,
      status: "completed",
    },
    {
      id: "#AE-410",
      clientAr: "شركة أفق للاستثمار",
      clientEn: "Ofoq Investments",
      planAr: "بوابة مستثمرين SaaS",
      planEn: "Investor SaaS Portal",
      amount: 19200,
      status: "pending",
    },
    {
      id: "#AE-411",
      clientAr: "أكاديمية الرواد",
      clientEn: "Pioneers Academy",
      planAr: "منصة تعليمية متكاملة",
      planEn: "Full LMS Platform",
      amount: 9800,
      status: "completed",
    },
  ]);
  const [sysSwitches, setSysSwitches] = useState({
    payments: true,
    cloudApi: true,
    backups: true,
    waf: true,
  });

  const revenueMonths = [
    { label: isAr ? "يناير" : "Jan", val: 62, rev: "$64K" },
    { label: isAr ? "فبراير" : "Feb", val: 74, rev: "$82K" },
    { label: isAr ? "مارس" : "Mar", val: 68, rev: "$78K" },
    { label: isAr ? "أبريل" : "Apr", val: 85, rev: "$112K" },
    { label: isAr ? "مايو" : "May", val: 92, rev: "$134K" },
    { label: isAr ? "يونيو" : "Jun", val: 100, rev: "$158K" },
  ];

  const totalRevenue =
    124500 +
    orders.reduce((sum, o) => sum + (o.status === "completed" ? o.amount : 0), 0);

  const handleSubmitQuoteFromSite = () => {
    const newId = `#AE-${412 + orders.length}`;
    setOrders((prev) => [
      {
        id: newId,
        clientAr: "عميل جديد من الموقع الحي",
        clientEn: "New Live Website Lead",
        planAr: "موقع تنفيذي + لوحة إدارة",
        planEn: "Executive Site + Admin",
        amount: 12500,
        status: "pending",
      },
      ...prev,
    ]);
    setUnreadOrders((n) => n + 1);
    setSiteToast(
      isAr
        ? `تم إرسال الطلب ${newId} مباشرة إلى لوحة التحكم!`
        : `Order ${newId} pushed straight to the Admin Panel!`
    );
    window.setTimeout(() => setSiteToast(null), 3200);
  };

  const approveOrder = (id: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status: "completed" } : o))
    );
    setUnreadOrders((n) => Math.max(0, n - 1));
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[#38BDF8]/25 bg-[#06132B] shadow-[0_24px_60px_-20px_rgba(2,10,30,0.9)]">
      {/* Realistic macOS Browser Chrome + Interactive Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#0A1D42]/95 px-3.5 py-2.5">
        <div dir="ltr" className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
          <div className="ms-2 hidden items-center gap-1.5 rounded-md border border-white/10 bg-[#051025] px-2.5 py-1 text-[10px] font-mono text-[#9EC2FA] sm:flex">
            <ShieldCheck className="h-3 w-3 text-emerald-400" />
            <span>
              {mode === "site"
                ? "https://luxury-client.ahmedelgarhy.com"
                : mode === "admin"
                  ? "https://admin.ahmedelgarhy.com/dashboard"
                  : "nextjs-edge-runtime • 99/100"}
            </span>
          </div>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-[#051025] p-1">
          <button
            type="button"
            onClick={() => setMode("admin")}
            className={`relative flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition ${
              mode === "admin"
                ? "bg-[#1250C2] text-white shadow-sm"
                : "text-[#9AB8E8] hover:text-white"
            }`}
          >
            <LayoutDashboard className="h-3.5 w-3.5" />
            <span>{isAr ? "لوحة التحكم" : "Admin Panel"}</span>
            {unreadOrders > 0 && (
              <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-emerald-400 px-1 text-[9px] font-extrabold text-[#041026]">
                {unreadOrders}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setMode("site")}
            className={`flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition ${
              mode === "site"
                ? "bg-[#1250C2] text-white shadow-sm"
                : "text-[#9AB8E8] hover:text-white"
            }`}
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{isAr ? "الموقع الحي" : "Live Website"}</span>
          </button>
          <button
            type="button"
            onClick={() => setMode("code")}
            className={`flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition ${
              mode === "code"
                ? "bg-[#1250C2] text-white shadow-sm"
                : "text-[#9AB8E8] hover:text-white"
            }`}
          >
            <Code2 className="h-3.5 w-3.5" />
            <span>{isAr ? "الأداء والكود" : "Code & Speed"}</span>
          </button>
        </div>
      </div>

      {/* Interactive Workspace Body */}
      <div className="min-h-[360px] p-3.5 sm:p-4">
        <AnimatePresence mode="wait">
          {mode === "admin" && (
            <motion.div
              key="admin"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="grid gap-3 md:grid-cols-12"
            >
              {/* Clickable Admin Sidebar */}
              <div className="flex flex-row gap-1.5 overflow-x-auto rounded-xl border border-white/10 bg-[#0A1B3D]/90 p-2 md:col-span-3 md:flex-col">
                {(
                  [
                    {
                      id: "overview",
                      icon: BarChart3,
                      label: isAr ? "نظرة عامة" : "Overview",
                    },
                    {
                      id: "orders",
                      icon: Layers,
                      label: isAr ? "الطلبات الحية" : "Live Orders",
                      badge: unreadOrders,
                    },
                    {
                      id: "clients",
                      icon: Users,
                      label: isAr ? "العملاء CRM" : "Clients CRM",
                    },
                    {
                      id: "settings",
                      icon: Settings,
                      label: isAr ? "إعدادات النظام" : "System Ops",
                    },
                  ] as const
                ).map((item) => {
                  const Icon = item.icon;
                  const active = adminTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setAdminTab(item.id)}
                      className={`flex shrink-0 cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-[11px] font-bold transition ${
                        active
                          ? "bg-gradient-to-r from-[#1250C2] to-[#1D63E2] text-white shadow-sm"
                          : "text-[#9AB8E8] hover:bg-white/5 hover:text-white"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Icon className="h-3.5 w-3.5" />
                        <span>{item.label}</span>
                      </span>
                      {"badge" in item && item.badge > 0 && (
                        <span className="rounded-full bg-emerald-400 px-1.5 text-[9px] font-extrabold text-[#041026]">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
                <div className="mt-auto hidden rounded-lg border border-emerald-400/20 bg-emerald-400/10 p-2.5 text-[10px] text-emerald-200 md:block">
                  <div className="flex items-center gap-1.5 font-bold">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                    <span>{isAr ? "السيرفر يعمل بكفاءة" : "Cloud Edge Active"}</span>
                  </div>
                  <div className="mt-1 font-mono text-[10px] text-emerald-300/90">
                    Uptime 99.98% • 24ms
                  </div>
                </div>
              </div>

              {/* Admin Main Content Area */}
              <div className="space-y-3 md:col-span-9">
                {adminTab === "overview" && (
                  <>
                    {/* 4 Animated KPI Cards */}
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {[
                        {
                          label: isAr ? "إجمالي الإيرادات" : "Total Revenue",
                          value: `$${totalRevenue.toLocaleString()}`,
                          delta: "+28.4%",
                        },
                        {
                          label: isAr ? "الطلبات النشطة" : "Active Orders",
                          value: `${340 + orders.length}`,
                          delta: "+14%",
                        },
                        {
                          label: isAr ? "معدل التحويل" : "Conversion",
                          value: "6.8%",
                          delta: "+1.9%",
                        },
                        {
                          label: isAr ? "زمن الاستجابة" : "API Latency",
                          value: "24ms",
                          delta: "99.98%",
                        },
                      ].map((kpi) => (
                        <div
                          key={kpi.label}
                          className="rounded-xl border border-white/10 bg-[#0B1E44]/90 p-2.5"
                        >
                          <div className="text-[10px] text-[#8FB1E6]">{kpi.label}</div>
                          <div className="mt-1 flex items-baseline justify-between gap-1">
                            <span className="font-mono text-sm font-extrabold text-white sm:text-base">
                              {kpi.value}
                            </span>
                            <span className="rounded bg-emerald-400/15 px-1.5 py-0.5 text-[9px] font-bold text-emerald-300">
                              {kpi.delta}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Interactive Revenue Bar Chart + Live Orders Quick Approve */}
                    <div className="grid gap-3 sm:grid-cols-12">
                      <div className="rounded-xl border border-white/10 bg-[#0B1E44]/85 p-3 sm:col-span-6">
                        <div className="mb-2 flex items-center justify-between">
                          <span className="text-[11px] font-bold text-white">
                            {isAr ? "نمو الإيرادات الشهري (اضغط على أي عمود)" : "Monthly Revenue (Click bars)"}
                          </span>
                          <span className="rounded-md bg-[#1250C2]/40 px-2 py-0.5 font-mono text-[10px] font-bold text-[#7DD3FC]">
                            {revenueMonths[selectedMonth].rev}
                          </span>
                        </div>
                        <div className="flex h-32 items-end gap-2 pt-3">
                          {revenueMonths.map((m, idx) => {
                            const active = selectedMonth === idx;
                            return (
                              <button
                                key={m.label}
                                type="button"
                                onClick={() => setSelectedMonth(idx)}
                                className="group flex h-full flex-1 cursor-pointer flex-col items-center justify-end gap-1.5"
                              >
                                <motion.div
                                  initial={{ height: 0 }}
                                  animate={{ height: `${m.val}%` }}
                                  transition={{ duration: 0.5, delay: idx * 0.06 }}
                                  className={`w-full rounded-t-md transition ${
                                    active
                                      ? "bg-gradient-to-t from-[#1250C2] via-[#3B82F6] to-[#38BDF8] shadow-[0_0_16px_rgba(56,189,248,0.5)]"
                                      : "bg-white/15 group-hover:bg-[#3B82F6]/60"
                                  }`}
                                />
                                <span
                                  className={`text-[9px] font-bold ${
                                    active ? "text-[#38BDF8]" : "text-[#8FB1E6]"
                                  }`}
                                >
                                  {m.label}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="rounded-xl border border-white/10 bg-[#0B1E44]/85 p-3 sm:col-span-6">
                        <div className="mb-2 flex items-center justify-between">
                          <span className="text-[11px] font-bold text-white">
                            {isAr ? "أحدث الطلبات (اضغط للاعتماد)" : "Recent Orders (Click to Approve)"}
                          </span>
                          <span className="text-[10px] text-emerald-300">LIVE ●</span>
                        </div>
                        <div className="space-y-2">
                          {orders.slice(0, 3).map((order) => (
                            <div
                              key={order.id}
                              className="flex items-center justify-between gap-2 rounded-lg border border-white/8 bg-[#071530] px-2.5 py-2"
                            >
                              <div className="min-w-0">
                                <div className="truncate text-[11px] font-bold text-white">
                                  {isAr ? order.clientAr : order.clientEn}
                                </div>
                                <div className="text-[10px] text-[#8FB1E6]">
                                  {order.id} • ${order.amount.toLocaleString()}
                                </div>
                              </div>
                              {order.status === "completed" ? (
                                <span className="shrink-0 rounded-full bg-emerald-400/15 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                                  {isAr ? "مكتمل ✓" : "Paid ✓"}
                                </span>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => approveOrder(order.id)}
                                  className="shrink-0 cursor-pointer rounded-full bg-[#1250C2] px-2.5 py-1 text-[10px] font-bold text-white transition hover:bg-[#38BDF8] hover:text-[#041026]"
                                >
                                  {isAr ? "اعتماد ✓" : "Approve ✓"}
                                </button>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {adminTab === "orders" && (
                  <div className="rounded-xl border border-white/10 bg-[#0B1E44]/85 p-3">
                    <div className="mb-2.5 flex items-center justify-between">
                      <h4 className="text-xs font-extrabold text-white">
                        {isAr ? "سجل طلبات المنصة الفوري" : "Real-Time Platform Orders"}
                      </h4>
                      <button
                        type="button"
                        onClick={() => setMode("site")}
                        className="cursor-pointer rounded-full border border-[#38BDF8]/40 bg-[#1250C2]/30 px-2.5 py-1 text-[10px] font-bold text-[#BAE6FD] hover:bg-[#1250C2]"
                      >
                        {isAr ? "+ أرسل طلبًا تجريبيًا من الموقع" : "+ Test Live Order from Site"}
                      </button>
                    </div>
                    <div className="space-y-2">
                      {orders.map((order) => (
                        <div
                          key={order.id}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#071530] px-3 py-2.5"
                        >
                          <div>
                            <div className="text-xs font-bold text-white">
                              {isAr ? order.clientAr : order.clientEn}
                            </div>
                            <div className="text-[10px] text-[#8FB1E6]">
                              {order.id} — {isAr ? order.planAr : order.planEn}
                            </div>
                          </div>
                          <div className="flex items-center gap-2.5">
                            <span className="font-mono text-xs font-extrabold text-[#7DD3FC]">
                              ${order.amount.toLocaleString()}
                            </span>
                            {order.status === "completed" ? (
                              <span className="rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
                                {isAr ? "تم التفعيل ✓" : "Active ✓"}
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => approveOrder(order.id)}
                                className="cursor-pointer rounded-full bg-amber-400 px-2.5 py-1 text-[10px] font-extrabold text-[#041026] hover:bg-emerald-400"
                              >
                                {isAr ? "تأكيد وتفعيل" : "Approve Now"}
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {adminTab === "clients" && (
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {[
                      {
                        name: isAr ? "دار التطوير العقاري" : "Dar Real Estate",
                        stage: isAr ? "تم التعاقد • VIP" : "Contract Signed • VIP",
                        value: "$38,000",
                        score: 96,
                      },
                      {
                        name: isAr ? "مجموعة الخليج الطبية" : "Gulf Medical Group",
                        stage: isAr ? "مرحلة الإطلاق" : "Launching Live",
                        value: "$24,500",
                        score: 91,
                      },
                      {
                        name: isAr ? "براند ريفا للتجارة" : "Riva E-Commerce",
                        stage: isAr ? "توسّع شهري مستمر" : "Monthly Retainer",
                        value: "$16,200",
                        score: 88,
                      },
                      {
                        name: isAr ? "أكاديمية النخبة" : "Elite Executive Hub",
                        stage: isAr ? "جاهز للربط السحابي" : "Cloud Ready",
                        value: "$19,000",
                        score: 94,
                      },
                    ].map((c) => (
                      <div
                        key={c.name}
                        className="rounded-xl border border-white/10 bg-[#0B1E44]/85 p-3"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-white">{c.name}</span>
                          <span className="font-mono text-xs font-extrabold text-emerald-300">
                            {c.value}
                          </span>
                        </div>
                        <div className="mt-1 text-[10px] text-[#9AB8E8]">{c.stage}</div>
                        <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/10">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${c.score}%` }}
                            className="h-full rounded-full bg-gradient-to-r from-[#1250C2] to-[#38BDF8]"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {adminTab === "settings" && (
                  <div className="rounded-xl border border-white/10 bg-[#0B1E44]/85 p-3.5">
                    <h4 className="mb-3 text-xs font-extrabold text-white">
                      {isAr ? "التحكم في البنية السحابية والأمان (تفاعلي)" : "Cloud Infrastructure & Security Toggles"}
                    </h4>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {(
                        [
                          {
                            key: "payments",
                            title: isAr ? "بوابات الدفع الإلكتروني" : "Stripe / Paymob Payments",
                            sub: isAr ? "تشفير PCI-DSS تلقائي" : "PCI-DSS Encrypted",
                          },
                          {
                            key: "cloudApi",
                            title: isAr ? "ربط الـ CRM و WhatsApp API" : "CRM & WhatsApp API Sync",
                            sub: isAr ? "مزامنة لحظية بالثانية" : "Real-time Webhooks",
                          },
                          {
                            key: "backups",
                            title: isAr ? "نسخ احتياطي سحابي يومي" : "Automated Daily Backups",
                            sub: isAr ? "استرجاع فوري بنقرة واحدة" : "1-Click Snapshot Restore",
                          },
                          {
                            key: "waf",
                            title: isAr ? "جدار حماية WAF & SSL" : "Enterprise WAF & SSL",
                            sub: isAr ? "حماية ضد الهجمات 24/7" : "Zero-Downtime Shield",
                          },
                        ] as const
                      ).map((sw) => {
                        const on = sysSwitches[sw.key];
                        return (
                          <button
                            key={sw.key}
                            type="button"
                            onClick={() =>
                              setSysSwitches((prev) => ({
                                ...prev,
                                [sw.key]: !prev[sw.key],
                              }))
                            }
                            className="flex cursor-pointer items-center justify-between rounded-xl border border-white/10 bg-[#071530] p-3 text-start transition hover:border-[#38BDF8]/40"
                          >
                            <div>
                              <div className="text-[11px] font-bold text-white">{sw.title}</div>
                              <div className="text-[10px] text-[#8FB1E6]">{sw.sub}</div>
                            </div>
                            <span
                              className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition ${
                                on ? "bg-emerald-400" : "bg-white/20"
                              }`}
                            >
                              <span
                                className={`h-4 w-4 rounded-full bg-white shadow transition-transform ${
                                  on
                                    ? isAr
                                      ? "-translate-x-4"
                                      : "translate-x-4"
                                    : "translate-x-0"
                                }`}
                              />
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {mode === "site" && (
            <motion.div
              key="site"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col items-center"
            >
              {/* Device Switcher Bar */}
              <div className="mb-3 flex w-full flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-[11px] text-[#9EC2FA]">
                  <Sparkles className="h-3.5 w-3.5 text-[#38BDF8]" />
                  <span>
                    {isAr
                      ? "تصفّح صفحات الموقع وجرّب إرسال طلب لترى وصوله الفوري للوحة التحكم"
                      : "Browse the live site & submit a quote to watch it hit the Admin Panel"}
                  </span>
                </div>
                <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-[#0A1B3D] p-1">
                  <button
                    type="button"
                    onClick={() => setSiteDevice("desktop")}
                    className={`flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-[10px] font-bold ${
                      siteDevice === "desktop"
                        ? "bg-[#1250C2] text-white"
                        : "text-[#8FB1E6]"
                    }`}
                  >
                    <Monitor className="h-3 w-3" />
                    <span>Desktop</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSiteDevice("mobile")}
                    className={`flex cursor-pointer items-center gap-1 rounded-md px-2 py-1 text-[10px] font-bold ${
                      siteDevice === "mobile"
                        ? "bg-[#1250C2] text-white"
                        : "text-[#8FB1E6]"
                    }`}
                  >
                    <Smartphone className="h-3 w-3" />
                    <span>Mobile</span>
                  </button>
                </div>
              </div>

              {/* Morphing Live Mini-Website Frame */}
              <motion.div
                layout
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
                className={`w-full overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#F8FAFF] via-white to-[#EAF1FD] text-[#071F49] shadow-xl ${
                  siteDevice === "mobile" ? "max-w-[300px]" : "max-w-full"
                }`}
              >
                {/* Mini-site Navbar */}
                <div className="flex items-center justify-between border-b border-[#DCE2EA] bg-white/95 px-4 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#071F49] text-[10px] font-black text-white">
                      AE
                    </span>
                    <span className="text-xs font-extrabold">ROYAL CORP</span>
                  </div>
                  <div className="flex items-center gap-1">
                    {(
                      [
                        { id: "home", label: isAr ? "الرئيسية" : "Home" },
                        { id: "services", label: isAr ? "الخدمات" : "Services" },
                        { id: "pricing", label: isAr ? "الباقات" : "Plans" },
                      ] as const
                    ).map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setSitePage(p.id)}
                        className={`cursor-pointer rounded-full px-2.5 py-1 text-[10px] font-bold transition ${
                          sitePage === p.id
                            ? "bg-[#071F49] text-white"
                            : "text-[#4D678F] hover:bg-[#EEF4FC]"
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mini-site Active Page Body */}
                <div className="p-4 sm:p-5">
                  {sitePage === "home" && (
                    <div className="grid items-center gap-4 sm:grid-cols-12">
                      <div className={siteDevice === "mobile" ? "sm:col-span-12" : "sm:col-span-7"}>
                        <span className="inline-block rounded-full bg-[#1250C2]/10 px-2.5 py-0.5 text-[10px] font-bold text-[#1250C2]">
                          {isAr ? "منصة تنفيذية سريعة • Next.js" : "Ultra-Fast Executive Platform"}
                        </span>
                        <h4 className="mt-2 text-base font-black leading-snug text-[#071F49] sm:text-lg">
                          {isAr
                            ? "واجهة فاخرة تحوّل زوارك إلى عملاء ومستثمرين بثقة فورية"
                            : "A luxury digital flagship engineered to convert investors & clients"}
                        </h4>
                        <p className="mt-1.5 text-[11px] text-[#35517C]">
                          {isAr
                            ? "سرعة تحميل أقل من 0.4 ثانية، متجاوبة بالكامل، ومربوطة مباشرة بلوحة التحكم."
                            : "Sub-0.4s load speed, responsive by design, synced directly to your Admin Panel."}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={handleSubmitQuoteFromSite}
                            className="cursor-pointer rounded-full bg-gradient-to-r from-[#071F49] to-[#1250C2] px-3.5 py-1.5 text-[11px] font-bold text-white shadow transition hover:brightness-110"
                          >
                            {isAr ? "⚡ أرسل طلب تجريبي الآن" : "⚡ Send Live Test Order"}
                          </button>
                          <button
                            type="button"
                            onClick={() => setMode("admin")}
                            className="cursor-pointer rounded-full border border-[#071F49]/20 bg-white px-3 py-1.5 text-[11px] font-bold text-[#071F49] hover:bg-[#F3F7FD]"
                          >
                            {isAr ? "افتح لوحة التحكم ←" : "Open Admin Panel →"}
                          </button>
                        </div>
                      </div>
                      {siteDevice === "desktop" && (
                        <div className="sm:col-span-5">
                          <div className="rounded-xl bg-[#071F49] p-3.5 text-white shadow-lg">
                            <div className="flex items-center justify-between text-[10px] text-[#9EC2FA]">
                              <span>{isAr ? "أداء مباشر" : "Live Telemetry"}</span>
                              <span className="text-emerald-300">99/100 ●</span>
                            </div>
                            <div className="mt-2.5 grid grid-cols-2 gap-2">
                              <div className="rounded-lg bg-white/10 p-2">
                                <div className="text-[9px] text-[#B4CCF5]">LCP Speed</div>
                                <div className="font-mono text-sm font-black">0.38s</div>
                              </div>
                              <div className="rounded-lg bg-white/10 p-2">
                                <div className="text-[9px] text-[#B4CCF5]">SEO Rank</div>
                                <div className="font-mono text-sm font-black text-emerald-300">100%</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {sitePage === "services" && (
                    <div className="grid gap-2.5 sm:grid-cols-3">
                      {[
                        {
                          t: isAr ? "مواقع الشركات الفاخرة" : "Luxury Corporate Sites",
                          d: isAr ? "تصميم مخصص وسرعة خارقة" : "Bespoke UI & Edge speed",
                        },
                        {
                          t: isAr ? "أنظمة SaaS ولوحات إدارة" : "SaaS & Admin Systems",
                          d: isAr ? "صلاحيات وتقارير لحظية" : "Roles & real-time KPIs",
                        },
                        {
                          t: isAr ? "التكامل والربط الذكي" : "APIs & Integrations",
                          d: isAr ? "الدفع، CRM، وواتساب" : "Payments, CRM & WhatsApp",
                        },
                      ].map((card) => (
                        <div
                          key={card.t}
                          className="rounded-xl border border-[#DCE2EA] bg-white p-3 shadow-2xs"
                        >
                          <div className="text-xs font-extrabold text-[#071F49]">{card.t}</div>
                          <div className="mt-1 text-[10px] text-[#4D678F]">{card.d}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {sitePage === "pricing" && (
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {[
                        {
                          name: isAr ? "باقة الأعمال التنفيذية" : "Executive Business",
                          price: "$3,500",
                          feat: isAr ? "موقع مخصص + لوحة تحكم + SEO" : "Custom Site + CMS + SEO",
                        },
                        {
                          name: isAr ? "منصة SaaS متكاملة" : "Full SaaS Enterprise",
                          price: "$8,900",
                          feat: isAr ? "نظام كامل + CRM + دفع إلكتروني" : "Full App + CRM + Payments",
                        },
                      ].map((plan) => (
                        <div
                          key={plan.name}
                          className="flex items-center justify-between rounded-xl border border-[#1250C2]/25 bg-white p-3"
                        >
                          <div>
                            <div className="text-xs font-extrabold text-[#071F49]">{plan.name}</div>
                            <div className="text-[10px] text-[#4D678F]">{plan.feat}</div>
                          </div>
                          <button
                            type="button"
                            onClick={handleSubmitQuoteFromSite}
                            className="cursor-pointer rounded-lg bg-[#071F49] px-2.5 py-1.5 font-mono text-xs font-extrabold text-white hover:bg-[#1250C2]"
                          >
                            {plan.price}
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Instant Live Sync Toast */}
                  <AnimatePresence>
                    {siteToast && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        className="mt-3 flex items-center justify-between rounded-xl bg-emerald-600 px-3 py-2 text-[11px] font-bold text-white shadow"
                      >
                        <span className="flex items-center gap-1.5">
                          <CheckCircle2 className="h-4 w-4" />
                          <span>{siteToast}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setMode("admin");
                            setAdminTab("orders");
                          }}
                          className="cursor-pointer rounded-md bg-white/20 px-2 py-0.5 text-[10px] hover:bg-white/30"
                        >
                          {isAr ? "شاهدها في لوحة التحكم" : "View in Admin"}
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </motion.div>
          )}

          {mode === "code" && (
            <motion.div
              key="code"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="grid gap-3 md:grid-cols-12"
            >
              {/* Clean Architecture Code Pane */}
              <div
                dir="ltr"
                className="rounded-xl border border-white/10 bg-[#050E21] p-3.5 font-mono text-[11px] leading-relaxed text-[#C7DCFF] md:col-span-7"
              >
                <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-2 text-[10px] text-[#7FA4DF]">
                  <span>src/platform/executive-engine.ts</span>
                  <span className="text-emerald-400">TypeScript Strict ✓</span>
                </div>
                <pre className="overflow-x-auto text-[10.5px]">
                  <code>
                    <span className="text-[#60A5FA]">export async function</span>{" "}
                    <span className="text-[#38BDF8]">deployExecutivePlatform</span>
                    {"(client: Enterprise) {\n"}
                    {"  "}
                    <span className="text-[#60A5FA]">const</span> stack = {"{\n"}
                    {"    frontend: "}
                    <span className="text-emerald-300">&quot;Next.js 16 + Turbopack&quot;</span>
                    {",\n    dashboard: "}
                    <span className="text-emerald-300">&quot;Real-Time Admin + CRM&quot;</span>
                    {",\n    security: "}
                    <span className="text-emerald-300">&quot;Zero-Trust + Edge WAF&quot;</span>
                    {",\n    speedTarget: "}
                    <span className="text-amber-300">99</span>
                    {",\n  };\n  "}
                    <span className="text-[#60A5FA]">return</span>{" "}
                    {"launchWithGuarantee(client, stack);\n}"}
                  </code>
                </pre>
              </div>

              {/* Animated 4-Ring Lighthouse Speed Gauges */}
              <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0B1E44]/85 p-3.5 md:col-span-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-white">
                    {isAr ? "مؤشرات الأداء القياسية" : "Core Web Vitals"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSpeedRunKey((k) => k + 1)}
                    className="flex cursor-pointer items-center gap-1 rounded-full bg-white/10 px-2 py-1 text-[10px] font-bold text-[#7DD3FC] hover:bg-white/20"
                  >
                    <RefreshCw className="h-3 w-3" />
                    <span>{isAr ? "أعد الفحص" : "Re-test"}</span>
                  </button>
                </div>

                <div key={speedRunKey} className="my-3 grid grid-cols-2 gap-3">
                  {[
                    { label: isAr ? "السرعة" : "Performance", score: 99 },
                    { label: "SEO", score: 100 },
                    { label: isAr ? "الأمان" : "Best Practices", score: 100 },
                    { label: isAr ? "الوصول" : "Accessibility", score: 100 },
                  ].map((g, i) => (
                    <div
                      key={g.label}
                      className="flex flex-col items-center rounded-xl bg-[#071530] p-2.5"
                    >
                      <div className="relative h-14 w-14">
                        <svg viewBox="0 0 44 44" className="h-full w-full -rotate-90">
                          <circle
                            cx="22"
                            cy="22"
                            r="18"
                            fill="none"
                            stroke="rgba(255,255,255,0.12)"
                            strokeWidth="3.5"
                          />
                          <motion.circle
                            cx="22"
                            cy="22"
                            r="18"
                            fill="none"
                            stroke="#34D399"
                            strokeWidth="3.5"
                            strokeLinecap="round"
                            strokeDasharray={113}
                            initial={{ strokeDashoffset: 113 }}
                            animate={{ strokeDashoffset: 113 - (113 * g.score) / 100 }}
                            transition={{ duration: 0.9, delay: i * 0.1 }}
                          />
                        </svg>
                        <span className="absolute inset-0 flex items-center justify-center font-mono text-xs font-black text-emerald-300">
                          {g.score}
                        </span>
                      </div>
                      <span className="mt-1 text-[10px] font-bold text-[#B4CCF5]">{g.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ============================================================================
   2. DIGITAL MARKETING — LIVE CAMPAIGNS, ANIMATED GROWTH CURVE & FUNNEL
============================================================================ */
type MarketingSector = "realestate" | "b2b" | "ecom";

function MarketingLiveDemo({ locale }: { locale: "ar" | "en" }) {
  const isAr = locale === "ar";
  const [sector, setSector] = useState<MarketingSector>("realestate");
  const [boostedId, setBoostedId] = useState<string | null>(null);
  const [activeMonthIdx, setActiveMonthIdx] = useState<number>(5);

  const sectorData: Record<
    MarketingSector,
    {
      label: { ar: string; en: string };
      kpis: { label: { ar: string; en: string }; value: string; delta: string }[];
      curvePoints: { m: { ar: string; en: string }; y: number; val: string; leads: string }[];
      funnel: { stage: { ar: string; en: string }; count: string; pct: number }[];
      campaigns: {
        id: string;
        name: { ar: string; en: string };
        channel: string;
        leads: number;
        cpl: string;
        roi: string;
      }[];
    }
  > = {
    realestate: {
      label: { ar: "التسويق العقاري", en: "Real Estate" },
      kpis: [
        { label: { ar: "نمو المبيعات", en: "Sales Growth" }, value: "+184%", delta: "6 Mo" },
        { label: { ar: "عملاء مؤهلون / شهر", en: "Qualified Leads/Mo" }, value: "1,420", delta: "+42%" },
        { label: { ar: "معدل حجز المعاينات", en: "Viewing Rate" }, value: "18.6%", delta: "+5.4%" },
        { label: { ar: "العائد التسويقي ROI", en: "Marketing ROI" }, value: "6.4x", delta: "LIVE" },
      ],
      curvePoints: [
        { m: { ar: "ش 1", en: "M1" }, y: 78, val: "$45K", leads: "210" },
        { m: { ar: "ش 2", en: "M2" }, y: 66, val: "$78K", leads: "390" },
        { m: { ar: "ش 3", en: "M3" }, y: 54, val: "$118K", leads: "640" },
        { m: { ar: "ش 4", en: "M4" }, y: 40, val: "$164K", leads: "890" },
        { m: { ar: "ش 5", en: "M5" }, y: 26, val: "$215K", leads: "1,180" },
        { m: { ar: "ش 6", en: "M6" }, y: 12, val: "$286K", leads: "1,420" },
      ],
      funnel: [
        { stage: { ar: "الوصول المستهدف", en: "Targeted Reach" }, count: "420K", pct: 100 },
        { stage: { ar: "زيارات المشروع", en: "Landing Visits" }, count: "38.4K", pct: 68 },
        { stage: { ar: "عملاء مؤهلون (SQL)", en: "Qualified Leads" }, count: "1,420", pct: 42 },
        { stage: { ar: "عقود وحجوزات مغلقة", en: "Closed Contracts" }, count: "64", pct: 24 },
      ],
      campaigns: [
        {
          id: "re-1",
          name: { ar: "إطلاق كمبوند النخيل — جيل أول", en: "Al-Nakheel Compound Launch" },
          channel: "Meta + Google Search",
          leads: 640,
          cpl: "$4.8",
          roi: "6.9x",
        },
        {
          id: "re-2",
          name: { ar: "استهداف المستثمرين بالخليج", en: "GCC Investors Funnel" },
          channel: "YouTube + LinkedIn",
          leads: 410,
          cpl: "$7.2",
          roi: "7.8x",
        },
      ],
    },
    b2b: {
      label: { ar: "شركات B2B", en: "B2B Corporate" },
      kpis: [
        { label: { ar: "نمو العقود السنوية", en: "ARR Growth" }, value: "+210%", delta: "6 Mo" },
        { label: { ar: "اجتماعات صناع قرار", en: "C-Suite Meetings" }, value: "148", delta: "+61%" },
        { label: { ar: "معدل الإغلاق", en: "Close Rate" }, value: "24.5%", delta: "+7.1%" },
        { label: { ar: "العائد التسويقي ROI", en: "Pipeline ROI" }, value: "7.2x", delta: "LIVE" },
      ],
      curvePoints: [
        { m: { ar: "ش 1", en: "M1" }, y: 80, val: "$32K", leads: "18" },
        { m: { ar: "ش 2", en: "M2" }, y: 68, val: "$64K", leads: "34" },
        { m: { ar: "ش 3", en: "M3" }, y: 50, val: "$105K", leads: "62" },
        { m: { ar: "ش 4", en: "M4" }, y: 36, val: "$148K", leads: "88" },
        { m: { ar: "ش 5", en: "M5" }, y: 22, val: "$198K", leads: "118" },
        { m: { ar: "ش 6", en: "M6" }, y: 10, val: "$264K", leads: "148" },
      ],
      funnel: [
        { stage: { ar: "ظهور لصنّاع القرار", en: "Executive Impressions" }, count: "185K", pct: 100 },
        { stage: { ar: "تحميل ملف الشركة", en: "Deck Downloads" }, count: "6.2K", pct: 64 },
        { stage: { ar: "حجز جلسات اكتشاف", en: "Discovery Calls" }, count: "148", pct: 38 },
        { stage: { ar: "شراكات وعقود B2B", en: "Signed Retainers" }, count: "36", pct: 22 },
      ],
      campaigns: [
        {
          id: "b2b-1",
          name: { ar: "حملة استقطاب المدراء التنفيذيين", en: "C-Suite Demand Engine" },
          channel: "LinkedIn + Google",
          leads: 92,
          cpl: "$18.4",
          roi: "8.1x",
        },
        {
          id: "b2b-2",
          name: { ar: "إعادة استهداف زوار الأعمال", en: "High-Intent Retargeting" },
          channel: "Meta + Display",
          leads: 56,
          cpl: "$11.2",
          roi: "6.4x",
        },
      ],
    },
    ecom: {
      label: { ar: "التجارة الإلكترونية", en: "E-Commerce" },
      kpis: [
        { label: { ar: "نمو المبيعات الشهرية", en: "GMV Growth" }, value: "+265%", delta: "6 Mo" },
        { label: { ar: "الطلبات الشهرية", en: "Monthly Orders" }, value: "4,890", delta: "+88%" },
        { label: { ar: "نسبة تكرار الشراء", en: "Repeat Buyers" }, value: "38.2%", delta: "+12%" },
        { label: { ar: "العائد التسويقي ROI", en: "Blended MER" }, value: "5.8x", delta: "LIVE" },
      ],
      curvePoints: [
        { m: { ar: "ش 1", en: "M1" }, y: 82, val: "$28K", leads: "740" },
        { m: { ar: "ش 2", en: "M2" }, y: 65, val: "$54K", leads: "1,420" },
        { m: { ar: "ش 3", en: "M3" }, y: 48, val: "$92K", leads: "2,380" },
        { m: { ar: "ش 4", en: "M4" }, y: 34, val: "$136K", leads: "3,250" },
        { m: { ar: "ش 5", en: "M5" }, y: 20, val: "$184K", leads: "4,120" },
        { m: { ar: "ش 6", en: "M6" }, y: 8, val: "$238K", leads: "4,890" },
      ],
      funnel: [
        { stage: { ar: "مشاهدات المنتجات", en: "Product Views" }, count: "690K", pct: 100 },
        { stage: { ar: "إضافة إلى السلة", en: "Add to Cart" }, count: "24.8K", pct: 66 },
        { stage: { ar: "إتمام الدفع", en: "Checkout Initiated" }, count: "7.9K", pct: 44 },
        { stage: { ar: "طلبات مكتملة", en: "Completed Orders" }, count: "4,890", pct: 29 },
      ],
      campaigns: [
        {
          id: "ec-1",
          name: { ar: "حملات الفيديو السريع UGC", en: "UGC Conversion Reels" },
          channel: "TikTok + Instagram",
          leads: 2940,
          cpl: "$2.4",
          roi: "6.2x",
        },
        {
          id: "ec-2",
          name: { ar: "استرجاع السلات المتروكة الذكي", en: "Smart Cart Recovery" },
          channel: "WhatsApp + Meta DPA",
          leads: 1950,
          cpl: "$1.1",
          roi: "9.4x",
        },
      ],
    },
  };

  const data = sectorData[sector];
  const xs = [20, 76, 132, 188, 244, 300];
  const polylinePath = data.curvePoints
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${xs[i]} ${pt.y}`)
    .join(" ");
  const areaPath = `${polylinePath} L 300 96 L 20 96 Z`;

  return (
    <div className="overflow-hidden rounded-2xl border border-[#38BDF8]/25 bg-[#06132B] p-3.5 shadow-[0_24px_60px_-20px_rgba(2,10,30,0.9)] sm:p-4">
      {/* Top Bar: Sector Switcher */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#1250C2]/40 text-[#38BDF8]">
            <TrendingUp className="h-4 w-4" />
          </span>
          <div>
            <div className="text-xs font-extrabold text-white">
              {isAr ? "غرفة قيادة الحملات والنمو التسويقي" : "Marketing & Growth Command Center"}
            </div>
            <div className="text-[10px] text-[#8FB1E6]">
              {isAr ? "اختر قطاع مشروعك لمشاهدة الأرقام والحملات الحية" : "Switch industry to inspect live telemetry"}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#051025] p-1">
          {(["realestate", "b2b", "ecom"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                setSector(s);
                setBoostedId(null);
              }}
              className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition ${
                sector === s
                  ? "bg-gradient-to-r from-[#1250C2] to-[#2563EB] text-white shadow"
                  : "text-[#9AB8E8] hover:text-white"
              }`}
            >
              {sectorData[s].label[locale]}
            </button>
          ))}
        </div>
      </div>

      {/* Animated KPI Strip */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {data.kpis.map((kpi) => (
          <motion.div
            key={`${sector}-${kpi.label.en}`}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
            className="rounded-xl border border-white/10 bg-[#0B1E44]/90 p-2.5"
          >
            <div className="text-[10px] text-[#8FB1E6]">{kpi.label[locale]}</div>
            <div className="mt-1 flex items-baseline justify-between gap-1">
              <span className="font-mono text-base font-black text-white sm:text-lg">
                {kpi.value}
              </span>
              <span className="rounded-full bg-emerald-400/15 px-1.5 py-0.5 text-[9px] font-extrabold text-emerald-300">
                {kpi.delta}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Analytics Grid: Interactive SVG Growth Curve + Funnel */}
      <div className="mt-3 grid gap-3 lg:grid-cols-12">
        {/* Glowing SVG Growth Chart */}
        <div className="rounded-xl border border-white/10 bg-[#0B1E44]/85 p-3 lg:col-span-7">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[11px] font-bold text-white">
              {isAr ? "منحنى تصاعد الإيرادات (اضغط على أي نقطة)" : "Revenue Acceleration Curve (Click nodes)"}
            </span>
            <span className="rounded-md bg-[#1250C2]/40 px-2 py-0.5 font-mono text-[10px] font-bold text-[#7DD3FC]">
              {data.curvePoints[activeMonthIdx].m[locale]}: {data.curvePoints[activeMonthIdx].val} •{" "}
              {data.curvePoints[activeMonthIdx].leads} {isAr ? "عميل" : "Leads"}
            </span>
          </div>

          <div dir="ltr" className="relative">
            <svg viewBox="0 0 320 112" className="h-36 w-full overflow-visible">
              <defs>
                <linearGradient id="mktAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#1250C2" stopOpacity="0.02" />
                </linearGradient>
              </defs>
              {[25, 50, 75].map((y) => (
                <line
                  key={y}
                  x1="12"
                  x2="308"
                  y1={y}
                  y2={y}
                  stroke="rgba(255,255,255,0.07)"
                  strokeDasharray="3 3"
                />
              ))}
              <motion.path
                key={`area-${sector}`}
                d={areaPath}
                fill="url(#mktAreaGrad)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45 }}
              />
              <motion.path
                key={`line-${sector}`}
                d={polylinePath}
                fill="none"
                stroke="#38BDF8"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.75, ease: "easeOut" }}
              />
              {data.curvePoints.map((pt, i) => {
                const isActive = activeMonthIdx === i;
                return (
                  <g
                    key={pt.m.en}
                    onClick={() => setActiveMonthIdx(i)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={xs[i]}
                      cy={pt.y}
                      r={isActive ? 7 : 4.5}
                      fill={isActive ? "#38BDF8" : "#0B1E44"}
                      stroke="#38BDF8"
                      strokeWidth="2.5"
                    />
                    <text
                      x={xs[i]}
                      y="108"
                      textAnchor="middle"
                      fill={isActive ? "#7DD3FC" : "#8FB1E6"}
                      fontSize="9"
                      fontWeight="700"
                    >
                      {pt.m[locale]}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Visual Conversion Funnel */}
        <div className="rounded-xl border border-white/10 bg-[#0B1E44]/85 p-3 lg:col-span-5">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="text-[11px] font-bold text-white">
              {isAr ? "مسار التحويل الحي (Funnel)" : "Live Conversion Funnel"}
            </span>
            <span className="text-[10px] font-bold text-emerald-300">LIVE ●</span>
          </div>
          <div className="space-y-2.5">
            {data.funnel.map((step, i) => (
              <div key={step.stage.en}>
                <div className="mb-1 flex items-center justify-between text-[10px]">
                  <span className="font-semibold text-[#CBE0FF]">{step.stage[locale]}</span>
                  <span className="font-mono font-extrabold text-white">{step.count}</span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    key={`${sector}-${step.stage.en}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${step.pct}%` }}
                    transition={{ duration: 0.55, delay: i * 0.08 }}
                    className="h-full rounded-full bg-gradient-to-r from-[#1250C2] via-[#2563EB] to-[#38BDF8]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Live Active Campaigns Row with Interactive Boost Trigger */}
      <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
        {data.campaigns.map((camp) => {
          const boosted = boostedId === camp.id;
          return (
            <div
              key={camp.id}
              className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border p-3 transition ${
                boosted
                  ? "border-emerald-400/50 bg-emerald-400/10"
                  : "border-white/10 bg-[#0B1E44]/80"
              }`}
            >
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  <span className="text-xs font-extrabold text-white">{camp.name[locale]}</span>
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-[10px] text-[#9AB8E8]">
                  <span>{camp.channel}</span>
                  <span>•</span>
                  <span className="font-mono font-bold text-white">
                    {boosted ? Math.round(camp.leads * 1.24) : camp.leads}{" "}
                    {isAr ? "عميل" : "Leads"}
                  </span>
                  <span>•</span>
                  <span className="font-mono font-bold text-emerald-300">
                    ROI {boosted ? "+24% ↑" : camp.roi}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setBoostedId(boosted ? null : camp.id)}
                className={`cursor-pointer rounded-full px-3 py-1 text-[10px] font-extrabold transition ${
                  boosted
                    ? "bg-emerald-400 text-[#041026]"
                    : "bg-[#1250C2] text-white hover:bg-[#38BDF8] hover:text-[#041026]"
                }`}
              >
                {boosted
                  ? isAr
                    ? "تم التسريع ⚡"
                    : "Scaled +24% ⚡"
                  : isAr
                    ? "تحسين الحملة ⚡"
                    : "Scale Now ⚡"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================================
   3. MEDIA BUYING — INTERACTIVE AD BUDGET SLIDER + LIVE ROAS SIMULATOR
============================================================================ */
type AdPlatform = "omni" | "meta" | "google" | "tiktok";

function MediaBuyingLiveDemo({ locale }: { locale: "ar" | "en" }) {
  const isAr = locale === "ar";
  const [platform, setPlatform] = useState<AdPlatform>("omni");
  const [budget, setBudget] = useState<number>(10000);
  const [scaledWinner, setScaledWinner] = useState<boolean>(false);

  const platformConfig: Record<
    AdPlatform,
    { label: string; roas: number; cpl: number; ctr: string }
  > = {
    omni: { label: isAr ? "جميع القنوات" : "Omnichannel", roas: 5.1, cpl: 4.8, ctr: "3.9%" },
    meta: { label: "Meta Ads", roas: 4.8, cpl: 4.2, ctr: "3.4%" },
    google: { label: "Google Ads", roas: 5.4, cpl: 6.1, ctr: "5.2%" },
    tiktok: { label: "TikTok Ads", roas: 4.4, cpl: 3.1, ctr: "4.6%" },
  };

  const cfg = platformConfig[platform];
  const effectiveRoas = Number((cfg.roas + (scaledWinner ? 0.5 : 0)).toFixed(1));
  const projectedRevenue = Math.round(budget * effectiveRoas);
  const projectedLeads = Math.round(budget / cfg.cpl);

  return (
    <div className="overflow-hidden rounded-2xl border border-[#38BDF8]/25 bg-[#06132B] p-3.5 shadow-[0_24px_60px_-20px_rgba(2,10,30,0.9)] sm:p-4">
      {/* Platform Selector */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#1250C2]/40 text-[#38BDF8]">
            <Target className="h-4 w-4" />
          </span>
          <div>
            <div className="text-xs font-extrabold text-white">
              {isAr ? "محاكي الميديا باينج وعائد الإعلانات (ROAS)" : "Live Media Buying & ROAS Simulator"}
            </div>
            <div className="text-[10px] text-[#8FB1E6]">
              {isAr ? "حرّك ميزانية الإعلان الشهرية لترى العائد والليدز فورًا" : "Slide monthly ad spend to calculate real-time return"}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-1 rounded-xl border border-white/10 bg-[#051025] p-1">
          {(["omni", "meta", "google", "tiktok"] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPlatform(p)}
              className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition ${
                platform === p
                  ? "bg-gradient-to-r from-[#1250C2] to-[#2563EB] text-white"
                  : "text-[#9AB8E8] hover:text-white"
              }`}
            >
              {platformConfig[p].label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Budget Slider Panel */}
      <div className="rounded-xl border border-[#38BDF8]/25 bg-[#0B1E44]/90 p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold text-[#CBE0FF]">
            {isAr ? "الميزانية الإعلانية الشهرية:" : "Monthly Ad Spend:"}
          </span>
          <div className="flex items-center gap-1.5">
            {[3000, 10000, 25000, 50000].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setBudget(preset)}
                className={`cursor-pointer rounded-md px-2 py-0.5 font-mono text-[10px] font-bold transition ${
                  budget === preset
                    ? "bg-[#38BDF8] text-[#041026]"
                    : "bg-white/10 text-[#B4CCF5] hover:bg-white/20"
                }`}
              >
                ${preset / 1000}K
              </button>
            ))}
            <span className="ms-1 font-mono text-base font-black text-[#38BDF8]">
              ${budget.toLocaleString()}
            </span>
          </div>
        </div>

        <input
          type="range"
          min={2000}
          max={50000}
          step={1000}
          value={budget}
          onChange={(e) => setBudget(Number(e.target.value))}
          aria-label="Ad Budget"
          className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-[#38BDF8]"
        />

        {/* Dynamic Live Output Cards */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <div className="rounded-xl border border-emerald-400/25 bg-emerald-400/10 p-2.5">
            <div className="text-[10px] text-emerald-200">
              {isAr ? "الإيراد المتوقع" : "Projected Revenue"}
            </div>
            <div className="mt-1 font-mono text-base font-black text-emerald-300 sm:text-lg">
              ${projectedRevenue.toLocaleString()}
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#071530] p-2.5">
            <div className="text-[10px] text-[#8FB1E6]">ROAS</div>
            <div className="mt-1 font-mono text-base font-black text-[#38BDF8] sm:text-lg">
              {effectiveRoas}x
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#071530] p-2.5">
            <div className="text-[10px] text-[#8FB1E6]">
              {isAr ? "عملاء محتملون" : "Qualified Leads"}
            </div>
            <div className="mt-1 font-mono text-base font-black text-white sm:text-lg">
              {projectedLeads.toLocaleString()}
            </div>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#071530] p-2.5">
            <div className="text-[10px] text-[#8FB1E6]">
              {isAr ? "تكلفة العميل / CTR" : "Est. CPL / CTR"}
            </div>
            <div className="mt-1 font-mono text-sm font-black text-white sm:text-base">
              ${cfg.cpl} • <span className="text-emerald-300">{cfg.ctr}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Live A/B Creative Battle Card */}
      <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
        <div className="rounded-xl border border-white/10 bg-[#0B1E44]/65 p-3 opacity-80">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-bold text-[#9AB8E8]">
              {isAr ? "إعلان A — عرض تقليدي" : "Creative A — Standard"}
            </span>
            <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px] text-[#9AB8E8]">
              ROAS 2.6x
            </span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-[48%] rounded-full bg-[#64748B]" />
          </div>
          <div className="mt-1.5 text-[10px] text-[#8FB1E6]">
            CTR 1.4% • {isAr ? "تم إيقافه تلقائيًا لتوفير الميزانية" : "Auto-paused to save budget"}
          </div>
        </div>

        <div className="rounded-xl border border-emerald-400/45 bg-gradient-to-br from-[#0E2859] to-[#0B1E44] p-3 shadow-[0_0_24px_-8px_rgba(16,185,129,0.45)]">
          <div className="flex items-center justify-between gap-2 text-[11px]">
            <span className="font-extrabold text-white">
              {isAr ? "إعلان B — الرابح ★" : "Creative B — Winner ★"}
            </span>
            <button
              type="button"
              onClick={() => setScaledWinner((s) => !s)}
              className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[10px] font-extrabold transition ${
                scaledWinner
                  ? "bg-emerald-400 text-[#041026]"
                  : "bg-[#1250C2] text-white hover:bg-[#38BDF8] hover:text-[#041026]"
              }`}
            >
              {scaledWinner
                ? isAr
                  ? "تم التوسيع +0.5x ✓"
                  : "Scaled +0.5x ✓"
                : isAr
                  ? "توسيع الميزانية +20%"
                  : "Scale Budget +20%"}
            </button>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
            <motion.div
              animate={{ width: scaledWinner ? "96%" : "86%" }}
              className="h-full rounded-full bg-gradient-to-r from-[#1250C2] to-emerald-400"
            />
          </div>
          <div className="mt-1.5 text-[10px] text-emerald-300">
            CTR {cfg.ctr} • CAPI Verified • ROAS {effectiveRoas}x
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   4. UI/UX DESIGN — LIVE INTERACTIVE FIGMA-INSPIRED DESIGN STUDIO
============================================================================ */
type DesignTheme = "royal" | "pearl" | "obsidian";

function DesignStudioLiveDemo({ locale }: { locale: "ar" | "en" }) {
  const isAr = locale === "ar";
  const [theme, setTheme] = useState<DesignTheme>("royal");
  const [rounded, setRounded] = useState<"architectural" | "smooth">("smooth");
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [showGuides, setShowGuides] = useState<boolean>(true);

  const themes: Record<
    DesignTheme,
    {
      label: { ar: string; en: string };
      bg: string;
      card: string;
      text: string;
      muted: string;
      btn: string;
      swatch: string;
      lift: string;
    }
  > = {
    royal: {
      label: { ar: "ملكي كحلي", en: "Royal Navy" },
      bg: "bg-gradient-to-br from-[#071F49] via-[#0B2B66] to-[#061738]",
      card: "bg-white/10 border-white/15",
      text: "text-white",
      muted: "text-[#B4CCF5]",
      btn: "bg-gradient-to-r from-[#2563EB] to-[#38BDF8] text-white",
      swatch: "#1250C2",
      lift: "+64%",
    },
    pearl: {
      label: { ar: "لؤلؤي فاخر", en: "Pearl Luxury" },
      bg: "bg-gradient-to-br from-[#FFFFFF] via-[#F4F8FF] to-[#E6EFFC]",
      card: "bg-white border-[#DCE2EA] shadow-sm",
      text: "text-[#071F49]",
      muted: "text-[#3B5988]",
      btn: "bg-gradient-to-r from-[#071F49] to-[#1250C2] text-white",
      swatch: "#F4F8FF",
      lift: "+71%",
    },
    obsidian: {
      label: { ar: "أوبسيديان بلاتيني", en: "Platinum Dark" },
      bg: "bg-gradient-to-br from-[#090D16] via-[#111827] to-[#0B1220]",
      card: "bg-white/8 border-sky-400/20",
      text: "text-slate-50",
      muted: "text-slate-300",
      btn: "bg-gradient-to-r from-slate-100 to-sky-200 text-[#071F49]",
      swatch: "#111827",
      lift: "+59%",
    },
  };

  const t = themes[theme];
  const radiusClass = rounded === "smooth" ? "rounded-2xl" : "rounded-sm";
  const btnRadius = rounded === "smooth" ? "rounded-full" : "rounded-sm";

  return (
    <div className="overflow-hidden rounded-2xl border border-[#38BDF8]/25 bg-[#06132B] p-3.5 shadow-[0_24px_60px_-20px_rgba(2,10,30,0.9)] sm:p-4">
      {/* Studio Controls Toolbar */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {(["royal", "pearl", "obsidian"] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setTheme(k)}
              className={`flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-bold transition ${
                theme === k
                  ? "border-[#38BDF8] bg-[#1250C2] text-white"
                  : "border-white/10 bg-[#0A1B3D] text-[#9AB8E8] hover:text-white"
              }`}
            >
              <span
                className="h-3 w-3 rounded-full border border-white/40"
                style={{ backgroundColor: themes[k].swatch }}
              />
              <span>{themes[k].label[locale]}</span>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() =>
              setRounded((r) => (r === "smooth" ? "architectural" : "smooth"))
            }
            className="flex cursor-pointer items-center gap-1 rounded-lg border border-white/10 bg-[#0A1B3D] px-2.5 py-1.5 text-[10px] font-bold text-[#CBE0FF] hover:border-[#38BDF8]/50"
          >
            <Sliders className="h-3 w-3 text-[#38BDF8]" />
            <span>
              {rounded === "smooth"
                ? isAr
                  ? "حواف انسيابية"
                  : "Smooth Radius"
                : isAr
                  ? "حواف معمارية"
                  : "Sharp Grid"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setShowGuides((g) => !g)}
            className={`flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[10px] font-bold transition ${
              showGuides
                ? "border-rose-400/50 bg-rose-500/20 text-rose-200"
                : "border-white/10 bg-[#0A1B3D] text-[#9AB8E8]"
            }`}
          >
            <Ruler className="h-3 w-3" />
            <span>{isAr ? "خطوط القياس" : "Figma Guides"}</span>
          </button>

          <button
            type="button"
            onClick={() => setDevice((d) => (d === "desktop" ? "mobile" : "desktop"))}
            className="flex cursor-pointer items-center gap-1 rounded-lg border border-white/10 bg-[#0A1B3D] px-2.5 py-1.5 text-[10px] font-bold text-[#CBE0FF] hover:border-[#38BDF8]/50"
          >
            {device === "desktop" ? (
              <Monitor className="h-3 w-3 text-[#38BDF8]" />
            ) : (
              <Smartphone className="h-3 w-3 text-[#38BDF8]" />
            )}
            <span>{device === "desktop" ? "Desktop" : "Mobile"}</span>
          </button>
        </div>
      </div>

      {/* Interactive Figma Artboard Canvas */}
      <div className="relative flex min-h-[290px] flex-col items-center justify-center rounded-xl border border-white/10 bg-[#040D1E] p-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage: "radial-gradient(#60A5FA 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        />

        <motion.div
          layout
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          className={`relative z-10 w-full border p-4 transition-colors duration-300 ${t.bg} ${radiusClass} ${
            showGuides ? "border-sky-400 ring-1 ring-sky-400/40" : "border-white/15"
          } ${device === "mobile" ? "max-w-[290px]" : "max-w-full"}`}
        >
          {/* Figma Corner Handles when Guides Active */}
          {showGuides && (
            <>
              <span className="absolute -top-1.5 -left-1.5 h-2.5 w-2.5 border border-sky-400 bg-white" />
              <span className="absolute -top-1.5 -right-1.5 h-2.5 w-2.5 border border-sky-400 bg-white" />
              <span className="absolute -bottom-1.5 -left-1.5 h-2.5 w-2.5 border border-sky-400 bg-white" />
              <span className="absolute -bottom-1.5 -right-1.5 h-2.5 w-2.5 border border-sky-400 bg-white" />
              <span
                dir="ltr"
                className="absolute -top-6 left-2 rounded bg-sky-500 px-1.5 py-0.5 font-mono text-[9px] font-bold text-white"
              >
                Artboard • {device === "desktop" ? "1440px" : "390px"} • Grid 8pt
              </span>
            </>
          )}

          <div className="grid items-center gap-3 sm:grid-cols-12">
            <div className={device === "mobile" ? "sm:col-span-12" : "sm:col-span-7"}>
              <span className="inline-block rounded-full bg-[#38BDF8]/15 px-2.5 py-0.5 text-[10px] font-bold text-[#38BDF8]">
                {isAr ? "نظام تصميم وهوية تنفيذية" : "Executive Design System"}
              </span>
              <h4 className={`mt-2 text-base font-black leading-snug ${t.text}`}>
                {isAr
                  ? "تجربة مستخدم فاخرة تُشعر العميل بقيمة علامتك من أول ثانية"
                  : "Luxury interface craft that elevates brand authority instantly"}
              </h4>
              <p className={`mt-1 text-[11px] ${t.muted}`}>
                {isAr
                  ? "تباين مدروس، مسارات تحويل واضحة، وتكامل مثالي بين الهوية والواجهة."
                  : "Precision typography, high-contrast hierarchy, and CRO-first layouts."}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className={`px-3.5 py-1.5 text-[11px] font-extrabold shadow ${t.btn} ${btnRadius}`}>
                  {isAr ? "احجز استشارتك" : "Start Project"}
                </span>
                {showGuides && (
                  <span
                    dir="ltr"
                    className="rounded border border-rose-400/50 bg-rose-500/20 px-1.5 py-0.5 font-mono text-[9px] font-bold text-rose-300"
                  >
                    gap: 16px • AAA
                  </span>
                )}
              </div>
            </div>

            <div className={device === "mobile" ? "sm:col-span-12" : "sm:col-span-5"}>
              <div className={`border p-3 ${t.card} ${radiusClass}`}>
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-bold ${t.muted}`}>
                    {isAr ? "تأثير التصميم على التحويل" : "UX Conversion Lift"}
                  </span>
                  <span className="rounded-full bg-emerald-400/20 px-2 py-0.5 font-mono text-xs font-black text-emerald-400">
                    {t.lift}
                  </span>
                </div>
                <div className="mt-2.5 space-y-2">
                  {[
                    { k: isAr ? "ثقة المستثمر" : "Trust Index", v: 96 },
                    { k: isAr ? "وضوح المسار" : "Flow Clarity", v: 94 },
                  ].map((m) => (
                    <div key={m.k}>
                      <div className={`flex justify-between text-[10px] font-bold ${t.text}`}>
                        <span>{m.k}</span>
                        <span className="font-mono">{m.v}%</span>
                      </div>
                      <div className="mt-1 h-2 overflow-hidden rounded-full bg-white/15">
                        <div
                          style={{ width: `${m.v}%` }}
                          className="h-full rounded-full bg-gradient-to-r from-[#38BDF8] to-emerald-400 shadow-[0_0_12px_rgba(56,189,248,0.75)] transition-all duration-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* ============================================================================
   5. LIFE COACHING & TOT — INTERACTIVE BEFORE/AFTER CLARITY RADAR
============================================================================ */
function CoachingRadarLiveDemo({ locale }: { locale: "ar" | "en" }) {
  const isAr = locale === "ar";
  const [track, setTrack] = useState<"executive" | "team">("executive");
  const [phase, setPhase] = useState<"before" | "after">("after");
  const [milestoneIdx, setMilestoneIdx] = useState<number>(0);

  const axes =
    track === "executive"
      ? [
          { ar: "وضوح الرؤية", en: "Clarity", before: 42, after: 95 },
          { ar: "حسم القرارات", en: "Decisions", before: 48, after: 92 },
          { ar: "التوازن النفسي", en: "Balance", before: 36, after: 90 },
          { ar: "قيادة الفريق", en: "Leadership", before: 52, after: 96 },
          { ar: "إدارة الوقت", en: "Focus", before: 40, after: 93 },
          { ar: "تنفيذ الأهداف", en: "Execution", before: 46, after: 95 },
        ]
      : [
          { ar: "كفاءة المبيعات", en: "Sales Skill", before: 45, after: 94 },
          { ar: "التواصل المقنع", en: "Persuasion", before: 50, after: 92 },
          { ar: "الالتزام بالهدف", en: "KPI Focus", before: 44, after: 96 },
          { ar: "روح الفريق", en: "Alignment", before: 48, after: 93 },
          { ar: "معالجة الاعتراضات", en: "Closing", before: 39, after: 91 },
          { ar: "الإنتاجية اليومية", en: "Output", before: 42, after: 95 },
        ];

  const milestones = [
    {
      n: "01",
      title: { ar: "التشخيص والوضوح", en: "Clarity Audit" },
      desc: {
        ar: "تحديد مصادر التشتت والضغط ورسم خريطة الأولويات التنفيذية الحقيقية.",
        en: "Identify bottlenecks, eliminate noise, and lock true executive priorities.",
      },
    },
    {
      n: "02",
      title: { ar: "إعادة هيكلة القرار", en: "Decision System" },
      desc: {
        ar: "بناء إطار عملي لاتخاذ قرارات سريعة وحاسمة بثبات وثقة عالية.",
        en: "Install a structured framework for fast, calm, high-stakes decisions.",
      },
    },
    {
      n: "03",
      title: { ar: "عادات الأداء العالي", en: "Peak Habits" },
      desc: {
        ar: "تحويل الخطط إلى روتين يومي منضبط يوازن بين الإنجاز والحياة الشخصية.",
        en: "Turn strategy into daily high-output rituals without executive burnout.",
      },
    },
    {
      n: "04",
      title: { ar: "التمكين والاستدامة", en: "Sustained Scale" },
      desc: {
        ar: "قياس النتائج الفعلية بعد 90 يومًا وتثبيت القيادة الذاتية وقيادة الفريق.",
        en: "Measure 90-day breakthroughs and cement lasting leadership habits.",
      },
    },
  ];

  // Build 6-axis SVG radar polygon
  const cx = 110;
  const cy = 100;
  const maxR = 72;
  const toXY = (idx: number, val: number) => {
    const angle = (Math.PI * 2 * idx) / 6 - Math.PI / 2;
    const r = (val / 100) * maxR;
    return {
      x: Number((cx + r * Math.cos(angle)).toFixed(1)),
      y: Number((cy + r * Math.sin(angle)).toFixed(1)),
    };
  };
  const toPoint = (idx: number, val: number) => {
    const pt = toXY(idx, val);
    return `${pt.x},${pt.y}`;
  };
  const activeCoords = axes.map((a, i) =>
    toXY(i, phase === "after" ? a.after : a.before)
  );
  const activePoly = activeCoords.map((pt) => `${pt.x},${pt.y}`).join(" ");
  const avgScore = Math.round(
    axes.reduce((s, a) => s + (phase === "after" ? a.after : a.before), 0) / axes.length
  );

  return (
    <div className="overflow-hidden rounded-2xl border border-[#38BDF8]/25 bg-[#06132B] p-3.5 shadow-[0_24px_60px_-20px_rgba(2,10,30,0.9)] sm:p-4">
      {/* Top Switchers */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-[#051025] p-1">
          <button
            type="button"
            onClick={() => setTrack("executive")}
            className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition ${
              track === "executive"
                ? "bg-[#1250C2] text-white"
                : "text-[#9AB8E8] hover:text-white"
            }`}
          >
            {isAr ? "كوتشينج قيادي 1-on-1" : "1-on-1 Executive"}
          </button>
          <button
            type="button"
            onClick={() => setTrack("team")}
            className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition ${
              track === "team"
                ? "bg-[#1250C2] text-white"
                : "text-[#9AB8E8] hover:text-white"
            }`}
          >
            {isAr ? "تأهيل فرق العمل TOT" : "Team TOT Program"}
          </button>
        </div>

        {/* Before / After Animated Toggle */}
        <div className="flex items-center gap-1 rounded-full border border-white/15 bg-[#0A1B3D] p-1">
          <button
            type="button"
            onClick={() => setPhase("before")}
            className={`cursor-pointer rounded-full px-3 py-1 text-[10px] font-extrabold transition ${
              phase === "before"
                ? "bg-amber-400 text-[#041026]"
                : "text-[#9AB8E8] hover:text-white"
            }`}
          >
            {isAr ? "قبل الكوتشينج" : "Before"}
          </button>
          <button
            type="button"
            onClick={() => setPhase("after")}
            className={`cursor-pointer rounded-full px-3 py-1 text-[10px] font-extrabold transition ${
              phase === "after"
                ? "bg-emerald-400 text-[#041026]"
                : "text-[#9AB8E8] hover:text-white"
            }`}
          >
            {isAr ? "بعد 90 يومًا ★" : "After 90 Days ★"}
          </button>
        </div>
      </div>

      <div className="grid items-center gap-3 md:grid-cols-12">
        {/* Animated 6-Axis Radar */}
        <div className="flex flex-col items-center rounded-xl border border-white/10 bg-[#0B1E44]/85 p-3 md:col-span-6">
          <div className="mb-1 flex w-full items-center justify-between text-[11px]">
            <span className="flex items-center gap-1.5 font-bold text-white">
              <Compass className="h-3.5 w-3.5 text-[#38BDF8]" />
              <span>{isAr ? "مؤشر الوضوح والأداء" : "Clarity & Leadership Index"}</span>
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 font-mono text-xs font-black ${
                phase === "after"
                  ? "bg-emerald-400/20 text-emerald-300"
                  : "bg-amber-400/20 text-amber-300"
              }`}
            >
              {avgScore}%
            </span>
          </div>

          <svg viewBox="0 0 220 200" className="h-48 w-full max-w-[260px] overflow-visible">
            {[25, 50, 75, 100].map((ring) => (
              <polygon
                key={ring}
                points={axes.map((_, i) => toPoint(i, ring)).join(" ")}
                fill="none"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="1"
              />
            ))}
            {axes.map((_, i) => {
              const pt = toXY(i, 100);
              return (
                <line
                  key={i}
                  x1={cx}
                  y1={cy}
                  x2={pt.x}
                  y2={pt.y}
                  stroke="rgba(255,255,255,0.09)"
                />
              );
            })}
            <motion.g
              key={`${track}-${phase}`}
              initial={{ opacity: 0.4, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              style={{ transformOrigin: `${cx}px ${cy}px` }}
            >
              <polygon
                points={activePoly}
                fill={
                  phase === "after"
                    ? "rgba(56, 189, 248, 0.36)"
                    : "rgba(251, 191, 36, 0.28)"
                }
                stroke={phase === "after" ? "#38BDF8" : "#FBBF24"}
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              {activeCoords.map((pt, i) => (
                <circle
                  key={i}
                  cx={pt.x}
                  cy={pt.y}
                  r="3.8"
                  fill={phase === "after" ? "#34D399" : "#FBBF24"}
                  stroke="#06132B"
                  strokeWidth="1.5"
                />
              ))}
            </motion.g>
            {axes.map((a, i) => {
              const angle = (Math.PI * 2 * i) / 6 - Math.PI / 2;
              const lx = cx + (maxR + 22) * Math.cos(angle);
              const ly = cy + (maxR + 15) * Math.sin(angle);
              return (
                <text
                  key={a.en}
                  x={lx}
                  y={ly}
                  textAnchor="middle"
                  fill="#CBE0FF"
                  fontSize="8.5"
                  fontWeight="700"
                >
                  {isAr ? a.ar : a.en}
                </text>
              );
            })}
          </svg>
        </div>

        {/* Interactive 4-Phase Roadmap */}
        <div className="space-y-2 md:col-span-6">
          <div className="text-[11px] font-bold text-[#9EC2FA]">
            {isAr ? "رحلة التحول التنفيذي (اضغط على أي مرحلة)" : "Transformation Roadmap (Click stages)"}
          </div>
          <div className="grid grid-cols-2 gap-2">
            {milestones.map((m, idx) => (
              <button
                key={m.n}
                type="button"
                onClick={() => setMilestoneIdx(idx)}
                className={`cursor-pointer rounded-xl border p-2.5 text-start transition ${
                  milestoneIdx === idx
                    ? "border-[#38BDF8] bg-[#1250C2]/40 text-white"
                    : "border-white/10 bg-[#0B1E44]/75 text-[#9AB8E8] hover:border-white/25"
                }`}
              >
                <div className="font-mono text-[10px] font-black text-[#38BDF8]">{m.n}</div>
                <div className="mt-0.5 text-[11px] font-extrabold text-white">
                  {m.title[locale]}
                </div>
              </button>
            ))}
          </div>
          <div className="rounded-xl border border-emerald-400/25 bg-emerald-400/10 p-3">
            <div className="text-xs font-extrabold text-emerald-300">
              {milestones[milestoneIdx].n} • {milestones[milestoneIdx].title[locale]}
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-emerald-100/90">
              {milestones[milestoneIdx].desc[locale]}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   6. AI & AUTOMATION — LIVE AI AGENT CHAT + CRM PIPELINE SIMULATOR
============================================================================ */
type AiScenario = "realestate" | "b2b" | "report";

function AiAutomationLiveDemo({ locale }: { locale: "ar" | "en" }) {
  const isAr = locale === "ar";
  const [scenario, setScenario] = useState<AiScenario>("realestate");
  const [step, setStep] = useState<number>(1);
  const [runId, setRunId] = useState<number>(1);

  useEffect(() => {
    const t1 = window.setTimeout(() => setStep(2), 750);
    const t2 = window.setTimeout(() => setStep(3), 1650);
    const t3 = window.setTimeout(() => setStep(4), 2550);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [scenario, runId]);

  const replay = (nextScenario?: AiScenario) => {
    if (nextScenario) setScenario(nextScenario);
    setStep(1);
    setRunId((n) => n + 1);
  };

  const scenarios: Record<
    AiScenario,
    {
      label: { ar: string; en: string };
      clientMsg: { ar: string; en: string };
      aiReply: { ar: string; en: string };
      clientConfirm: { ar: string; en: string };
      crmResult: { ar: string; en: string };
    }
  > = {
    realestate: {
      label: { ar: "عميل عقاري واتساب", en: "Real Estate WhatsApp" },
      clientMsg: {
        ar: "مرحبًا، أبحث عن فيلا استثمارية بميزانية 12 مليون وتسليم قريب.",
        en: "Hi, looking for an investment villa (~$400K budget) ready soon.",
      },
      aiReply: {
        ar: "أهلًا بك! لدينا 3 وحدات مطابقة بعائد إيجاري 14%. هل يناسبك اتصال غدًا 5 مساءً؟",
        en: "Welcome! 3 matching villas with 14% yield are available. Does tomorrow 5 PM work?",
      },
      clientConfirm: {
        ar: "ممتاز، احجز لي الموعد وأرسل البروشور.",
        en: "Great, book the call and send the brochure.",
      },
      crmResult: {
        ar: "تم تسجيل عميل VIP (Score 96%) + إرسال البروشور + حجز الموعد للمبيعات ✓",
        en: "VIP Lead Logged (96% Score) + Brochure Sent + Sales Call Booked ✓",
      },
    },
    b2b: {
      label: { ar: "تأهيل عميل شركة B2B", en: "B2B Lead Qualifier" },
      clientMsg: {
        ar: "نحتاج إعادة بناء موقع شركتنا وإطلاق حملات مبيعات في الربع القادم.",
        en: "We need a full corporate web rebuild + paid lead generation for Q3.",
      },
      aiReply: {
        ar: "ممتاز! لتجهيز خطة مخصصة، هل الميزانية التقديرية فوق 10 آلاف دولار؟",
        en: "Awesome! To tailor the blueprint, is your estimated scope above $10K?",
      },
      clientConfirm: {
        ar: "نعم، ونرغب في بدء التنفيذ خلال أسبوعين.",
        en: "Yes, we want to kick off within two weeks.",
      },
      crmResult: {
        ar: "تم فتح صفقة Enterprise في الـ CRM + إرسال رابط Zoom تلقائيًا ✓",
        en: "Enterprise Deal Created in CRM + Zoom Calendar Invite Sent ✓",
      },
    },
    report: {
      label: { ar: "تقرير تنفيذي تلقائي", en: "Auto Executive Report" },
      clientMsg: {
        ar: "لخّص لي أداء حملات الأسبوع وتكلفة العميل وأعلى قناة مبيعًا.",
        en: "Summarize this week's ad spend, CPL, and top-converting channel.",
      },
      aiReply: {
        ar: "إجمالي المبيعات +31% • أعلى قناة: Google Search بعائد 5.6x • تم إرسال PDF.",
        en: "Revenue +31% • Top channel: Google Search (5.6x ROAS) • PDF emailed.",
      },
      clientConfirm: {
        ar: "ارفع ميزانية الحملة الرابحة 15% تلقائيًا.",
        en: "Increase the winning campaign budget by 15% automatically.",
      },
      crmResult: {
        ar: "تم تنفيذ التعديل عبر API + إشعار فريق الميديا باينج فورًا ✓",
        en: "Budget Rule Executed via API + Media Team Notified ✓",
      },
    },
  };

  const sc = scenarios[scenario];
  const nodes = [
    {
      idx: 1,
      icon: MessageSquare,
      title: isAr ? "1. رسالة العميل" : "1. Inbound Lead",
      sub: isAr ? "WhatsApp / Web" : "WhatsApp / Web",
    },
    {
      idx: 2,
      icon: Bot,
      title: isAr ? "2. رد وتأهيل AI" : "2. AI Qualification",
      sub: "0.8s Latency",
    },
    {
      idx: 3,
      icon: Database,
      title: isAr ? "3. تسجيل CRM" : "3. CRM Deal Score",
      sub: "Hot Lead • 96%",
    },
    {
      idx: 4,
      icon: CalendarCheck2,
      title: isAr ? "4. حجز تلقائي ✓" : "4. Auto-Booked ✓",
      sub: isAr ? "إشعار للمبيعات" : "Sales Notified",
    },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-[#38BDF8]/25 bg-[#06132B] p-3.5 shadow-[0_24px_60px_-20px_rgba(2,10,30,0.9)] sm:p-4">
      {/* Top Scenario Switcher + Replay */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex flex-wrap gap-1 rounded-xl border border-white/10 bg-[#051025] p-1">
          {(["realestate", "b2b", "report"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => replay(s)}
              className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-[11px] font-bold transition ${
                scenario === s
                  ? "bg-gradient-to-r from-[#1250C2] to-[#2563EB] text-white"
                  : "text-[#9AB8E8] hover:text-white"
              }`}
            >
              {scenarios[s].label[locale]}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => replay()}
          className="flex cursor-pointer items-center gap-1.5 rounded-full border border-[#38BDF8]/40 bg-[#1250C2]/30 px-3 py-1 text-[11px] font-bold text-[#BAE6FD] hover:bg-[#1250C2]"
        >
          <Play className="h-3 w-3" />
          <span>{isAr ? "أعد المحاكاة الحية" : "Replay Simulation"}</span>
        </button>
      </div>

      <div className="grid gap-3 lg:grid-cols-12">
        {/* Live Chat Simulation */}
        <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#071530] p-3 lg:col-span-7">
          <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-2 text-[10px]">
            <span className="flex items-center gap-1.5 font-bold text-white">
              <Cpu className="h-3.5 w-3.5 text-[#38BDF8]" />
              <span>{isAr ? "وكيل الذكاء الاصطناعي — يعمل 24/7" : "Executive AI Agent — 24/7 Active"}</span>
            </span>
            <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 font-mono text-emerald-300">
              0.8s ●
            </span>
          </div>

          <div className="min-h-[195px] space-y-2.5 py-1">
            {step >= 1 && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-[88%] rounded-xl rounded-ss-xs bg-white/10 px-3 py-2 text-[11px] text-white"
              >
                {sc.clientMsg[locale]}
              </motion.div>
            )}
            {step >= 2 && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="ms-auto max-w-[90%] rounded-xl rounded-ee-xs border border-[#38BDF8]/40 bg-gradient-to-r from-[#1250C2] to-[#1D63E2] px-3 py-2 text-[11px] text-white shadow"
              >
                <div className="mb-0.5 flex items-center gap-1 text-[9px] font-bold text-[#BAE6FD]">
                  <Sparkles className="h-2.5 w-2.5" />
                  <span>AI Agent • 0.8s</span>
                </div>
                {sc.aiReply[locale]}
              </motion.div>
            )}
            {step >= 3 && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-[80%] rounded-xl rounded-ss-xs bg-white/10 px-3 py-2 text-[11px] text-white"
              >
                {sc.clientConfirm[locale]}
              </motion.div>
            )}
            {step >= 4 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-3 py-2 text-[11px] font-bold text-emerald-200"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>{sc.crmResult[locale]}</span>
              </motion.div>
            )}
          </div>
        </div>

        {/* Synchronized Animated Workflow Nodes */}
        <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0B1E44]/85 p-3 lg:col-span-5">
          <div className="mb-2 flex items-center justify-between text-[11px] font-bold text-white">
            <span className="flex items-center gap-1.5">
              <Zap className="h-3.5 w-3.5 text-[#38BDF8]" />
              <span>{isAr ? "مسار الأتمتة التلقائي" : "Automated Pipeline"}</span>
            </span>
            <span className="text-[10px] text-[#8FB1E6]">-68% Ops Cost</span>
          </div>
          <div className="space-y-2">
            {nodes.map((node) => {
              const Icon = node.icon;
              const active = step >= node.idx;
              return (
                <div
                  key={node.idx}
                  className={`flex items-center justify-between rounded-xl border px-3 py-2 transition-all duration-300 ${
                    active
                      ? "border-[#38BDF8]/60 bg-[#1250C2]/30 text-white shadow-[0_0_18px_-6px_rgba(56,189,248,0.6)]"
                      : "border-white/8 bg-[#071530]/70 text-[#6F8DBB]"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-lg ${
                        active ? "bg-[#38BDF8] text-[#041026]" : "bg-white/10 text-[#6F8DBB]"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <div className="text-[11px] font-extrabold">{node.title}</div>
                      <div className="text-[9.5px] opacity-80">{node.sub}</div>
                    </div>
                  </div>
                  {active && <Check className="h-4 w-4 text-emerald-400" />}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   SHARED DEMO ROUTER + STUDIO STAGE (USED BY BOTH MODAL & INLINE DECK)
============================================================================ */
function ActiveSimulator({ id, locale }: { id: HeroServiceId; locale: "ar" | "en" }) {
  switch (id) {
    case "software":
      return <SoftwareLiveDemo locale={locale} />;
    case "marketing":
      return <MarketingLiveDemo locale={locale} />;
    case "media-buying":
      return <MediaBuyingLiveDemo locale={locale} />;
    case "design":
      return <DesignStudioLiveDemo locale={locale} />;
    case "coaching":
      return <CoachingRadarLiveDemo locale={locale} />;
    case "ai":
      return <AiAutomationLiveDemo locale={locale} />;
  }
}

interface StudioContentProps {
  activeService: UpgradedHeroService;
  onSelect: (id: HeroServiceId) => void;
  locale: "ar" | "en";
  onClose?: () => void;
}

function ExecutiveStudioContent({
  activeService,
  onSelect,
  locale,
  onClose,
}: StudioContentProps) {
  const isAr = locale === "ar";
  const DirectionalArrow = isAr ? ArrowLeft : ArrowRight;

  return (
    <div className="overflow-hidden rounded-[26px] border border-[#38BDF8]/30 bg-gradient-to-br from-[#07193B] via-[#061533] to-[#040D22] text-white shadow-[0_32px_90px_-20px_rgba(3,12,35,0.85)]">
      {/* Top 6-Icon Executive Switcher Strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#051129]/90 px-4 py-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {UPGRADED_HERO_SERVICES.map((svc) => {
            const isCurrent = svc.id === activeService.id;
            return (
              <button
                key={svc.id}
                type="button"
                onClick={() => onSelect(svc.id)}
                className={`flex cursor-pointer items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[11px] font-bold transition ${
                  isCurrent
                    ? "border-[#38BDF8] bg-[#1250C2] text-white shadow-[0_0_18px_-4px_rgba(56,189,248,0.7)]"
                    : "border-white/10 bg-white/5 text-[#A5C0EB] hover:border-white/25 hover:bg-white/10 hover:text-white"
                }`}
              >
                <img src={svc.iconSrc} alt="" className="h-5 w-5 object-contain" />
                <span>{svc.shortLabel[locale]}</span>
              </button>
            );
          })}
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label={isAr ? "إغلاق المعاينة" : "Close preview"}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Crisp Executive Service Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 pt-4 pb-3 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#38BDF8]/35 bg-white/10 p-2 shadow-inner">
            <img
              src={activeService.iconSrc}
              alt={activeService.title[locale]}
              className="h-full w-full object-contain drop-shadow-[0_6px_14px_rgba(56,189,248,0.35)]"
            />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#38BDF8]/15 px-2.5 py-0.5 text-[10px] font-extrabold text-[#7DD3FC]">
                <Activity className="h-3 w-3" />
                <span>{isAr ? "تجربة تفاعلية حية" : "LIVE INTERACTIVE DEMO"}</span>
              </span>
              <span className="text-[11px] font-bold text-[#9AB8E8]">
                {activeService.tag[locale]}
              </span>
            </div>
            <h3 className="mt-1 text-base font-black text-white sm:text-xl">
              {activeService.title[locale]}
            </h3>
            <p className="text-xs text-[#A5C0EB]">{activeService.subtitle[locale]}</p>
          </div>
        </div>

        <span className="rounded-full border border-emerald-400/35 bg-emerald-400/10 px-3 py-1 text-xs font-extrabold text-emerald-300">
          {activeService.metricBadge[locale]}
        </span>
      </div>

      {/* Interactive Live Simulator Viewport */}
      <div className="px-4 pb-4 sm:px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeService.id}
            initial={{ opacity: 0, y: 10, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.99 }}
            transition={{ duration: 0.22 }}
          >
            <ActiveSimulator id={activeService.id} locale={locale} />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Conversion CTA Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#051129]/95 px-4 py-3.5 sm:px-6">
        <p className="text-xs font-semibold text-[#A5C0EB]">
          {isAr
            ? "هل تريد تنفيذ هذا المستوى الاحترافي لمشروعك أو شركتك؟"
            : "Ready to deploy this executive standard for your business?"}
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={activeService.ctaHref}
            className="inline-flex min-h-10 items-center gap-2 rounded-full bg-gradient-to-r from-[#1250C2] via-[#2563EB] to-[#0EA5E9] px-5 py-2 text-xs font-extrabold text-white shadow-[0_12px_28px_-8px_rgba(37,99,235,0.8)] transition hover:brightness-110"
          >
            <span>{activeService.ctaLabel[locale]}</span>
            <DirectionalArrow className="h-4 w-4" />
          </Link>
          <Link
            href={activeService.detailsHref}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/20 bg-white/8 px-4 py-2 text-xs font-bold text-white transition hover:bg-white/15"
          >
            <span>{isAr ? "تفاصيل التخصص" : "Full Capabilities"}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   EXPORT 1: FULL-SCREEN FLOATING GLASS STUDIO MODAL (ON ICON CLICK)
============================================================================ */
export function InteractiveServiceShowcaseModal({
  openId,
  onSelect,
  onClose,
  locale,
  dir,
}: {
  openId: HeroServiceId | null;
  onSelect: (id: HeroServiceId) => void;
  onClose: () => void;
  locale: "ar" | "en";
  dir: "rtl" | "ltr";
}) {
  useEffect(() => {
    if (!openId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openId, onClose]);

  const activeService = openId
    ? UPGRADED_HERO_SERVICES.find((s) => s.id === openId) ?? UPGRADED_HERO_SERVICES[0]
    : null;

  return (
    <AnimatePresence>
      {activeService && (
        <motion.div
          dir={dir}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#030B1D]/75 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-[26px]"
          >
            <ExecutiveStudioContent
              activeService={activeService}
              onSelect={onSelect}
              locale={locale}
              onClose={onClose}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ============================================================================
   EXPORT 2: INLINE INTERACTIVE STUDIO DECK (FOR DIRECT EXPLORATION BELOW HERO)
============================================================================ */
export function InteractiveServiceShowcaseInline({
  activeId,
  onSelect,
  locale,
  dir,
}: {
  activeId: HeroServiceId;
  onSelect: (id: HeroServiceId) => void;
  locale: "ar" | "en";
  dir: "rtl" | "ltr";
}) {
  const activeService =
    UPGRADED_HERO_SERVICES.find((s) => s.id === activeId) ?? UPGRADED_HERO_SERVICES[0];

  return (
    <div dir={dir} className="w-full">
      <ExecutiveStudioContent
        activeService={activeService}
        onSelect={onSelect}
        locale={locale}
      />
    </div>
  );
}
