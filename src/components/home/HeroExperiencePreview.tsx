"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, TrendingUp, X } from "lucide-react";
import type { HeroDiscipline } from "./hero3d-data";

interface HeroExperiencePreviewProps {
  discipline: HeroDiscipline;
  locale: "ar" | "en";
  reducedMotion: boolean;
  onClose: () => void;
}

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

function SoftwareEngineeringMockup({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div dir="ltr" className="grid grid-cols-12 items-end gap-2.5">
      {/* Laptop Displaying Responsive Application + Animated Code */}
      <div className="col-span-8">
        <div className="overflow-hidden rounded-xl border border-[#071F49]/20 bg-[#071736] p-2 shadow-md">
          <div className="mb-1.5 flex items-center justify-between border-b border-white/10 pb-1">
            <div className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#6488C4]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#9DB6DF]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#DCE6F5]" />
            </div>
            <span className="rounded bg-white/10 px-2 py-0.5 text-[8px] font-mono text-[#BFD4F7]">
              app.ahmedelgarhy.dev
            </span>
          </div>

          <div className="grid grid-cols-12 gap-1.5">
            <div className="col-span-7 space-y-1.5 rounded-lg bg-[#F5F8FE] p-1.5">
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="flex items-center justify-between"
              >
                <span className="h-2 w-8 rounded-sm bg-[#071F49]" />
                <span className="h-2 w-5 rounded-full bg-[#1250C2]" />
              </motion.div>

              <motion.div
                initial={reducedMotion ? false : { scaleX: 0.4, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="origin-left rounded bg-gradient-to-r from-[#071F49] to-[#1250C2] p-1.5 text-white"
              >
                <div className="h-1.5 w-14 rounded-sm bg-white/90" />
                <div className="mt-1 h-1 w-9 rounded-sm bg-white/55" />
              </motion.div>

              <div className="grid grid-cols-2 gap-1">
                {[0, 1].map((idx) => (
                  <motion.div
                    key={idx}
                    initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.2 + idx * 0.1 }}
                    className="rounded border border-[#1250C2]/15 bg-white p-1"
                  >
                    <div className="h-1.5 w-5 rounded-sm bg-[#1250C2]/80" />
                    <div className="mt-1 h-1 w-8 rounded-sm bg-[#9FB2CE]" />
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="col-span-5 space-y-1 rounded-lg bg-[#040D22] p-1.5 font-mono">
              {[
                { w: "86%", c: "#6FA3FA", d: 0.05 },
                { w: "68%", c: "#DCE6F5", d: 0.18 },
                { w: "92%", c: "#9BB8E8", d: 0.31 },
                { w: "60%", c: "#4F88EB", d: 0.44 },
                { w: "78%", c: "#C9D8EE", d: 0.57 },
              ].map((line, i) => (
                <motion.div
                  key={i}
                  initial={reducedMotion ? false : { scaleX: 0, opacity: 0.3 }}
                  animate={
                    reducedMotion
                      ? { scaleX: 1, opacity: 1 }
                      : { scaleX: [0.2, 1, 1], opacity: [0.4, 1, 0.85] }
                  }
                  transition={{
                    duration: 1.8,
                    delay: line.d,
                    repeat: reducedMotion ? 0 : Infinity,
                    repeatDelay: 1.6,
                    ease: EASE_OUT,
                  }}
                  style={{ width: line.w, backgroundColor: line.c }}
                  className="h-1.5 origin-left rounded-full"
                />
              ))}
              <motion.span
                animate={reducedMotion ? {} : { opacity: [1, 0, 1] }}
                transition={{ duration: 0.9, repeat: Infinity }}
                className="mt-1 block h-2 w-1 bg-[#DCE6F5]"
              />
            </div>
          </div>
        </div>
        <div className="mx-auto h-1.5 w-[90%] rounded-b-lg bg-gradient-to-r from-[#8EA3C3] via-[#E1E8F2] to-[#8EA3C3]" />
      </div>

      {/* Companion Mobile App Frame */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15, ease: EASE_OUT }}
        className="col-span-4 rounded-2xl border-2 border-[#071F49] bg-[#F6F9FF] p-1.5 shadow-md"
      >
        <div className="mx-auto mb-1 h-1 w-6 rounded-full bg-[#071F49]/25" />
        <div className="space-y-1">
          <div className="rounded-lg bg-[#071F49] p-1.5">
            <div className="h-1.5 w-8 rounded-sm bg-white/90" />
            <div className="mt-1 h-1 w-5 rounded-sm bg-[#78A6FA]" />
          </div>
          <motion.div
            animate={reducedMotion ? {} : { y: [0, -2, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="flex items-center justify-between rounded border border-[#1250C2]/15 bg-white px-1.5 py-1"
          >
            <span className="h-2 w-2 rounded-full bg-[#1250C2]" />
            <span className="h-1.5 w-8 rounded-sm bg-[#1E335A]/60" />
          </motion.div>
          <div className="h-3 rounded bg-[#DCE5F2]/90" />
        </div>
      </motion.div>
    </div>
  );
}

function DigitalMarketingMockup({ reducedMotion }: { reducedMotion: boolean }) {
  const barHeights = [34, 52, 48, 72, 92];
  return (
    <div dir="ltr" className="grid grid-cols-12 gap-2.5">
      <div className="col-span-5 flex flex-col justify-between rounded-xl border border-[#1250C2]/15 bg-[#F8FAFF] p-2 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="text-[8px] font-bold uppercase tracking-wider text-[#1250C2]">
            Sponsored
          </span>
          <motion.span
            animate={reducedMotion ? {} : { scale: [1, 1.35, 1] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="h-1.5 w-1.5 rounded-full bg-[#1250C2]"
          />
        </div>
        <div className="relative my-1.5 overflow-hidden rounded-lg bg-gradient-to-br from-[#071F49] via-[#1250C2] to-[#1D5BC8] p-2 text-white">
          <div className="text-[9px] font-extrabold">Growth Campaign</div>
          <div className="text-[7px] text-[#DCE6F7]">3,840 Conversions</div>
          {!reducedMotion && (
            <motion.div
              animate={{ x: ["-100%", "180%"] }}
              transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 1.2 }}
              className="pointer-events-none absolute inset-y-0 w-10 -skew-x-12 bg-white/20"
            />
          )}
        </div>
        <div className="flex items-center justify-between rounded bg-[#071F49] px-2 py-1 text-[8px] font-bold text-white">
          <span>Active Funnel</span>
          <span>5.8x</span>
        </div>
      </div>

      <div className="col-span-7 flex flex-col justify-between rounded-xl border border-[#071F49]/15 bg-[#071F49] p-2 text-white">
        <div className="grid grid-cols-3 gap-1 text-center">
          {[
            { k: "Impr.", v: "420K" },
            { k: "CTR", v: "4.9%" },
            { k: "ROAS", v: "5.8x" },
          ].map((m) => (
            <div key={m.k} className="rounded bg-white/10 px-1 py-1">
              <div className="text-[7px] text-[#A8C1E6]">{m.k}</div>
              <div className="text-[10px] font-extrabold text-white">{m.v}</div>
            </div>
          ))}
        </div>

        <div className="mt-2 flex h-12 items-end justify-between gap-1.5 px-1">
          {barHeights.map((pct, i) => (
            <motion.div
              key={i}
              initial={reducedMotion ? false : { height: "15%" }}
              animate={{ height: `${pct}%` }}
              transition={{
                duration: 0.65,
                delay: i * 0.08,
                ease: EASE_OUT,
              }}
              className={`w-full rounded-t ${
                i === barHeights.length - 1
                  ? "bg-gradient-to-t from-[#3F82F5] to-[#DCE7F7]"
                  : "bg-[#2C64C4]"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function ProductDesignMockup({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div dir="ltr" className="rounded-xl border border-[#1250C2]/18 bg-[#EFF4FC] p-2">
      <div className="mb-1.5 flex items-center justify-between border-b border-[#071F49]/10 pb-1 text-[8px] font-bold text-[#2C4773]">
        <span>UI/UX Studio • Design Tokens</span>
        <span className="rounded bg-[#071F49] px-1.5 py-0.5 text-[7px] text-white">
          Wireframe → UI
        </span>
      </div>

      <div className="relative h-[88px] overflow-hidden rounded-lg border border-[#071F49]/15 bg-white">
        <div className="grid h-full grid-cols-12 gap-2 p-2">
          <div className="col-span-8 space-y-1.5">
            <div className="flex items-center justify-between">
              <div className="h-2 w-10 rounded bg-[#071F49]" />
              <div className="h-2 w-6 rounded-full bg-[#1250C2]" />
            </div>
            <div className="h-8 rounded-md bg-gradient-to-r from-[#071F49] to-[#1250C2] p-1.5">
              <div className="h-1.5 w-14 rounded bg-white/90" />
              <div className="mt-1 h-1 w-9 rounded bg-white/55" />
            </div>
            <div className="grid grid-cols-3 gap-1">
              <div className="h-3 rounded bg-[#DCE5F2]" />
              <div className="h-3 rounded bg-[#E7EDF6]" />
              <div className="h-3 rounded bg-[#1250C2]/20" />
            </div>
          </div>
          <div className="col-span-4 rounded-md border border-[#071F49]/20 bg-[#071F49] p-1.5">
            <div className="h-2 w-full rounded bg-white/20" />
            <div className="mt-1.5 h-6 rounded bg-[#2766D6]" />
            <div className="mt-1.5 h-2 w-3/4 rounded bg-[#DCE6F5]/80" />
          </div>
        </div>

        <motion.div
          animate={
            reducedMotion
              ? { width: "40%" }
              : { width: ["76%", "14%", "76%"] }
          }
          transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-y-0 left-0 overflow-hidden border-r-2 border-[#1250C2] bg-[#F8FAFF]"
        >
          <div className="h-full w-[280px] space-y-1.5 p-2">
            <div className="flex items-center justify-between">
              <div className="h-2 w-10 border border-dashed border-[#6D82A4]" />
              <div className="h-2 w-6 border border-dashed border-[#6D82A4]" />
            </div>
            <div className="h-8 rounded-md border border-dashed border-[#6D82A4] bg-[#E8EFFA]" />
            <div className="grid grid-cols-3 gap-1">
              <div className="h-3 border border-dashed border-[#6D82A4]" />
              <div className="h-3 border border-dashed border-[#6D82A4]" />
              <div className="h-3 border border-dashed border-[#6D82A4]" />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function BusinessGrowthMockup({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div dir="ltr" className="space-y-2">
      <div className="rounded-xl border border-[#1250C2]/15 bg-[#F8FAFF] p-2">
        <div className="mb-1 flex items-center justify-between">
          <span className="text-[9px] font-bold text-[#2C4773]">
            Annual Scale Trajectory
          </span>
          <span className="inline-flex items-center gap-0.5 rounded-full bg-[#1250C2]/10 px-1.5 py-0.5 text-[9px] font-extrabold text-[#1250C2]">
            <TrendingUp className="h-2.5 w-2.5" /> +184%
          </span>
        </div>

        <svg viewBox="0 0 240 60" className="h-[54px] w-full overflow-visible">
          {[16, 26, 38, 52].map((h, i) => (
            <rect
              key={i}
              x={14 + i * 56}
              y={58 - h}
              width="28"
              height={h}
              rx="4"
              fill={i === 3 ? "#1250C2" : i % 2 === 0 ? "#071F49" : "#9DB2D1"}
            />
          ))}
          <motion.path
            d="M 24 44 L 80 34 L 136 22 L 194 6"
            fill="none"
            stroke="#1250C2"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={reducedMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.1, ease: EASE_OUT }}
          />
          <circle cx="194" cy="6" r="4" fill="#071F49" />
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-1.5 text-center">
        {["Discovery", "Alliances", "Scale"].map((step, i) => (
          <motion.div
            key={step}
            initial={reducedMotion ? false : { opacity: 0.4, scale: 0.96 }}
            animate={
              reducedMotion
                ? { opacity: 1 }
                : { opacity: [0.6, 1, 0.6], borderColor: ["#DCE3EF", "#1250C2", "#DCE3EF"] }
            }
            transition={{
              duration: 2.4,
              delay: i * 0.65,
              repeat: reducedMotion ? 0 : Infinity,
            }}
            className="rounded-lg border border-[#DCE3EF] bg-white px-1.5 py-1.5 text-[8px] font-extrabold text-[#071F49]"
          >
            0{i + 1} · {step}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function AiAutomationMockup({ reducedMotion }: { reducedMotion: boolean }) {
  const links: Array<[number, number, number, number, number]> = [
    [26, 16, 98, 28, 0.0],
    [26, 42, 98, 28, 0.2],
    [26, 68, 98, 56, 0.4],
    [26, 42, 98, 56, 0.15],
    [98, 28, 174, 42, 0.55],
    [98, 56, 174, 42, 0.75],
    [174, 42, 234, 42, 0.95],
  ];
  const nodes: Array<[number, number, boolean]> = [
    [26, 16, false],
    [26, 42, false],
    [26, 68, false],
    [98, 28, true],
    [98, 56, true],
    [174, 42, true],
    [234, 42, true],
  ];

  return (
    <div dir="ltr" className="space-y-2 rounded-xl border border-[#071F49]/14 bg-[#071B3E] p-2.5 text-white">
      <svg viewBox="0 0 260 82" className="h-[68px] w-full">
        {links.map(([x1, y1, x2, y2, delay], i) => (
          <g key={i}>
            <line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="rgba(182, 206, 245, 0.28)"
              strokeWidth="1.4"
            />
            {!reducedMotion && (
              <motion.circle
                r="2.6"
                fill="#7EB2FF"
                animate={{ cx: [x1, x2], cy: [y1, y2], opacity: [0.3, 1, 0.3] }}
                transition={{
                  duration: 1.4,
                  delay,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            )}
          </g>
        ))}

        {nodes.map(([cx, cy, highlight], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r={highlight ? 7 : 5}
            fill={highlight ? "#1250C2" : "#DCE6F5"}
            stroke="#FFFFFF"
            strokeWidth="1.4"
          />
        ))}
      </svg>

      <div className="grid grid-cols-4 gap-1 text-center text-[7.5px] font-bold">
        <span className="rounded bg-white/10 py-1 text-[#D3E2FA]">Trigger</span>
        <span className="rounded bg-[#1250C2] py-1 text-white">AI Core</span>
        <span className="rounded bg-white/10 py-1 text-[#D3E2FA]">CRM Sync</span>
        <span className="rounded bg-[#1250C2]/80 py-1 text-white">Action</span>
      </div>
    </div>
  );
}

function StrategicPlanningMockup({ reducedMotion }: { reducedMotion: boolean }) {
  const nodes: Array<{ cx: number; cy: number; label: string; primary?: boolean }> = [
    { cx: 130, cy: 42, label: "Core Vision", primary: true },
    { cx: 42, cy: 18, label: "Market" },
    { cx: 218, cy: 18, label: "Product" },
    { cx: 42, cy: 68, label: "Channels" },
    { cx: 218, cy: 68, label: "ROI KPIs" },
  ];

  return (
    <div dir="ltr" className="space-y-2 rounded-xl border border-[#1250C2]/18 bg-[#F4F8FF] p-2.5">
      <div className="flex items-center justify-between text-[8px] font-bold text-[#071F49]">
        <span>Strategic Governance Mesh</span>
        <span className="rounded-full bg-[#1250C2] px-2 py-0.5 text-[7px] text-white">
          Aligned Q1–Q4
        </span>
      </div>

      <svg viewBox="0 0 260 84" className="h-[68px] w-full overflow-visible">
        {nodes.slice(1).map((n, i) => (
          <g key={n.label}>
            <motion.line
              x1={130}
              y1={42}
              x2={n.cx}
              y2={n.cy}
              stroke="#1250C2"
              strokeOpacity="0.45"
              strokeWidth="1.8"
              strokeDasharray="4 3"
              initial={reducedMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
            />
          </g>
        ))}

        {nodes.map((n) => (
          <g key={n.label}>
            <rect
              x={n.cx - 30}
              y={n.cy - 11}
              width="60"
              height="22"
              rx="11"
              fill={n.primary ? "#071F49" : "#FFFFFF"}
              stroke={n.primary ? "#1250C2" : "#9BB2D4"}
              strokeWidth="1.4"
            />
            <text
              x={n.cx}
              y={n.cy + 3}
              textAnchor="middle"
              fill={n.primary ? "#FFFFFF" : "#071F49"}
              fontSize="7.5"
              fontWeight="700"
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function HeroExperiencePreview({
  discipline,
  locale,
  reducedMotion,
  onClose,
}: HeroExperiencePreviewProps) {
  const dir = locale === "ar" ? "rtl" : "ltr";
  const ActionArrow = locale === "ar" ? ArrowLeft : ArrowRight;

  const renderInteractiveMockup = () => {
    switch (discipline.id) {
      case "software-engineering":
        return <SoftwareEngineeringMockup reducedMotion={reducedMotion} />;
      case "digital-marketing":
        return <DigitalMarketingMockup reducedMotion={reducedMotion} />;
      case "product-design":
        return <ProductDesignMockup reducedMotion={reducedMotion} />;
      case "business-growth":
        return <BusinessGrowthMockup reducedMotion={reducedMotion} />;
      case "ai-automation":
        return <AiAutomationMockup reducedMotion={reducedMotion} />;
      case "strategic-planning":
        return <StrategicPlanningMockup reducedMotion={reducedMotion} />;
    }
  };

  return (
    <div
      dir={dir}
      data-hero-ui="preview-card"
      data-hero-preview-id={discipline.id}
      className="rounded-2xl border border-[#1250C2]/22 bg-white/94 p-3 shadow-[0_24px_56px_-14px_rgba(7,31,73,0.28)] backdrop-blur-2xl sm:p-3.5"
    >
      <div className="mb-2.5 flex items-center justify-between gap-2 border-b border-[#071F49]/10 pb-2">
        <div className="min-w-0">
          <div className="text-[10px] font-bold uppercase tracking-wider text-[#1250C2]">
            {locale === "ar" ? discipline.categoryTag.ar : discipline.categoryTag.en}
          </div>
          <h2 className="truncate text-xs font-extrabold text-[#071F49] sm:text-sm">
            {locale === "ar" ? discipline.title.ar : discipline.title.en}
          </h2>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <Link
            href={discipline.href}
            data-hero-preview-explore="true"
            className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#071F49] to-[#1250C2] px-3 py-1 text-[10px] font-bold text-white shadow-xs transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1250C2]"
          >
            <span>{locale === "ar" ? "استكشف" : "Explore"}</span>
            <ActionArrow aria-hidden="true" className="h-3 w-3" />
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label={locale === "ar" ? "إغلاق المعاينة" : "Close Preview"}
            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[#071F49]/15 bg-[#F4F8FF] text-[#071F49] transition hover:bg-[#E2ECFA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1250C2]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {renderInteractiveMockup()}
    </div>
  );
}
