"use client";

import React, { useState } from "react";
import {
  Activity,
  BarChart3,
  CheckCircle2,
  MessageCircle,
  Package,
  Store,
  X,
} from "lucide-react";
import type {
  AuraOrder,
  AuraProduct,
  AuraTelemetryEvent,
} from "@/data/aura-fashion";
import { formatDemoPrice, type DemoCurrency } from "@/data/store-demos";
import { withBasePath } from "@/lib/base-path";

interface AuraMerchantAdminModalProps {
  open: boolean;
  onClose: () => void;
  orders: AuraOrder[];
  products: AuraProduct[];
  telemetryEvents: AuraTelemetryEvent[];
  currency: DemoCurrency;
  locale: "ar" | "en";
  onUpdateOrderStatus: (
    orderId: string,
    status: "new" | "confirmed" | "shipped"
  ) => void;
  onUpdateProduct: (
    productId: string,
    patch: { priceUsd?: number; stockCount?: number }
  ) => void;
}

export function AuraMerchantAdminModal({
  open,
  onClose,
  orders,
  products,
  telemetryEvents,
  currency,
  locale,
  onUpdateOrderStatus,
  onUpdateProduct,
}: AuraMerchantAdminModalProps) {
  const isAr = locale === "ar";
  const [tab, setTab] = useState<"orders" | "catalog" | "tracking">("orders");

  if (!open) return null;

  const totalRevenueUsd = orders.reduce((s, o) => s + o.totalUsd, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-md sm:p-6"
      role="dialog"
      aria-modal="true"
    >
      <div className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-[28px] border border-white/15 bg-[#0A0E15] text-[#F4F6FA] shadow-2xl">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/12 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#7CC9F5]/35 bg-[#7CC9F5]/15 text-[#7CC9F5]">
              <Store className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-black sm:text-lg">
                {isAr
                  ? "لوحة تحكم التاجر التفاعلية (Live Merchant OS)"
                  : "Live Merchant Control Center (Demo OS)"}
              </h2>
              <p className="text-[11px] text-[#9CA7B8]">
                {isAr
                  ? "أي طلب تجريبه هنا يظهر فوراً — ويمكنك تعديل الأسعار والمخزون ومشاهدة التغيير لحظياً في المتجر"
                  : "Orders placed in the store appear instantly here—edit prices & stock live and watch the storefront update."}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-white/15 p-2 text-white/80 hover:bg-white/10 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Summary KPIs + Tab Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-white/[0.02] px-6 py-3">
          <div className="flex flex-wrap items-center gap-2">
            {[
              {
                id: "orders" as const,
                icon: Package,
                ar: `الطلبات الحية (${orders.length})`,
                en: `Live Orders (${orders.length})`,
              },
              {
                id: "catalog" as const,
                icon: Store,
                ar: "تعديل الأسعار والمخزون لحظياً",
                en: "Live Price & Stock Editor",
              },
              {
                id: "tracking" as const,
                icon: Activity,
                ar: `تتبّع الإعلانات (${telemetryEvents.length})`,
                en: `Pixel & GA4 Telemetry (${telemetryEvents.length})`,
              },
            ].map((t) => {
              const Icon = t.icon;
              const active = tab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={
                    active
                      ? "inline-flex items-center gap-2 rounded-full bg-[#7CC9F5] px-4 py-2 text-xs font-black text-[#07090D] cursor-pointer"
                      : "inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-bold text-white/80 hover:border-white/40 cursor-pointer"
                  }
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{isAr ? t.ar : t.en}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-4 text-xs">
            <div>
              <span className="text-[#9CA7B8]">
                {isAr ? "إجمالي المبيعات التجريبية: " : "Revenue: "}
              </span>
              <span className="font-black text-[#7CC9F5]">
                {formatDemoPrice(totalRevenueUsd, currency, locale)}
              </span>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {tab === "orders" && (
            <div className="space-y-3">
              {orders.map((order) => {
                const whatsappMsg = encodeURIComponent(
                  `مرحباً ${order.customerName}، تم تأكيد طلبك رقم ${order.id} من متجر AURA ATELIER بقيمة $${order.totalUsd} وجارٍ تجهيزه للشحن إلى ${order.city}.`
                );

                return (
                  <div
                    key={order.id}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-white/12 bg-white/[0.03] p-4 sm:flex-row sm:items-center"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="text-xs font-black text-[#7CC9F5]">
                          {order.id}
                        </span>
                        <span className="text-sm font-black text-white">
                          {order.customerName}
                        </span>
                        <span className="text-[11px] text-[#9CA7B8]">
                          {order.city} · {order.createdAt}
                        </span>
                      </div>
                      <p className="text-xs text-white/75">
                        {order.items
                          .map((i) => `${i.title} (${i.size} · ${i.color}) ×${i.qty}`)
                          .join(" + ")}
                      </p>
                      <div className="text-xs font-extrabold text-white">
                        {formatDemoPrice(order.totalUsd, currency, locale)} ·{" "}
                        {order.paymentMethod.toUpperCase()} · {order.phone}
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-wrap items-center gap-2">
                      <select
                        value={order.status}
                        onChange={(e) =>
                          onUpdateOrderStatus(
                            order.id,
                            e.target.value as "new" | "confirmed" | "shipped"
                          )
                        }
                        className="rounded-full border border-white/20 bg-[#121722] px-3 py-1.5 text-xs font-bold text-white outline-none"
                      >
                        <option value="new">
                          {isAr ? "طلب جديد" : "New"}
                        </option>
                        <option value="confirmed">
                          {isAr ? "تم التأكيد" : "Confirmed"}
                        </option>
                        <option value="shipped">
                          {isAr ? "تم الشحن" : "Shipped"}
                        </option>
                      </select>

                      <a
                        href={`https://wa.me/${order.phone.replace(/[^\d]/g, "")}?text=${whatsappMsg}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#7CC9F5]/40 bg-[#7CC9F5]/15 px-3.5 py-1.5 text-xs font-bold text-[#7CC9F5] hover:bg-[#7CC9F5] hover:text-[#07090D]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>
                          {isAr ? "تأكيد واتساب للعميل" : "WhatsApp Confirm"}
                        </span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {tab === "catalog" && (
            <div className="grid gap-4 sm:grid-cols-2">
              {products.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-white/12 bg-white/[0.03] p-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={withBasePath(p.image)}
                      alt={p.title[locale]}
                      className="h-14 w-14 rounded-xl object-cover bg-[#ECEEF2] shrink-0"
                    />
                    <div className="min-w-0 space-y-1">
                      <div className="truncate text-xs font-black text-white">
                        {p.title[locale]}
                      </div>
                      <div className="text-[11px] text-[#9CA7B8]">
                        {formatDemoPrice(p.priceUsd, currency, locale)} ·{" "}
                        {isAr ? `المخزون: ${p.stockCount}` : `Stock: ${p.stockCount}`}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateProduct(p.id, {
                            priceUsd: Math.max(20, Math.round(p.priceUsd * 0.85)),
                          })
                        }
                        className="rounded-lg border border-[#7CC9F5]/40 bg-[#7CC9F5]/15 px-2.5 py-1 text-[10px] font-black text-[#7CC9F5] hover:bg-[#7CC9F5] hover:text-[#07090D] cursor-pointer"
                      >
                        {isAr ? "خصم -15%" : "-15% Sale"}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateProduct(p.id, {
                            priceUsd: p.priceUsd + 20,
                            stockCount: p.stockCount + 5,
                          })
                        }
                        className="rounded-lg border border-white/20 px-2.5 py-1 text-[10px] font-bold text-white/85 hover:border-white cursor-pointer"
                      >
                        + {formatDemoPrice(20, currency, locale)} / +5
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "tracking" && (
            <div className="space-y-5">
              <div className="grid gap-3 sm:grid-cols-4">
                {[
                  { name: "Meta Pixel", status: "Connected & Verified" },
                  { name: "Server-Side CAPI", status: "Active Deduplication" },
                  { name: "GA4 Enhanced E-Com", status: "Streaming Events" },
                  { name: "Google Tag Manager", status: "Container Live" },
                ].map((sig) => (
                  <div
                    key={sig.name}
                    className="rounded-2xl border border-white/12 bg-white/[0.03] p-4"
                  >
                    <div className="flex items-center gap-2 text-xs font-black text-white">
                      <CheckCircle2 className="h-4 w-4 text-[#7CC9F5]" />
                      <span>{sig.name}</span>
                    </div>
                    <div className="mt-1 text-[11px] text-[#9CA7B8]">
                      {sig.status}
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-white/12 bg-white/[0.02] p-4 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-black text-white">
                  <BarChart3 className="h-4 w-4 text-[#7CC9F5]" />
                  <span>
                    {isAr
                      ? "سجل الأحداث المرسلة في هذه الجلسة الحية:"
                      : "Live Session Event Stream:"}
                  </span>
                </div>
                <ul className="space-y-2">
                  {telemetryEvents.map((ev) => (
                    <li
                      key={ev.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#07090D] px-3.5 py-2 text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-black text-[#7CC9F5]">
                          {ev.event}
                        </span>
                        <span className="text-white/80">{ev.detail}</span>
                      </div>
                      <span className="text-[11px] text-[#9CA7B8]">
                        {ev.channel} · {ev.timestamp}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
