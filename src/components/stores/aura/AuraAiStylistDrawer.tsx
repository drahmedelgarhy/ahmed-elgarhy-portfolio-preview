"use client";

import React, { useState } from "react";
import { MessageSquare, Send, ShoppingBag, X } from "lucide-react";
import type { AuraProduct } from "@/data/aura-fashion";
import { formatDemoPrice, type DemoCurrency } from "@/data/store-demos";
import { withBasePath } from "@/lib/base-path";

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  suggestedProducts?: AuraProduct[];
}

interface AuraAiStylistDrawerProps {
  open: boolean;
  onClose: () => void;
  products: AuraProduct[];
  currency: DemoCurrency;
  locale: "ar" | "en";
  onAddProduct: (product: AuraProduct, colorId: string, size: string) => void;
  onTelemetry: (eventName: string, detail: string) => void;
}

export function AuraAiStylistDrawer({
  open,
  onClose,
  products,
  currency,
  locale,
  onAddProduct,
  onTelemetry,
}: AuraAiStylistDrawerProps) {
  const isAr = locale === "ar";
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text: isAr
        ? "مرحباً بك في مساعد AURA الذكي. أخبرني بالمناسبة أو الجو أو الميزانية وسأرشّح لك فوراً القطع المناسبة مع إمكانية إضافتها للحقيبة من داخل المحادثة."
        : "Welcome to AURA Spatial Concierge. Tell me your occasion, climate, or budget and I will curate exact pieces you can add to your bag instantly.",
    },
  ]);

  if (!open) return null;

  const generateReply = (query: string): ChatMessage => {
    const q = query.toLowerCase();
    let picks: AuraProduct[] = [];
    let text = "";

    if (
      q.includes("رسمي") ||
      q.includes("اجتماع") ||
      q.includes("رياض") ||
      q.includes("formal") ||
      q.includes("meeting")
    ) {
      picks = products.filter((p) =>
        ["aura-coat-tailored", "aura-shirt-linen", "aura-sneaker-kinetic"].includes(p.id)
      );
      text = isAr
        ? "لاقتراح إطلالة تنفيذية أنيقة ومناسبة لاجتماعات الرياض أو دبي أو القاهرة، أنصحك بهذه المجموعة المتناسقة (تستفيد أيضاً من خصم 15% عند طلبها كطقم كامل):"
        : "For an executive boardroom presence across Riyadh, Dubai, or Cairo, here is our tailored pairing (eligible for automatic 15% Complete-Look savings):";
    } else if (
      q.includes("سفر") ||
      q.includes("مطار") ||
      q.includes("travel") ||
      q.includes("winter") ||
      q.includes("شتاء")
    ) {
      picks = products.filter((p) =>
        ["aura-trench-obsidian", "aura-bag-weekender", "aura-knit-arch"].includes(p.id)
      );
      text = isAr
        ? "للسفر والانتقال العملي، هذه القطع مقاومة للتجعّد والمطر ومصممة لحمل اللاب توب وأغراضك بوزن خفيف:"
        : "For effortless business travel, these wrinkle-resistant weatherproof garments pair seamlessly with the 45L Cabin Weekender:";
    } else if (
      q.includes("دفع") ||
      q.includes("استلام") ||
      q.includes("تابي") ||
      q.includes("cod") ||
      q.includes("tabby") ||
      q.includes("شحن")
    ) {
      text = isAr
        ? "نوفّر الشحن السريع خلال 48 ساعة في مصر والسعودية والإمارات وقطر، مع الدفع عند الاستلام بعد المعاينة، أو Apple Pay / مدى / تقسيط Tabby 4 دفعات بدون فوائد، واستبدال مقاس مجاني خلال 14 يوماً."
        : "We deliver in 48h across Egypt, KSA, UAE & Qatar with Cash on Delivery (inspect first), Apple Pay, Mada, Tabby 4× installments, and free 14-day size exchange.";
    } else if (
      q.includes("هدية") ||
      q.includes("سعر") ||
      q.includes("اقتصادي") ||
      q.includes("gift") ||
      q.includes("budget")
    ) {
      picks = [...products].sort((a, b) => a.priceUsd - b.priceUsd).slice(0, 2);
      text = isAr
        ? "إليك أفضل قطعتين كبداية فاخرة أو هدية قيمة مع تغليف AURA الرسمي وخصم شحن عند الوصول لـ $250:"
        : "Here are our top two entry-luxury pieces crafted with full architectural finishing and signature gift packaging:";
    } else {
      picks = products.slice(0, 2);
      text = isAr
        ? "بناءً على طلبك، إليك أبرز قطعتين في كبسولة 2035 الأكثر طلباً الآن ويمكنك تجربتهما أيضاً في غرفة القياس الافتراضي:"
        : "Based on your request, here are the two flagship pieces from our 2035 capsule—you can also preview them inside the Virtual Try-On Studio:";
    }

    return {
      id: `concierge-${Date.now()}`,
      role: "assistant",
      text,
      suggestedProducts: picks,
    };
  };

  const handleSend = (textOverride?: string) => {
    const content = (textOverride ?? input).trim();
    if (!content) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      role: "user",
      text: content,
    };
    const reply = generateReply(content);
    setMessages((prev) => [...prev, userMsg, reply]);
    if (!textOverride) setInput("");
    onTelemetry("AiStylistQuery", content.slice(0, 60));
  };

  const quickPrompts = isAr
    ? [
        "رشّحلي طقم لاجتماع رسمي في الرياض",
        "أفضل قطع لسفر العمل والمطار",
        "تفاصيل الدفع عند الاستلام وتابي والشحن",
        "أفضل هدية فاخرة بسعر مناسب",
      ]
    : [
        "Recommend an executive outfit for Riyadh",
        "Best pieces for business travel",
        "COD, Tabby & 48h shipping details",
        "Best luxury gift under budget",
      ];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
    >
      <div className="flex h-full w-full max-w-md flex-col justify-between border-s border-white/15 bg-[#0A0D14]/95 text-[#F4F6FA] backdrop-blur-2xl shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/12 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#7CC9F5] shadow-[0_0_12px_#7CC9F5]" />
            <div>
              <div className="text-sm font-black">
                {isAr ? "مساعد المبيعات والتنسيق الذكي" : "AURA 24/7 AI Concierge"}
              </div>
              <div className="text-[11px] text-[#9CA7B8]">
                {isAr
                  ? "يرد بالذكاء على استفسارات المقاس والأسعار والشحن"
                  : "Instant styling recommendations & 1-click cart add"}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-white/15 p-1.5 text-white/80 hover:bg-white/10 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={
                msg.role === "user"
                  ? "ms-auto max-w-[85%] rounded-2xl bg-[#7CC9F5] px-4 py-2.5 text-xs font-bold text-[#07090D]"
                  : "me-auto max-w-[92%] space-y-3 rounded-2xl border border-white/12 bg-white/[0.05] px-4 py-3 text-xs leading-relaxed text-[#F4F6FA]"
              }
            >
              <p>{msg.text}</p>

              {msg.suggestedProducts && msg.suggestedProducts.length > 0 && (
                <div className="space-y-2 border-t border-white/10 pt-2.5">
                  {msg.suggestedProducts.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center justify-between gap-2.5 rounded-xl border border-white/12 bg-[#07090D]/80 p-2"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img
                          src={withBasePath(p.image)}
                          alt={p.title[locale]}
                          className="h-11 w-11 rounded-lg object-cover bg-[#ECEEF2] shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="truncate text-[11px] font-black text-white">
                            {p.title[locale]}
                          </div>
                          <div className="text-[11px] font-bold text-[#7CC9F5]">
                            {formatDemoPrice(p.priceUsd, currency, locale)}
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          onAddProduct(
                            p,
                            p.colors[0]?.id || "",
                            p.sizes.includes("M") ? "M" : p.sizes[0] || ""
                          )
                        }
                        className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[10px] font-black text-[#07090D] hover:bg-[#7CC9F5] cursor-pointer"
                      >
                        <ShoppingBag className="h-3 w-3" />
                        <span>{isAr ? "أضف" : "Add"}</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Quick Prompts */}
          <div className="flex flex-wrap gap-1.5 pt-2">
            {quickPrompts.map((qp) => (
              <button
                key={qp}
                type="button"
                onClick={() => handleSend(qp)}
                className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1.5 text-[11px] font-semibold text-[#D3DBE8] transition hover:border-[#7CC9F5] hover:text-[#7CC9F5] cursor-pointer"
              >
                {qp}
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2 border-t border-white/12 p-4"
        >
          <MessageSquare className="h-4 w-4 text-[#9CA7B8] shrink-0" />
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              isAr
                ? "اكتب سؤالك عن المقاس، الإطلالة، أو الدفع..."
                : "Ask about outfits, sizing, or payment..."
            }
            className="flex-1 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-white placeholder:text-[#9CA7B8] outline-none focus:border-[#7CC9F5]"
          />
          <button
            type="submit"
            aria-label={isAr ? "إرسال" : "Send"}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#7CC9F5] text-[#07090D] hover:bg-white cursor-pointer"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
