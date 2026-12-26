"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  Globe,
  Layers,
  MessageSquare,
  Minus,
  Moon,
  Plus,
  RotateCcw,
  Scan,
  Search,
  ShieldCheck,
  ShoppingBag,
  Store,
  Sun,
  Trash2,
  Truck,
  X,
  ZoomIn,
} from "lucide-react";
import {
  AURA_CATEGORIES,
  AURA_PRODUCTS,
  INITIAL_DEMO_ORDERS,
  type AuraCategory,
  type AuraOrder,
  type AuraProduct,
  type AuraTelemetryEvent,
} from "@/data/aura-fashion";
import { formatDemoPrice, type DemoCurrency } from "@/data/store-demos";
import { useLocale } from "@/i18n/LocaleContext";
import { withBasePath } from "@/lib/base-path";
import { trackDemoInteraction, trackViewContent } from "@/lib/analytics/tracking";
import { AuraTryOnStudio } from "./aura/AuraTryOnStudio";
import { AuraOutfitBuilder } from "./aura/AuraOutfitBuilder";
import { AuraAiStylistDrawer } from "./aura/AuraAiStylistDrawer";
import { AuraMerchantAdminModal } from "./aura/AuraMerchantAdminModal";

interface AuraCartItem {
  key: string;
  product: AuraProduct;
  colorId: string;
  colorLabel: string;
  colorHex: string;
  cssFilter: string;
  size: string;
  qty: number;
}

