"use client";

import React, { useMemo, useState } from "react";
import { Check, Layers, ShoppingBag, Tag } from "lucide-react";
import type { AuraProduct } from "@/data/aura-fashion";
import { formatDemoPrice, type DemoCurrency } from "@/data/store-demos";
import { withBasePath } from "@/lib/base-path";

interface AuraOutfitBuilderProps {
  products: AuraProduct[];
  currency: DemoCurrency;
  locale: "ar" | "en";
  darkTheme: boolean;
  onAddCompleteLook: (
    selections: Array<{ product: AuraProduct; colorId: string; size: string }>
  ) => void;
}

export function AuraOutfitBuilder({
  products,
  currency,
  locale,
  darkTheme,
  onAddCompleteLook,
}: AuraOutfitBuilderProps) {
  const isAr = locale === "ar";
  const coats = products.filter((p) => p.category === "coats");
  const tops = products.filter((p) => p.category === "tops");
  const gear = products.filter((p) => p.category === "footwear");

  const [coatId, setCoatId] = useState(coats[0]?.id || "");
  const [topId, setTopId] = useState(tops[0]?.id || "");
  const [gearId, setGearId] = useState(gear[0]?.id || "");
  const [addedFlash, setAddedFlash] = useState(false);

  const selectedCoat = coats.find((p) => p.id === coatId) || coats[0];
  const selectedTop = tops.find((p) => p.id === topId) || tops[0];
  const selectedGear = gear.find((p) => p.id === gearId) || gear[0];

  const bundleItems = useMemo(
    () => [selectedCoat, selectedTop, selectedGear].filter(Boolean),
    [selectedCoat, selectedTop, selectedGear]
  );

  const originalTotalUsd = useMemo(
    () => bundleItems.reduce((sum, p) => sum + p.priceUsd, 0),
    [bundleItems]
  );
  const savingsUsd = Math.round(originalTotalUsd * 0.15);
  const discountedTotalUsd = originalTotalUsd - savingsUsd;

  const panelClass = darkTheme
    ? "border-white/[0.14] bg-white/[0.04] text-[#F4F6FA]"
    : "border-[#D5DBE5] bg-white/75 text-[#0A0B0F]";

  const cardClass = darkTheme
    ? "border-white/[0.12] bg-[#0B0F17]/90"
    : "border-[#D5DBE5] bg-white/90";

  const subInk = darkTheme ? "text-[#9CA7B8]" : "text-[#525866]";

  const handleAddBundle = () => {
    onAddCompleteLook(
      bundleItems.map((p) => ({
        product: p,
        colorId: p.colors[0]?.id || "",
        size: p.sizes.includes("M") ? "M" : p.sizes[0] || "",
      }))
    );
    setAddedFlash(true);
    setTimeout(() => setAddedFlash(false), 1800);
  };

  return (
    <section
      id="aura-outfit-builder"
      className={`scroll-mt-24 rounded-[32px] border p-5 backdrop-blur-2xl sm:p-8 ${panelClass}`}
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-current/10 pb-5">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.22em] text-[#7CC9F5] uppercase">
            <Layers className="h-3.5 w-3.5" />
            <span>
              {isAr
                ? "مضاعفة قيمة السلة تلقائياً (AOV BOOSTER)"
                : "COMPLETE-LOOK BUNDLE ENGINE · -15%"}
            </span>
          </div>
          <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
            {isAr
              ? "منسّق الإطلالة الكاملة — كوّن طقمك واحصل على خصم 15% فوري"
              : "Curate Your 3-Piece Look — Unlock Instant 15% Savings"}
          </h2>
          <p className={`max-w-2xl text-xs sm:text-sm ${subInk}`}>
            {isAr
              ? "اختر المعطف + القطعة الداخلية + الحذاء أو الحقيبة؛ يحسب المتجر خصم الباقة تلقائياً ويرفع متوسط طلب العميل من قطعة إلى 3 قطع."
              : "Pair outerwear, core knitwear, and footwear/bag into one coordinated order with automatic 15% bundle pricing."}
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-2xl border border-[#7CC9F5]/40 bg-[#7CC9F5]/10 px-4 py-2 text-xs font-black text-[#7CC9F5]">
          <Tag className="h-4 w-4" />
          <span>
            {isAr
              ? `توفير ${formatDemoPrice(savingsUsd, currency, locale)} على الطقم`
              : `Save ${formatDemoPrice(savingsUsd, currency, locale)} on Bundle`}
          </span>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {[
          {
            slotLabel: isAr ? "الطبقة الخارجية" : "Outerwear Layer",
            options: coats,
            selected: selectedCoat,
            onSelect: setCoatId,
          },
          {
            slotLabel: isAr ? "القطعة الأساسية" : "Core Layer",
            options: tops,
            selected: selectedTop,
            onSelect: setTopId,
          },
          {
            slotLabel: isAr ? "الحذاء أو الحقيبة" : "Footwear & Carry",
            options: gear,
            selected: selectedGear,
            onSelect: setGearId,
          },
        ].map((slot) => {
          if (!slot.selected) return null;
          return (
            <div
              key={slot.slotLabel}
              className={`flex flex-col justify-between rounded-3xl border p-4 ${cardClass}`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider opacity-75">
                  <span>{slot.slotLabel}</span>
                  <span>
                    {formatDemoPrice(slot.selected.priceUsd, currency, locale)}
                  </span>
                </div>

                <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-[#ECEEF2]">
                  <img
                    src={withBasePath(slot.selected.image)}
                    alt={slot.selected.title[locale]}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="text-sm font-black">
                  {slot.selected.title[locale]}
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-1.5">
                {slot.options.map((opt) => {
                  const active = opt.id === slot.selected.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => slot.onSelect(opt.id)}
                      className={
                        active
                          ? "truncate rounded-xl border border-[#7CC9F5] bg-[#7CC9F5]/20 px-2.5 py-2 text-[11px] font-black text-[#7CC9F5] cursor-pointer"
                          : "truncate rounded-xl border border-current/15 px-2.5 py-2 text-[11px] font-semibold opacity-75 hover:opacity-100 cursor-pointer"
                      }
                    >
                      {opt.title[locale]}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Pricing Summary & Add Complete Look Bar */}
      <div
        className={`mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center ${cardClass}`}
      >
        <div className="space-y-1">
          <div className={`text-xs font-bold ${subInk}`}>
            {isAr
              ? "إجمالي الطقم المكون من 3 قطع (بدلاً من "
              : "Complete 3-Piece Look Total (Instead of "}
            <span className="line-through">
              {formatDemoPrice(originalTotalUsd, currency, locale)}
            </span>
            {isAr ? ")" : ")"}
          </div>
          <div className="flex flex-wrap items-baseline gap-3">
            <span className="text-3xl font-black text-[#7CC9F5]">
              {formatDemoPrice(discountedTotalUsd, currency, locale)}
            </span>
            <span className="text-xs font-extrabold">
              {isAr
                ? `خصم تلقائي 15% · وفرّت ${formatDemoPrice(savingsUsd, currency, locale)}`
                : `15% Bundle Discount Applied`}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleAddBundle}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F4F6FA] px-7 py-3.5 text-xs font-black text-[#07090D] shadow-lg transition hover:bg-white cursor-pointer"
        >
          {addedFlash ? (
            <>
              <Check className="h-4 w-4" />
              <span>
                {isAr
                  ? "تمت إضافة الطقم بالكامل بخصم 15%!"
                  : "Complete Look Added (-15%)!"}
              </span>
            </>
          ) : (
            <>
              <ShoppingBag className="h-4 w-4" />
              <span>
                {isAr
                  ? "أضف الطقم بالكامل للحقيبة الآن"
                  : "Add Complete Look to Bag"}
              </span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}
