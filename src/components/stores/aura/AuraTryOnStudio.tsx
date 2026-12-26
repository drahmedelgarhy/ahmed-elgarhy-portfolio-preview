"use client";

import React, { useRef, useState } from "react";
import {
  CheckCircle2,
  MoveHorizontal,
  Scan,
  ShoppingBag,
} from "lucide-react";
import type { AuraProduct } from "@/data/aura-fashion";
import { formatDemoPrice, type DemoCurrency } from "@/data/store-demos";
import { withBasePath } from "@/lib/base-path";

interface AuraTryOnStudioProps {
  products: AuraProduct[];
  currency: DemoCurrency;
  locale: "ar" | "en";
  darkTheme: boolean;
  onAddToBag: (product: AuraProduct, colorId: string, size: string) => void;
  onTelemetry: (eventName: string, detail: string) => void;
}

export function AuraTryOnStudio({
  products,
  currency,
  locale,
  darkTheme,
  onAddToBag,
  onTelemetry,
}: AuraTryOnStudioProps) {
  const isAr = locale === "ar";
  const stageRef = useRef<HTMLDivElement>(null);
  const eligibleProducts = products.filter(
    (p) => p.tryOnEligible && p.tryOnImages
  );

  const [subjectMode, setSubjectMode] = useState<"man" | "woman">("man");
  const [selectedGarmentId, setSelectedGarmentId] = useState<string>(
    eligibleProducts[0]?.id || products[0]?.id || ""
  );
  const [selectedSize, setSelectedSize] = useState<string>("L");

  const [scanning, setScanning] = useState(false);
  const [splitPct, setSplitPct] = useState(72);
  const [isDraggingSplit, setIsDraggingSplit] = useState(false);

  const activeGarment =
    eligibleProducts.find((p) => p.id === selectedGarmentId) ||
    eligibleProducts[0] ||
    products[0];

  const baseImageUrl =
    subjectMode === "woman"
      ? withBasePath("/demos/aura/model-woman.jpg")
      : withBasePath("/demos/aura/model-man.jpg");

  const dressedImageUrl = activeGarment.tryOnImages
    ? withBasePath(activeGarment.tryOnImages[subjectMode])
    : baseImageUrl;

  const triggerScan = (
    nextGarmentId?: string,
    nextSubject?: "man" | "woman"
  ) => {
    const garment =
      eligibleProducts.find(
        (p) => p.id === (nextGarmentId ?? selectedGarmentId)
      ) || activeGarment;

    if (nextGarmentId) setSelectedGarmentId(nextGarmentId);
    if (nextSubject) setSubjectMode(nextSubject);

    setScanning(true);
    setSplitPct(80);
    onTelemetry(
      "SpatialTryOnScan",
      `${garment.title.en} on Studio ${nextSubject ?? subjectMode}`
    );

    setTimeout(() => {
      setScanning(false);
    }, 650);
  };

  const updateSplitFromPointer = (clientX: number) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.max(5, Math.min(95, Math.round(pct))));
  };

  const panelClass = darkTheme
    ? "border-white/[0.14] bg-white/[0.04] text-[#F4F6FA]"
    : "border-[#D5DBE5] bg-white/80 text-[#0A0B0F]";

  const subInk = darkTheme ? "text-[#9CA7B8]" : "text-[#525866]";

  return (
    <section
      id="aura-tryon-studio"
      className={`scroll-mt-24 overflow-hidden rounded-[32px] border p-5 backdrop-blur-2xl sm:p-8 ${panelClass}`}
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-current/10 pb-5">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.22em] text-[#7CC9F5] uppercase">
            <Scan className="h-3.5 w-3.5" />
            <span>
              {isAr
                ? "استوديو التلبيس الفعلي · REAL VIRTUAL TRY-ON"
                : "PHOTOREALISTIC VIRTUAL TRY-ON · 2035"}
            </span>
          </div>
          <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
            {isAr
              ? "جرّب القطعة ملبوسة فعلياً على الموديل وقارن قبل وبعد"
              : "See Every Garment Tailored On-Body — Interactive Before / After"}
          </h2>
          <p className={`max-w-2xl text-xs leading-relaxed sm:text-sm ${subInk}`}>
            {isAr
              ? "اختر الموديل الرجالي أو النسائي، وبدّل بين المعاطف والتريكو والقمصان لترى التفصيل الفعلي للقطعة على الجسم، ثم اسحب الستارة للمقارنة."
              : "Switch between studio male and female models, preview real photorealistic tailoring across pieces, and wipe across the frame to compare before and after."}
          </p>
        </div>

        <div className="rounded-2xl border border-[#7CC9F5]/30 bg-[#7CC9F5]/10 px-4 py-2 text-[11px] font-bold text-[#7CC9F5]">
          {isAr
            ? "في متجرك الفعلي: يدعم رفع صورة العميل عبر Vertex AI Virtual Try-On API"
            : "Production Ready: Connects to Vertex AI / Gemini Try-On API for customer selfies"}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        {/* LEFT/START: Full-Frame Photorealistic Split-Curtain Stage */}
        <div className="space-y-3 lg:col-span-6">
          <div
            ref={stageRef}
            onPointerDown={(e) => {
              setIsDraggingSplit(true);
              updateSplitFromPointer(e.clientX);
            }}
            onPointerMove={(e) => {
              if (!isDraggingSplit) return;
              updateSplitFromPointer(e.clientX);
            }}
            onPointerUp={() => setIsDraggingSplit(false)}
            onPointerLeave={() => setIsDraggingSplit(false)}
            className="relative mx-auto aspect-[3/4] max-w-md select-none overflow-hidden rounded-[28px] border border-white/20 bg-[#12151C] shadow-[0_28px_70px_-20px_rgba(0,0,0,0.85)] cursor-ew-resize touch-none"
          >
            {/* Base Un-dressed Studio Portrait */}
            <img
              src={baseImageUrl}
              alt={isAr ? "الموديل قبل اللبس" : "Model Before"}
              draggable={false}
              className="h-full w-full object-cover object-top"
            />

            {/* Full-Frame Photorealistic Dressed Portrait (Clipped by Split Curtain) */}
            <div
              style={{
                clipPath: `inset(0 ${100 - splitPct}% 0 0)`,
              }}
              className="pointer-events-none absolute inset-0"
            >
              <img
                src={dressedImageUrl}
                alt={activeGarment.title[locale]}
                draggable={false}
                className="h-full w-full object-cover object-top"
              />
            </div>

            {/* Clean Vertical Split Line (Sits BEHIND top/bottom badges at z-10) */}
            {!scanning && (
              <div
                style={{ left: `${splitPct}%` }}
                className="pointer-events-none absolute inset-y-0 z-10 w-[2px] -translate-x-1/2 bg-white/85 shadow-[0_0_14px_rgba(255,255,255,0.75)]"
              >
                <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white bg-[#0A0D14]/90 text-white shadow-xl backdrop-blur-md">
                  <MoveHorizontal className="h-4 w-4" />
                </div>
              </div>
            )}

            {/* Holographic Scan Sweep on Garment Change */}
            {scanning && (
              <div className="pointer-events-none absolute inset-0 z-20 bg-[#7CC9F5]/10 backdrop-blur-[1px]">
                <div className="animate-pulse absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-gradient-to-r from-transparent via-[#7CC9F5] to-transparent shadow-[0_0_26px_8px_rgba(124,201,245,0.7)]" />
              </div>
            )}

            {/* Top Clean Status Badges (z-20 so divider NEVER overlaps text) */}
            <div className="pointer-events-none absolute top-3 inset-x-3 z-20 flex items-center justify-between gap-2 text-[10px] font-bold">
              <span className="inline-flex items-center gap-1 rounded-full border border-[#7CC9F5]/45 bg-[#07090D]/85 px-3 py-1 text-[#7CC9F5] backdrop-blur-md">
                <CheckCircle2 className="h-3 w-3 shrink-0" />
                <span>
                  {scanning
                    ? isAr
                      ? "جارٍ التلبيس..."
                      : "FITTING..."
                    : isAr
                      ? "ملبوس فعلياً · 98% تطابق"
                      : "FITTED ON-BODY · 98%"}
                </span>
              </span>

              <span className="truncate rounded-full border border-white/25 bg-[#07090D]/85 px-3 py-1 text-white backdrop-blur-md">
                {activeGarment.title[locale]}
              </span>
            </div>

            {/* Bottom Interactive Before / After Curtain Control */}
            <div
              onPointerDown={(e) => e.stopPropagation()}
              className="absolute bottom-3 inset-x-3 z-20 rounded-2xl border border-white/20 bg-[#07090D]/85 px-4 py-2.5 backdrop-blur-xl"
            >
              <div className="mb-1 flex items-center justify-between text-[10px] font-bold text-white/90">
                <span>{isAr ? "بالقطعة (بعد)" : "After (Dressed)"}</span>
                <span>{splitPct}%</span>
                <span>{isAr ? "الأصل (قبل)" : "Before"}</span>
              </div>
              <input
                type="range"
                min={5}
                max={95}
                value={splitPct}
                onChange={(e) => setSplitPct(Number(e.target.value))}
                aria-label={isAr ? "مقارنة قبل وبعد" : "Before After Curtain"}
                className="w-full accent-[#7CC9F5] cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* RIGHT/END: Model Selector, Garment Cards & Instant Add to Bag */}
        <div className="flex flex-col justify-between space-y-6 lg:col-span-6">
          <div className="space-y-5">
            {/* 1. Studio Subject Switcher */}
            <div className="space-y-2">
              <div className="text-xs font-extrabold tracking-wider uppercase opacity-80">
                {isAr ? "اختر موديل العرض" : "Select Studio Model"}
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  {
                    id: "man" as const,
                    ar: "موديل رجالي",
                    en: "Male Model",
                    thumb: "/demos/aura/model-man.jpg",
                  },
                  {
                    id: "woman" as const,
                    ar: "موديل نسائي",
                    en: "Female Model",
                    thumb: "/demos/aura/model-woman.jpg",
                  },
                ].map((opt) => {
                  const active = subjectMode === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => triggerScan(undefined, opt.id)}
                      className={`flex items-center gap-3 rounded-2xl border p-2.5 text-start transition cursor-pointer ${
                        active
                          ? "border-[#7CC9F5] bg-[#7CC9F5]/18 text-[#7CC9F5]"
                          : darkTheme
                            ? "border-white/15 bg-white/[0.04] text-white/85 hover:border-white/40"
                            : "border-[#D5DBE5] bg-white text-[#0A0B0F] hover:border-[#0A0B0F]"
                      }`}
                    >
                      <img
                        src={withBasePath(opt.thumb)}
                        alt={isAr ? opt.ar : opt.en}
                        className="h-12 w-12 rounded-xl object-cover object-top shrink-0"
                      />
                      <div className="text-xs font-black">
                        {isAr ? opt.ar : opt.en}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Photorealistic Garment Switcher */}
            <div className="space-y-2">
              <div className="text-xs font-extrabold tracking-wider uppercase opacity-80">
                {isAr
                  ? "اضغط على أي قطعة لتلبيسها للموديل فوراً"
                  : "Click Any Garment to Dress the Model Live"}
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {eligibleProducts.map((p) => {
                  const active = p.id === activeGarment.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => triggerScan(p.id)}
                      className={`flex items-center gap-3 rounded-2xl border p-2.5 text-start transition cursor-pointer ${
                        active
                          ? "border-[#7CC9F5] bg-[#7CC9F5]/14"
                          : darkTheme
                            ? "border-white/12 bg-white/[0.03] hover:border-white/35"
                            : "border-[#D5DBE5] bg-white hover:border-[#0A0B0F]"
                      }`}
                    >
                      <img
                        src={withBasePath(p.image)}
                        alt={p.title[locale]}
                        className="h-14 w-14 rounded-xl object-cover bg-[#ECEEF2] shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-xs font-black">
                          {p.title[locale]}
                        </div>
                        <div className="mt-0.5 text-[11px] font-bold text-[#7CC9F5]">
                          {formatDemoPrice(p.priceUsd, currency, locale)}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Size & Fit Notes */}
            <div
              className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 ${
                darkTheme
                  ? "border-white/12 bg-white/[0.03]"
                  : "border-[#D5DBE5] bg-white"
              }`}
            >
              <div className="text-xs font-bold">
                {isAr ? "اختر المقاس المطلوب:" : "Select Tailored Size:"}
              </div>
              <div className="flex items-center gap-2">
                {activeGarment.sizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={
                      selectedSize === sz
                        ? "min-w-9 rounded-full bg-[#7CC9F5] px-3 py-1 text-xs font-black text-[#07090D] cursor-pointer"
                        : "min-w-9 rounded-full border border-current/25 px-3 py-1 text-xs font-bold opacity-80 hover:border-[#7CC9F5] cursor-pointer"
                    }
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Primary Add to Bag Action */}
          <button
            type="button"
            onClick={() =>
              onAddToBag(
                activeGarment,
                activeGarment.colors[0]?.id || "",
                selectedSize
              )
            }
            className={
              darkTheme
                ? "flex w-full items-center justify-center gap-2 rounded-full bg-[#F4F6FA] px-6 py-4 text-xs font-black tracking-wide text-[#07090D] shadow-lg transition hover:bg-white cursor-pointer"
                : "flex w-full items-center justify-center gap-2 rounded-full bg-[#0A0B0F] px-6 py-4 text-xs font-black tracking-wide text-white shadow-lg transition hover:bg-[#1E222A] cursor-pointer"
            }
          >
            <ShoppingBag className="h-4 w-4" />
            <span>
              {isAr
                ? `أضف "${activeGarment.title.ar}" للحقيبة الآن (مقاس ${selectedSize})`
                : `Add ${activeGarment.title.en} to Bag (Size ${selectedSize})`}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