export function AuraFashionStoreClient() {
  const { locale, toggleLocale } = useLocale();
  const isAr = locale === "ar";
  const DirectionalArrow = isAr ? ArrowLeft : ArrowRight;

  // Storefront Display Mode (Defaults to 2035 Far-Future Obsidian Chrome)
  const [darkTheme, setDarkTheme] = useState(true);
  const [currency, setCurrency] = useState<DemoCurrency>("SAR");
  const [category, setCategory] = useState<AuraCategory>("all");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Mutable Live Store Catalog & Merchant Orders (connected to Live Admin OS)
  const [products, setProducts] = useState<AuraProduct[]>(AURA_PRODUCTS);
  const [orders, setOrders] = useState<AuraOrder[]>(INITIAL_DEMO_ORDERS);
  const [telemetryEvents, setTelemetryEvents] = useState<AuraTelemetryEvent[]>([
    {
      id: "init-view",
      event: "ViewContent",
      channel: "Meta Pixel + GA4",
      detail: "AURA ATELIER 2035 Capsule Storefront Loaded",
      timestamp: "LIVE",
    },
  ]);

  // Per-product selected finish & size
  const [selectedColor, setSelectedColor] = useState<Record<string, string>>(() => {
    const map: Record<string, string> = {};
    for (const p of AURA_PRODUCTS) map[p.id] = p.colors[0]?.id || "";
    return map;
  });

  const [selectedSize, setSelectedSize] = useState<Record<string, string>>(() => {
    const map: Record<string, string> = {};
    for (const p of AURA_PRODUCTS) {
      map[p.id] = p.sizes.includes("M") ? "M" : p.sizes[0] || "";
    }
    return map;
  });

  // 3D Card Hover Tilt
  const [hoveredTilt, setHoveredTilt] = useState<{
    id: string;
    rx: number;
    ry: number;
  } | null>(null);

  // Quick Inspect Modal with Optical 2.6x Fabric Loupe
  const [quickViewProduct, setQuickViewProduct] = useState<AuraProduct | null>(
    null
  );
  const [loupe, setLoupe] = useState<{ active: boolean; x: number; y: number }>({
    active: false,
    x: 50,
    y: 50,
  });

  // Drawers & Modals
  const [aiOpen, setAiOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);

  // Bag & Conversion Boosters
  const [cart, setCart] = useState<AuraCartItem[]>([]);
  const [bundleQualified, setBundleQualified] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerCity, setCustomerCity] = useState("");
  const [payMethod, setPayMethod] = useState<"cod" | "apple_mada" | "tabby">(
    "cod"
  );
  const [confirmedOrderId, setConfirmedOrderId] = useState<string | null>(null);

  const pushTelemetry = (event: string, detail: string) => {
    setTelemetryEvents((prev) => [
      {
        id: `ev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        event,
        channel: "Meta Pixel + CAPI + GA4",
        detail,
        timestamp: new Date().toLocaleTimeString("en-GB", { hour12: false }),
      },
      ...prev.slice(0, 14),
    ]);
  };

  useEffect(() => {
    trackViewContent({
      contentId: "demo-fashion-aura-2035",
      contentName: "AURA ATELIER 2035 Storefront",
      contentCategory: "ecommerce_live_demo",
      locale,
    });
  }, [locale]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((item) => {
      const catOk = category === "all" || item.category === category;
      if (!catOk) return false;
      if (!q) return true;
      return (
        item.title.ar.toLowerCase().includes(q) ||
        item.title.en.toLowerCase().includes(q) ||
        item.subtitle.ar.toLowerCase().includes(q) ||
        item.subtitle.en.toLowerCase().includes(q)
      );
    });
  }, [products, category, searchQuery]);

  const bagCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const rawSubtotalUsd = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.priceUsd * item.qty, 0),
    [cart]
  );

  const hasCompleteLookDiscount = bundleQualified || bagCount >= 3;
  const discountUsd = hasCompleteLookDiscount
    ? Math.round(rawSubtotalUsd * 0.15)
    : 0;
  const finalTotalUsd = Math.max(0, rawSubtotalUsd - discountUsd);
  const freeShippingThresholdUsd = 250;
  const freeShippingUnlocked = finalTotalUsd >= freeShippingThresholdUsd;
  const remainingForFreeShippingUsd = Math.max(
    0,
    freeShippingThresholdUsd - finalTotalUsd
  );

  // Upsell suggestion: pick an item not currently in the bag
  const upsellProduct = useMemo(() => {
    const inBagIds = new Set(cart.map((c) => c.product.id));
    return products.find((p) => !inBagIds.has(p.id)) || null;
  }, [cart, products]);

  const addSingleToBag = (
    product: AuraProduct,
    colorIdOverride?: string,
    sizeOverride?: string
  ) => {
    const cId = colorIdOverride || selectedColor[product.id] || product.colors[0]?.id || "";
    const colorObj =
      product.colors.find((c) => c.id === cId) || product.colors[0];
    const sz = sizeOverride || selectedSize[product.id] || product.sizes[0] || "";
    const key = `${product.id}::${colorObj.id}::${sz}`;

    setCart((prev) => {
      const idx = prev.findIndex((i) => i.key === key);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        return next;
      }
      return [
        ...prev,
        {
          key,
          product,
          colorId: colorObj.id,
          colorLabel: colorObj.label[locale],
          colorHex: colorObj.hex,
          cssFilter: colorObj.cssFilter,
          size: sz,
          qty: 1,
        },
      ];
    });

    setConfirmedOrderId(null);
    setQuickViewProduct(null);
    setBagOpen(true);

    trackDemoInteraction({
      niche: "fashion-aura-2035",
      action: "add_to_cart",
      value: product.priceUsd,
      locale,
    });
    pushTelemetry("AddToCart", `${product.title.en} (${colorObj.label.en} · ${sz})`);
  };

  const handleAddCompleteLook = (
    selections: Array<{ product: AuraProduct; colorId: string; size: string }>
  ) => {
    setBundleQualified(true);
    setCart((prev) => {
      const next = [...prev];
      for (const sel of selections) {
        const colorObj =
          sel.product.colors.find((c) => c.id === sel.colorId) ||
          sel.product.colors[0];
        const key = `${sel.product.id}::${colorObj.id}::${sel.size}`;
        const idx = next.findIndex((i) => i.key === key);
        if (idx >= 0) {
          next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        } else {
          next.push({
            key,
            product: sel.product,
            colorId: colorObj.id,
            colorLabel: colorObj.label[locale],
            colorHex: colorObj.hex,
            cssFilter: colorObj.cssFilter,
            size: sel.size,
            qty: 1,
          });
        }
      }
      return next;
    });
    setConfirmedOrderId(null);
    setBagOpen(true);
    pushTelemetry("CompleteLookBundleAdded", "3-Piece Architectural Look (-15% Applied)");
  };

  const updateBagQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, qty: Math.max(0, i.qty + delta) } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const orderId = `AUR-${Math.floor(100000 + Math.random() * 899999)}`;
    const newOrder: AuraOrder = {
      id: orderId,
      customerName: customerName.trim(),
      phone: customerPhone.trim(),
      city: customerCity.trim(),
      paymentMethod: payMethod,
      totalUsd: finalTotalUsd,
      status: "new",
      createdAt: isAr ? "الآن — طلب تجريبي مباشر" : "Just now — Live Test Order",
      items: cart.map((c) => ({
        title: c.product.title.ar,
        size: c.size,
        color: c.colorLabel,
        qty: c.qty,
      })),
    };

    setOrders((prev) => [newOrder, ...prev]);
    trackDemoInteraction({
      niche: "fashion-aura-2035",
      action: "test_checkout",
      value: finalTotalUsd,
      locale,
    });
    pushTelemetry("Purchase", `${orderId} · $${finalTotalUsd} (${payMethod.toUpperCase()})`);

    setConfirmedOrderId(orderId);
    setCart([]);
    setBundleQualified(false);
  };

  const handleUpdateOrderStatus = (
    orderId: string,
    status: "new" | "confirmed" | "shipped"
  ) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
  };

  const handleUpdateProduct = (
    productId: string,
    patch: { priceUsd?: number; stockCount?: number }
  ) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, ...patch } : p))
    );
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const rootClass = darkTheme
    ? "aura-spatial-root aura-spatial-dark min-h-screen text-[#F4F6FA]"
    : "aura-spatial-root aura-spatial-light min-h-screen text-[#0A0B0F]";

  const glassNavClass = darkTheme
    ? "border-white/15 bg-[#0B0F17]/80 text-[#F4F6FA] shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8)]"
    : "border-white/90 bg-white/75 text-[#0A0B0F] shadow-[0_18px_45px_-20px_rgba(10,11,15,0.2)]";

  const glassCardClass = darkTheme
    ? "border-white/[0.13] bg-white/[0.045] hover:border-white/30 hover:bg-white/[0.07] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)]"
    : "border-white/90 bg-white/70 hover:border-white hover:bg-white/90 shadow-[0_24px_60px_-28px_rgba(10,11,15,0.22)]";

  const subInk = darkTheme ? "text-[#9CA7B8]" : "text-[#525866]";

  return (
    <div
      data-standalone-store="true"
      className={`${rootClass} relative overflow-x-clip transition-colors duration-300`}
      style={{
        background: darkTheme
          ? "radial-gradient(120% 70% at 50% 0%, #141B29 0%, #090C12 45%, #05070B 100%)"
          : "radial-gradient(120% 80% at 50% 0%, #F7F8FA 0%, #EAECEF 52%, #DFE3EA 100%)",
      }}
    >
      {/* Subtle 2035 Spatial Coordinate Backdrop */}
      <div
        aria-hidden="true"
        className="aura-spatial-grid pointer-events-none fixed inset-0 z-0 opacity-60"
      />

      {/* 1. FLOATING VISIONOS PILL NAVIGATION */}
      <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4 lg:px-8">
        <div
          className={`mx-auto max-w-[1360px] rounded-full border px-3 py-2 backdrop-blur-2xl sm:px-5 sm:py-2.5 ${glassNavClass}`}
        >
          <div className="flex items-center justify-between gap-2">
            {/* Left/Start Shortcuts */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => setSearchOpen((v) => !v)}
                aria-label={isAr ? "بحث" : "Search"}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-current/20 transition hover:border-[#7CC9F5] cursor-pointer"
              >
                <Search className="h-4 w-4" />
              </button>

              <nav className="hidden lg:flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => scrollToSection("aura-capsule-grid")}
                  className="rounded-full px-3 py-1.5 text-[11px] font-bold hover:bg-current/10 cursor-pointer"
                >
                  {isAr ? "الكبسولة" : "CAPSULE"}
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection("aura-tryon-studio")}
                  className="rounded-full px-3 py-1.5 text-[11px] font-bold text-[#7CC9F5] hover:bg-[#7CC9F5]/10 cursor-pointer"
                >
                  {isAr ? "غرفة القياس الافتراضي" : "TRY-ON STUDIO"}
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection("aura-outfit-builder")}
                  className="rounded-full px-3 py-1.5 text-[11px] font-bold hover:bg-current/10 cursor-pointer"
                >
                  {isAr ? "كوّن طقمك (-15%)" : "OUTFIT BUILDER"}
                </button>
              </nav>
            </div>

            {/* Center Spatial Brand Lockup */}
            <div className="flex flex-col items-center text-center">
              <span
                dir="ltr"
                className="text-xs font-black tracking-[0.24em] sm:text-base"
              >
                AURA ATELIER
              </span>
              <span className="hidden sm:block text-[9px] font-bold tracking-[0.24em] text-[#7CC9F5] uppercase">
                {isAr ? "متجر المستقبل الرقمي 2035" : "DIGITAL LUXURY · 2035"}
              </span>
            </div>

            {/* Right/End Real Action Suite */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => setAdminOpen(true)}
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#7CC9F5]/45 bg-[#7CC9F5]/15 px-3 text-[11px] font-black text-[#7CC9F5] transition hover:bg-[#7CC9F5] hover:text-[#07090D] cursor-pointer"
              >
                <Store className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">
                  {isAr ? "لوحة التاجر" : "Merchant OS"}
                </span>
                <span className="rounded-full bg-[#7CC9F5] px-1.5 py-0.2 text-[10px] font-black text-[#07090D]">
                  {orders.length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setDarkTheme((d) => !d)}
                aria-label={isAr ? "تبديل الإضاءة" : "Toggle Theme"}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-current/20 transition hover:border-[#7CC9F5] cursor-pointer"
              >
                {darkTheme ? (
                  <Sun className="h-4 w-4 text-[#7CC9F5]" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </button>

              <select
                aria-label={isAr ? "العملة" : "Currency"}
                value={currency}
                onChange={(e) => setCurrency(e.target.value as DemoCurrency)}
                className="hidden sm:block rounded-full border border-current/20 bg-transparent px-2.5 py-1.5 text-[11px] font-bold outline-none cursor-pointer"
              >
                <option value="SAR">SAR</option>
                <option value="EGP">EGP</option>
                <option value="AED">AED</option>
                <option value="USD">USD</option>
              </select>

              <button
                type="button"
                onClick={toggleLocale}
                aria-label="Language"
                className="inline-flex h-9 items-center gap-1 rounded-full border border-current/20 px-2.5 text-[11px] font-bold hover:border-[#7CC9F5] cursor-pointer"
              >
                <Globe className="h-3.5 w-3.5" />
                <span>{isAr ? "EN" : "AR"}</span>
              </button>

              <button
                type="button"
                onClick={() => setBagOpen(true)}
                className={
                  darkTheme
                    ? "inline-flex h-9 items-center gap-1.5 rounded-full bg-[#F4F6FA] px-3.5 text-xs font-black text-[#07090D] hover:bg-white cursor-pointer"
                    : "inline-flex h-9 items-center gap-1.5 rounded-full bg-[#0A0B0F] px-3.5 text-xs font-black text-white cursor-pointer"
                }
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>{bagCount}</span>
              </button>
            </div>
          </div>

          {searchOpen && (
            <div className="mt-2.5 flex items-center gap-2 border-t border-current/15 pt-2.5 pb-1">
              <Search className="h-4 w-4 opacity-60 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isAr
                    ? "ابحث في المعاطف، التريكو، الكتان، الأحذية..."
                    : "Search architectural coats, knitwear, footwear..."
                }
                className="w-full rounded-full border px-4 py-1.5 text-xs outline-none"
              />
            </div>
          )}
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-[1360px] space-y-14 px-3 pt-5 pb-28 sm:px-6 lg:px-8">
        {/* 2. UNOBSTRUCTED CINEMATIC 2035 HERO */}
        <section className="relative overflow-hidden rounded-[32px] border border-white/20 shadow-[0_36px_100px_-30px_rgba(0,0,0,0.85)]">
          <div className="relative aspect-[16/11] sm:aspect-[16/8.2] w-full">
            <img
              src={withBasePath("/demos/aura/hero-runway.jpg")}
              alt="AURA ATELIER 2035 Digital Luxury Runway"
              className="h-full w-full object-cover object-top"
            />

            {/* Bottom-anchored Cinematic Veil Only — Faces Stay 100% Unobstructed */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#05070B] via-[#05070B]/45 to-transparent"
            />

            {/* Top Corner Live Telemetry Pill */}
            <div className="absolute top-4 start-4 flex items-center gap-2 rounded-full border border-white/25 bg-[#07090D]/75 px-3.5 py-1.5 text-[10px] font-bold tracking-[0.18em] text-[#7CC9F5] backdrop-blur-xl uppercase sm:top-6 sm:start-6">
              <span className="h-2 w-2 rounded-full bg-[#7CC9F5] shadow-[0_0_10px_#7CC9F5]" />
              <span>AURA OS · 2035 SPATIAL COMMERCE</span>
            </div>

            {/* Bottom Anchored Headline & 3 Real Functional Buttons */}
            <div className="absolute bottom-4 inset-x-4 flex flex-col justify-between gap-4 sm:bottom-8 sm:inset-x-8 lg:flex-row lg:items-end">
              <div className="max-w-2xl space-y-2 text-white">
                <h1 className="text-2xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                  {isAr
                    ? "أزياء المستقبل الرقمي — جرّب القطعة قبل شرائها وكوّن طقمك بذكاء"
                    : "Digital-Future Atelier — Try On, Pair & Checkout in 10 Seconds"}
                </h1>
                <p className="text-xs leading-relaxed text-white/80 sm:text-sm">
                  {isAr
                    ? "متجر تجريبي حي يجمع غرفة قياس افتراضية على صورتك، منسّق أطقم بخصم 15%، مساعد مبيعات AI، ولوحة تحكم تاجر متكاملة."
                    : "Live commercial showcase featuring interactive Virtual Try-On, 15% Outfit Builder, 24/7 AI Concierge, and live Merchant OS."}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => scrollToSection("aura-tryon-studio")}
                  className="inline-flex items-center gap-2 rounded-full bg-[#7CC9F5] px-5 py-3 text-xs font-black text-[#07090D] shadow-[0_0_25px_rgba(124,201,245,0.45)] transition hover:bg-white cursor-pointer"
                >
                  <Scan className="h-4 w-4" />
                  <span>
                    {isAr ? "غرفة القياس الافتراضي" : "Virtual Try-On Studio"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection("aura-outfit-builder")}
                  className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-[#0A0E17]/80 px-5 py-3 text-xs font-bold text-white backdrop-blur-xl transition hover:border-white hover:bg-white hover:text-[#07090D] cursor-pointer"
                >
                  <Layers className="h-4 w-4" />
                  <span>
                    {isAr ? "كوّن طقمك بخصم 15%" : "Build Outfit (-15%)"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setAdminOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-3 text-xs font-bold text-white backdrop-blur-xl transition hover:bg-white/20 cursor-pointer"
                >
                  <Store className="h-4 w-4" />
                  <span>{isAr ? "معاينة لوحة التاجر" : "Merchant OS"}</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 3. VIRTUAL TRY-ON STUDIO (Real Working Spatial Try-On + Split Slider) */}
        <AuraTryOnStudio
          products={products}
          currency={currency}
          locale={locale}
          darkTheme={darkTheme}
          onAddToBag={(p, cId, sz) => addSingleToBag(p, cId, sz)}
          onTelemetry={pushTelemetry}
        />

        {/* 4. ILLUMINATED 3D CATALOG PEDESTALS (Live Price/Stock + Real Visual Color Filter) */}
        <section id="aura-capsule-grid" className="scroll-mt-24 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <div className="text-[11px] font-bold tracking-[0.22em] text-[#7CC9F5] uppercase">
                {isAr
                  ? "منصات العرض التفاعلية 3D"
                  : "INTERACTIVE 3D PEDESTALS"}
              </div>
              <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
                {isAr
                  ? "الكتالوج الحي — اضغط الألوان لرؤية التغيير الفوري"
                  : "Live Capsule — Switch Color Finishes & Inspect Fabric"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {AURA_CATEGORIES.map((cat) => {
                const active = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={
                      active
                        ? "rounded-full bg-[#7CC9F5] px-4 py-2 text-xs font-black text-[#07090D] cursor-pointer"
                        : "rounded-full border border-current/20 px-4 py-2 text-xs font-bold opacity-80 hover:opacity-100 cursor-pointer"
                    }
                  >
                    {cat.label[locale]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const activeColorId =
                selectedColor[product.id] || product.colors[0]?.id || "";
              const activeColorObj =
                product.colors.find((c) => c.id === activeColorId) ||
                product.colors[0];
              const activeSize =
                selectedSize[product.id] || product.sizes[0] || "";
              const isTilted = hoveredTilt?.id === product.id;

              return (
                <div
                  key={product.id}
                  onPointerMove={(e) => {
                    if (e.pointerType === "touch") return;
                    const rect = e.currentTarget.getBoundingClientRect();
                    const px = (e.clientX - rect.left) / rect.width - 0.5;
                    const py = (e.clientY - rect.top) / rect.height - 0.5;
                    setHoveredTilt({
                      id: product.id,
                      rx: Number((-py * 8).toFixed(2)),
                      ry: Number((px * 9).toFixed(2)),
                    });
                  }}
                  onPointerLeave={() => setHoveredTilt(null)}
                  style={{
                    transform: isTilted
                      ? `perspective(1100px) rotateX(${hoveredTilt.rx}deg) rotateY(${hoveredTilt.ry}deg) translateY(-4px)`
                      : "perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0px)",
                  }}
                  className={`group flex h-full flex-col justify-between overflow-hidden rounded-[28px] border p-4 backdrop-blur-2xl transition duration-300 ease-out ${glassCardClass}`}
                >
                  <div>
                    {/* Studio Pedestal with LIVE CSS Color Tone Transformation */}
                    <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#ECEEF2]">
                      <img
                        src={withBasePath(product.image)}
                        alt={product.title[locale]}
                        loading="lazy"
                        style={{ filter: activeColorObj.cssFilter }}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />

                      <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
                        {product.badge ? (
                          <span className="rounded-full border border-white/25 bg-[#07090D]/80 px-3 py-1 text-[10px] font-black text-white backdrop-blur-md">
                            {product.badge[locale]}
                          </span>
                        ) : (
                          <span />
                        )}

                        <button
                          type="button"
                          onClick={() => setQuickViewProduct(product)}
                          className="inline-flex h-8 items-center gap-1 rounded-full border border-white/25 bg-[#07090D]/80 px-2.5 text-[10px] font-bold text-white backdrop-blur-md transition hover:bg-[#7CC9F5] hover:text-[#07090D] cursor-pointer"
                        >
                          <Eye className="h-3 w-3" />
                          <span>{isAr ? "عدسة الخامة" : "Inspect"}</span>
                        </button>
                      </div>

                      <div className="absolute bottom-2.5 start-3 rounded-full bg-[#07090D]/75 px-2.5 py-0.5 text-[10px] font-bold text-[#F4F6FA] backdrop-blur-md">
                        {activeColorObj.label[locale]} ·{" "}
                        {isAr ? `متوفر: ${product.stockCount}` : `Stock: ${product.stockCount}`}
                      </div>
                    </div>

                    <div className="mt-4 space-y-2 px-1">
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-base font-black leading-snug">
                          {product.title[locale]}
                        </h3>
                        <div className="shrink-0 text-end">
                          <div className="text-base font-black text-[#7CC9F5]">
                            {formatDemoPrice(product.priceUsd, currency, locale)}
                          </div>
                          {product.compareAtUsd && (
                            <div className="text-[11px] opacity-60 line-through">
                              {formatDemoPrice(
                                product.compareAtUsd,
                                currency,
                                locale
                              )}
                            </div>
                          )}
                        </div>
                      </div>

                      <p className={`text-xs leading-relaxed line-clamp-2 min-h-[36px] ${subInk}`}>
                        {product.subtitle[locale]}
                      </p>

                      {/* Real Visual Color Spheres & Size Capsules */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                        <div className="flex items-center gap-2">
                          {product.colors.map((clr) => {
                            const selected = activeColorId === clr.id;
                            return (
                              <button
                                key={clr.id}
                                type="button"
                                title={clr.label[locale]}
                                aria-label={clr.label[locale]}
                                onClick={() =>
                                  setSelectedColor((prev) => ({
                                    ...prev,
                                    [product.id]: clr.id,
                                  }))
                                }
                                style={{ backgroundColor: clr.hex }}
                                className={
                                  selected
                                    ? "h-5 w-5 rounded-full ring-2 ring-[#7CC9F5] ring-offset-2 ring-offset-[#090D14] cursor-pointer"
                                    : "h-5 w-5 rounded-full border border-white/30 opacity-75 hover:opacity-100 cursor-pointer"
                                }
                              />
                            );
                          })}
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5">
                          {product.sizes.map((sz) => {
                            const selected = activeSize === sz;
                            return (
                              <button
                                key={sz}
                                type="button"
                                onClick={() =>
                                  setSelectedSize((prev) => ({
                                    ...prev,
                                    [product.id]: sz,
                                  }))
                                }
                                className={
                                  selected
                                    ? "min-w-8 rounded-full bg-[#7CC9F5] px-2.5 py-1 text-[11px] font-black text-[#07090D] cursor-pointer"
                                    : "min-w-8 rounded-full border border-current/20 px-2.5 py-1 text-[11px] font-bold opacity-80 hover:border-[#7CC9F5] cursor-pointer"
                                }
                              >
                                {sz}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 pt-2">
                    <button
                      type="button"
                      onClick={() => addSingleToBag(product)}
                      className={
                        darkTheme
                          ? "flex w-full items-center justify-center gap-2 rounded-full bg-[#F4F6FA] px-5 py-3 text-xs font-black tracking-wider text-[#07090D] transition hover:bg-white cursor-pointer"
                          : "flex w-full items-center justify-center gap-2 rounded-full bg-[#0A0B0F] px-5 py-3 text-xs font-black tracking-wider text-white transition hover:bg-[#1E222A] cursor-pointer"
                      }
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <span>{isAr ? "إضافة إلى الحقيبة" : "ADD TO BAG"}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 5. COMPLETE-LOOK OUTFIT BUILDER (AOV Booster +15% Discount) */}
        <AuraOutfitBuilder
          products={products}
          currency={currency}
          locale={locale}
          darkTheme={darkTheme}
          onAddCompleteLook={handleAddCompleteLook}
        />

        {/* 6. COMMERCIAL ADVANTAGES STRIP + STANDALONE FOOTER */}
        <section className="grid gap-4 sm:grid-cols-3">
          {[
            {
              icon: Truck,
              title: isAr
                ? "شحن مكيّف خلال 48 ساعة"
                : "48h Express Climate Courier",
              desc: isAr
                ? "تغطية كاملة لمصر والسعودية والإمارات وقطر مع تتبع لحظي للشحنة."
                : "Instant tracked delivery across Egypt, KSA, UAE & Qatar.",
            },
            {
              icon: RotateCcw,
              title: isAr
                ? "مرتجعات أقل بنسبة 42%"
                : "42% Lower Returns via Try-On",
              desc: isAr
                ? "غرفة القياس الافتراضي + عدسة فحص القماش تحسم قرار الشراء من الزيارة الأولى."
                : "Interactive Try-On & optical fabric inspection maximize first-order fit.",
            },
            {
              icon: ShieldCheck,
              title: isAr
                ? "مدى · Apple Pay · تابي · COD"
                : "Mada · Apple Pay · Tabby · COD",
              desc: isAr
                ? "جاهز للربط المباشر مع Paymob و Tap و Tabby و Tamara وتتبع Pixel/CAPI/GA4."
                : "Integrated regional gateways plus verified Meta CAPI & GA4 events.",
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className={`rounded-3xl border p-6 backdrop-blur-xl ${glassCardClass}`}
              >
                <Icon className="mb-3 h-5 w-5 text-[#7CC9F5]" />
                <h3 className="text-sm font-black">{card.title}</h3>
                <p className={`mt-1.5 text-xs leading-relaxed ${subInk}`}>
                  {card.desc}
                </p>
              </div>
            );
          })}
        </section>

        <footer
          className={`rounded-3xl border px-6 py-7 backdrop-blur-xl ${glassCardClass}`}
        >
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div
                dir="ltr"
                className="text-sm font-black tracking-[0.24em]"
              >
                AURA ATELIER
              </div>
              <p className={`mt-1 text-xs ${subInk}`}>
                {isAr
                  ? "© 2026 AURA ATELIER — نموذج متجر أزياء مستقبلي متكامل"
                  : "© 2026 AURA ATELIER — 2035 Interactive Flagship Store"}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
              <button
                type="button"
                onClick={() => setAdminOpen(true)}
                className="text-[#7CC9F5] hover:underline cursor-pointer"
              >
                {isAr ? "فتح لوحة تحكم التاجر" : "Open Merchant OS"}
              </button>
              <span className={subInk}>·</span>
              <span className={subInk}>Mada · Apple Pay · Tabby · COD</span>
            </div>
          </div>
        </footer>
      </main>

      {/* FLOATING COMMERCIAL CTA & 24/7 AI CONCIERGE TRIGGERS */}
      <div className="fixed bottom-4 start-4 z-30">
        <a
          href="https://ahmedelgarhy.com/stores#service-lead-form"
          onClick={() =>
            trackDemoInteraction({
              niche: "fashion-aura-2035",
              action: "book_similar",
              locale,
            })
          }
          className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#0B0F17]/92 px-4 py-2.5 text-xs font-bold text-white shadow-2xl backdrop-blur-xl transition hover:border-[#7CC9F5]"
        >
          <span>
            {isAr
              ? "اطلب بناء هذا المتجر لبراندك خلال 48 ساعة"
              : "Build This Store for My Brand (48h)"}
          </span>
          <DirectionalArrow className="h-3.5 w-3.5 text-[#7CC9F5]" />
        </a>
      </div>

      <div className="fixed bottom-4 end-4 z-30">
        <button
          type="button"
          onClick={() => setAiOpen(true)}
          className="inline-flex items-center gap-2 rounded-full border border-[#7CC9F5]/50 bg-[#7CC9F5] px-4 py-2.5 text-xs font-black text-[#07090D] shadow-[0_12px_32px_rgba(124,201,245,0.45)] transition hover:bg-white cursor-pointer"
        >
          <MessageSquare className="h-4 w-4" />
          <span>{isAr ? "مساعد التنسيق الذكي" : "AI Stylist"}</span>
        </button>
      </div>

      {/* 360° QUICK-INSPECT WITH 2.6x OPTICAL FABRIC MAGNIFIER LOUPE */}
      {quickViewProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-3xl overflow-hidden rounded-[28px] border border-white/20 bg-[#0B0F17] text-[#F4F6FA] shadow-2xl">
            <div className="grid sm:grid-cols-2">
              <div
                onMouseMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  setLoupe({
                    active: true,
                    x: ((e.clientX - r.left) / r.width) * 100,
                    y: ((e.clientY - r.top) / r.height) * 100,
                  });
                }}
                onMouseLeave={() =>
                  setLoupe((prev) => ({ ...prev, active: false }))
                }
                className="relative aspect-square overflow-hidden bg-[#ECEEF2] cursor-crosshair"
              >
                <img
                  src={withBasePath(quickViewProduct.image)}
                  alt={quickViewProduct.title[locale]}
                  style={{
                    filter:
                      (
                        quickViewProduct.colors.find(
                          (c) => c.id === selectedColor[quickViewProduct.id]
                        ) || quickViewProduct.colors[0]
                      )?.cssFilter || "none",
                  }}
                  className="h-full w-full object-cover"
                />

                {/* 2.6x Optical Magnifier Circle on Hover */}
                {loupe.active && (
                  <div
                    style={{
                      left: `${loupe.x}%`,
                      top: `${loupe.y}%`,
                      backgroundImage: `url(${withBasePath(quickViewProduct.image)})`,
                      backgroundSize: "260% 260%",
                      backgroundPosition: `${loupe.x}% ${loupe.y}%`,
                    }}
                    className="pointer-events-none absolute h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#7CC9F5] shadow-[0_0_28px_rgba(124,201,245,0.55)]"
                  />
                )}

                <span className="absolute bottom-3 start-3 inline-flex items-center gap-1 rounded-full bg-[#07090D]/80 px-3 py-1 text-[10px] font-bold text-[#7CC9F5]">
                  <ZoomIn className="h-3 w-3" />
                  <span>
                    {isAr
                      ? "مرّر المؤشر لتكبير نسيج القماش 2.6×"
                      : "Hover to inspect fabric at 2.6×"}
                  </span>
                </span>
              </div>

              <div className="flex flex-col justify-between p-6">
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-black">
                      {quickViewProduct.title[locale]}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setQuickViewProduct(null)}
                      className="rounded-full border border-white/20 p-1.5 text-white/80 hover:bg-white/10 cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="text-2xl font-black text-[#7CC9F5]">
                    {formatDemoPrice(
                      quickViewProduct.priceUsd,
                      currency,
                      locale
                    )}
                  </div>

                  <p className="text-xs leading-relaxed text-[#9CA7B8]">
                    {quickViewProduct.subtitle[locale]}
                  </p>

                  <div className="space-y-1.5 border-t border-white/12 pt-3 text-xs">
                    <div className="font-bold text-white">
                      {quickViewProduct.fabricNote[locale]}
                    </div>
                    <div className="text-[#9CA7B8]">
                      {quickViewProduct.careNote[locale]}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => addSingleToBag(quickViewProduct)}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#7CC9F5] px-5 py-3 text-xs font-black text-[#07090D] hover:bg-white cursor-pointer"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>{isAr ? "إضافة للحقيبة الآن" : "ADD TO BAG"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CONVERSION-ENGINEERED BAG DRAWER */}
      {bagOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="flex h-full w-full max-w-md flex-col justify-between border-s border-white/15 bg-[#0A0E15] text-[#F4F6FA] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/12 px-5 py-4">
              <div className="flex items-center gap-2 text-sm font-black">
                <ShoppingBag className="h-4 w-4 text-[#7CC9F5]" />
                <span>
                  {isAr
                    ? `حقيبة التسوق (${bagCount})`
                    : `SHOPPING BAG (${bagCount})`}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setBagOpen(false)}
                className="rounded-full border border-white/20 p-1.5 text-white/80 hover:bg-white/10 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {/* Dynamic Free Express Shipping Progress */}
              {cart.length > 0 && (
                <div className="space-y-2 rounded-2xl border border-white/12 bg-white/[0.04] p-3.5">
                  <div className="text-[11px] font-bold">
                    {freeShippingUnlocked
                      ? isAr
                        ? "مبروك! حصلت على شحن مجاني + تغليف هدايا فاخر"
                        : "Complimentary Express Shipping + Luxury Dust-Bag Unlocked!"
                      : isAr
                        ? `أضف بقيمة ${formatDemoPrice(remainingForFreeShippingUsd, currency, locale)} للشحن المجاني`
                        : `Add ${formatDemoPrice(remainingForFreeShippingUsd, currency, locale)} more for Free Express Shipping`}
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-white/15">
                    <div
                      style={{
                        width: `${Math.min(100, (finalTotalUsd / freeShippingThresholdUsd) * 100)}%`,
                      }}
                      className="h-full rounded-full bg-[#7CC9F5] transition-all duration-300"
                    />
                  </div>
                </div>
              )}

              {confirmedOrderId ? (
                <div className="space-y-4 rounded-3xl border border-[#7CC9F5]/40 bg-white/[0.04] p-6 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#7CC9F5]" />
                  <div className="text-xs font-black tracking-widest text-[#7CC9F5]">
                    {confirmedOrderId}
                  </div>
                  <h3 className="text-lg font-black">
                    {isAr
                      ? "تم إرسال طلبك التجريبي بنجاح!"
                      : "Test Order Logged in Merchant OS!"}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#9CA7B8]">
                    {isAr
                      ? "جرّب الآن فتح لوحة تحكم التاجر لترى طلبك الذي أرسلته للتو قد وصل فوراً مع زر تأكيد واتساب وتحديث حالة الشحن."
                      : "Open the Live Merchant OS right now to see the exact order you just placed along with instant WhatsApp confirmation."}
                  </p>
                  <div className="flex flex-col gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setBagOpen(false);
                        setAdminOpen(true);
                      }}
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-[#7CC9F5] px-5 py-3 text-xs font-black text-[#07090D] hover:bg-white cursor-pointer"
                    >
                      <Store className="h-4 w-4" />
                      <span>
                        {isAr
                          ? "شاهد طلبك داخل لوحة تحكم التاجر"
                          : "View Order Inside Merchant OS"}
                      </span>
                    </button>
                    <a
                      href="https://ahmedelgarhy.com/stores#service-lead-form"
                      className="rounded-full border border-white/25 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/10"
                    >
                      {isAr
                        ? "احجز متجر مماثل لبراندك خلال 48 ساعة"
                        : "Order Similar Store (48h)"}
                    </a>
                  </div>
                </div>
              ) : cart.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <ShoppingBag className="mx-auto h-10 w-10 text-white/30" />
                  <p className="text-sm font-black">
                    {isAr ? "الحقيبة فارغة حالياً" : "Your bag is empty"}
                  </p>
                </div>
              ) : (
                <>
                  <ul className="space-y-3">
                    {cart.map((item) => (
                      <li
                        key={item.key}
                        className="flex items-center gap-3 rounded-2xl border border-white/12 bg-white/[0.03] p-3"
                      >
                        <img
                          src={withBasePath(item.product.image)}
                          alt={item.product.title[locale]}
                          style={{ filter: item.cssFilter }}
                          className="h-14 w-14 rounded-xl object-cover bg-[#ECEEF2] shrink-0"
                        />
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <div className="truncate text-xs font-black">
                            {item.product.title[locale]}
                          </div>
                          <div className="flex items-center gap-1.5 text-[11px] text-[#9CA7B8]">
                            <span>{item.colorLabel}</span>
                            <span>·</span>
                            <span>{item.size}</span>
                          </div>
                          <div className="text-xs font-black text-[#7CC9F5]">
                            {formatDemoPrice(
                              item.product.priceUsd * item.qty,
                              currency,
                              locale
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => updateBagQty(item.key, -1)}
                            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 cursor-pointer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-5 text-center text-xs font-bold">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateBagQty(item.key, 1)}
                            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => updateBagQty(item.key, -item.qty)}
                            className="p-1 text-white/50 hover:text-white cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* 1-Click Smart Upsell inside Cart */}
                  {upsellProduct && (
                    <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#7CC9F5]/30 bg-[#7CC9F5]/8 p-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img
                          src={withBasePath(upsellProduct.image)}
                          alt={upsellProduct.title[locale]}
                          className="h-10 w-10 rounded-lg object-cover bg-[#ECEEF2] shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="text-[10px] font-black text-[#7CC9F5]">
                            {isAr ? "كمّل طقمك (+خصم طقم 15%):" : "Complete Your Look:"}
                          </div>
                          <div className="truncate text-xs font-bold">
                            {upsellProduct.title[locale]}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => addSingleToBag(upsellProduct)}
                        className="shrink-0 rounded-full bg-white px-3 py-1.5 text-[10px] font-black text-[#07090D] hover:bg-[#7CC9F5] cursor-pointer"
                      >
                        + {formatDemoPrice(upsellProduct.priceUsd, currency, locale)}
                      </button>
                    </div>
                  )}

                  {/* Express Checkout */}
                  <form
                    onSubmit={handleCheckoutSubmit}
                    className="space-y-3 border-t border-white/12 pt-4"
                  >
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={isAr ? "الاسم الكامل *" : "Full Name *"}
                      className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs text-white outline-none focus:border-[#7CC9F5]"
                    />
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder={isAr ? "رقم الواتساب / الجوال *" : "WhatsApp / Mobile *"}
                      className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs text-white outline-none focus:border-[#7CC9F5]"
                    />
                    <input
                      type="text"
                      required
                      value={customerCity}
                      onChange={(e) => setCustomerCity(e.target.value)}
                      placeholder={
                        isAr
                          ? "المدينة والعنوان (الرياض، دبي، القاهرة...) *"
                          : "City & Address *"
                      }
                      className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs text-white outline-none focus:border-[#7CC9F5]"
                    />

                    <div className="grid grid-cols-3 gap-1.5">
                      {(
                        [
                          { id: "cod", label: isAr ? "عند الاستلام" : "COD" },
                          { id: "apple_mada", label: "Apple Pay / Mada" },
                          { id: "tabby", label: "Tabby 4×" },
                        ] as const
                      ).map((pm) => (
                        <button
                          key={pm.id}
                          type="button"
                          onClick={() => setPayMethod(pm.id)}
                          className={
                            payMethod === pm.id
                              ? "rounded-xl border-2 border-[#7CC9F5] bg-[#7CC9F5]/15 px-2 py-2 text-[10px] font-black text-[#7CC9F5] cursor-pointer"
                              : "rounded-xl border border-white/15 px-2 py-2 text-[10px] font-semibold text-white/75 cursor-pointer"
                          }
                        >
                          {pm.label}
                        </button>
                      ))}
                    </div>

                    <div className="space-y-1 border-t border-white/12 pt-3 text-xs">
                      {discountUsd > 0 && (
                        <div className="flex justify-between text-[#7CC9F5] font-bold">
                          <span>{isAr ? "خصم الطقم (-15%):" : "Bundle Discount (-15%):"}</span>
                          <span>- {formatDemoPrice(discountUsd, currency, locale)}</span>
                        </div>
                      )}
                      <div className="flex items-center justify-between text-sm font-black">
                        <span>{isAr ? "الإجمالي النهائي:" : "Final Total:"}</span>
                        <span className="text-[#7CC9F5]">
                          {formatDemoPrice(finalTotalUsd, currency, locale)}
                        </span>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-[#7CC9F5] px-5 py-3 text-xs font-black text-[#07090D] hover:bg-white cursor-pointer"
                    >
                      <span>{isAr ? "تأكيد وإرسال الطلب الآن" : "CONFIRM ORDER NOW"}</span>
                      <DirectionalArrow className="h-4 w-4" />
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* AI CONCIERGE & LIVE MERCHANT ADMIN MODALS */}
      <AuraAiStylistDrawer
        open={aiOpen}
        onClose={() => setAiOpen(false)}
        products={products}
        currency={currency}
        locale={locale}
        onAddProduct={(p, cId, sz) => {
          setAiOpen(false);
          addSingleToBag(p, cId, sz);
        }}
        onTelemetry={pushTelemetry}
      />

      <AuraMerchantAdminModal
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        orders={orders}
        products={products}
        telemetryEvents={telemetryEvents}
        currency={currency}
        locale={locale}
        onUpdateOrderStatus={handleUpdateOrderStatus}
        onUpdateProduct={handleUpdateProduct}
      />
    </div>
  );
}
