"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import {
  STORE_DEMOS,
  formatDemoPrice,
  type DemoCurrency,
  type StoreDemoConfig,
  type StoreDemoProduct,
} from "@/data/store-demos";
import { useLocale } from "@/i18n/LocaleContext";
import { trackDemoInteraction, trackViewContent } from "@/lib/analytics/tracking";
import { Button } from "@/components/ui/Button";

interface CartItem {
  key: string;
  product: StoreDemoProduct;
  variant: string;
  qty: number;
}

export function StoreDemoClient({ demo }: { demo: StoreDemoConfig }) {
  const { locale } = useLocale();
  const isAr = locale === "ar";
  const DirectionalArrow = isAr ? ArrowLeft : ArrowRight;

  const [currency, setCurrency] = useState<DemoCurrency>("SAR");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    for (const p of demo.products) {
      init[p.id] = p.variants[0] || "";
    }
    return init;
  });
  const [cart, setCart] = useState<CartItem[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Checkout Simulation State
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerCity, setCustomerCity] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "card">("cod");
  const [orderSubmitted, setOrderSubmitted] = useState(false);

  useEffect(() => {
    trackViewContent({
      contentId: `demo-${demo.niche}`,
      contentName: demo.brandName.en,
      contentCategory: "ecommerce_live_demo",
      locale,
    });
  }, [demo.niche, demo.brandName.en, locale]);

  const filteredProducts = useMemo(() => {
    if (activeCategory === "all") return demo.products;
    return demo.products.filter((p) => p.category === activeCategory);
  }, [demo.products, activeCategory]);

  const cartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.qty, 0),
    [cart]
  );

  const subtotalUsd = useMemo(
    () => cart.reduce((acc, item) => acc + item.product.priceUsd * item.qty, 0),
    [cart]
  );

  const handleAddToCart = (product: StoreDemoProduct) => {
    const variant = selectedVariants[product.id] || product.variants[0] || "";
    const key = `${product.id}::${variant}`;
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.key === key);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        return next;
      }
      return [...prev, { key, product, variant, qty: 1 }];
    });
    setOrderSubmitted(false);
    setDrawerOpen(true);
    trackDemoInteraction({
      niche: demo.niche,
      action: "add_to_cart",
      value: product.priceUsd,
      locale,
    });
  };

  const updateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, qty: Math.max(0, item.qty + delta) } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleDemoCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    trackDemoInteraction({
      niche: demo.niche,
      action: "test_checkout",
      value: subtotalUsd,
      locale,
    });
    setOrderSubmitted(true);
    setCart([]);
  };

  return (
    <div data-standalone-store="true" className="min-h-screen bg-[#F7F9FC] pb-24">
      {/* 1. STICKY LIVE DEMO CONTROL BAR */}
      <div className="sticky top-[72px] z-30 border-b border-[#C8D4E6] bg-[#071F49] text-white shadow-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-black tracking-wide text-[#C8D4E6]">
              {isAr ? "معاينة متجر حي:" : "Live Store Demo:"}
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {STORE_DEMOS.map((item) => {
                const active = item.niche === demo.niche;
                return (
                  <Link
                    key={item.niche}
                    href={`/stores/demo/${item.niche}`}
                    onClick={() =>
                      trackDemoInteraction({
                        niche: item.niche,
                        action: "open_demo",
                        locale,
                      })
                    }
                    className={
                      active
                        ? "rounded-lg border border-white bg-white px-2.5 py-1 text-xs font-extrabold text-[#071F49]"
                        : "rounded-lg border border-white/25 bg-transparent px-2.5 py-1 text-xs font-semibold text-white/90 hover:border-white hover:bg-white/10"
                    }
                  >
                    {item.label[locale]}
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Currency Switcher */}
            <select
              aria-label={isAr ? "عملة العرض" : "Display Currency"}
              value={currency}
              onChange={(e) => setCurrency(e.target.value as DemoCurrency)}
              className="rounded-lg border border-white/30 bg-[#0A2858] px-2.5 py-1.5 text-xs font-bold text-white outline-none"
            >
              <option value="SAR">SAR (ر.س)</option>
              <option value="EGP">EGP (ج.م)</option>
              <option value="AED">AED (د.إ)</option>
              <option value="USD">USD ($)</option>
            </select>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/35 bg-[#0A2858] px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white hover:text-[#071F49] cursor-pointer"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>{isAr ? `السلة (${cartCount})` : `Cart (${cartCount})`}</span>
            </button>

            <Link
              href="/stores#service-lead-form"
              onClick={() =>
                trackDemoInteraction({
                  niche: demo.niche,
                  action: "book_similar",
                  locale,
                })
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-1.5 text-xs font-black text-[#071F49] transition hover:bg-[#C8D4E6]"
            >
              <span>
                {isAr ? "احجز متجراً مماثلاً خلال 48 ساعة" : "Book This Store (48h)"}
              </span>
              <DirectionalArrow className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl space-y-10 px-4 pt-8 sm:px-6 lg:px-8">
        {/* 2. STOREFRONT HEADER & HERO */}
        <header className="overflow-hidden rounded-3xl border border-[#C8D4E6] bg-white shadow-[0_20px_50px_-24px_rgba(7,31,73,0.18)]">
          <div className="border-b border-[#DCE4F0] bg-[#071F49] px-6 py-4 text-white sm:px-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-lg font-black tracking-tight sm:text-xl">
                  {demo.brandName[locale]}
                </div>
                <p className="text-xs text-[#C8D4E6]">{demo.tagline[locale]}</p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-2 text-xs font-bold text-white hover:bg-white hover:text-[#071F49] cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>
                  {isAr
                    ? `عرض السلة (${cartCount})`
                    : `View Cart (${cartCount})`}
                </span>
              </button>
            </div>
          </div>

          <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-8">
              <div className="inline-flex items-center gap-2 text-xs font-extrabold tracking-widest text-[#4A6284] uppercase">
                <span aria-hidden="true" className="h-[2px] w-6 bg-[#071F49]" />
                <span>{demo.label[locale]}</span>
              </div>
              <h1 className="text-2xl font-black leading-tight text-[#071F49] sm:text-4xl">
                {demo.heroHeadline[locale]}
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-[#1F314F] sm:text-base">
                {demo.heroSubheadline[locale]}
              </p>
            </div>

            <div className="space-y-3 rounded-2xl border border-[#C8D4E6] bg-[#F7F9FC] p-5 lg:col-span-4">
              <div className="flex items-center gap-2 text-xs font-extrabold text-[#071F49]">
                <Truck className="h-4 w-4" />
                <span>{isAr ? "مزايا الشراء في هذا المتجر" : "Storefront Trust Signals"}</span>
              </div>
              <ul className="space-y-2.5 border-t border-[#DCE4F0] pt-3 text-xs font-semibold text-[#17243A]">
                {demo.trustStrip[locale].map((line) => (
                  <li key={line} className="flex items-start gap-2">
                    <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#071F49]" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </header>

        {/* 3. CATEGORY FILTER BAR */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {demo.categories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={
                    active
                      ? "rounded-xl border border-[#071F49] bg-[#071F49] px-4 py-2 text-xs font-extrabold text-white cursor-pointer"
                      : "rounded-xl border border-[#C8D4E6] bg-white px-4 py-2 text-xs font-bold text-[#071F49] hover:border-[#071F49] cursor-pointer"
                  }
                >
                  {cat.label[locale]}
                </button>
              );
            })}
          </div>
          <p className="text-xs font-semibold text-[#4A6284]">
            {isAr
              ? `جرّب اختيار المواصفات والإضافة للسلة وإتمام الطلب التجريبي`
              : `Test variant selection, add-to-cart, and instant simulated checkout`}
          </p>
        </div>

        {/* 4. PRODUCT CATALOG GRID */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => {
            const currentVariant =
              selectedVariants[product.id] || product.variants[0] || "";
            const visualBg =
              product.accentTone === "navy"
                ? "bg-[#071F49] text-white"
                : product.accentTone === "slate"
                  ? "bg-[#0A2858] text-white"
                  : "bg-[#E9EFF8] text-[#071F49]";

            return (
              <div
                key={product.id}
                className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#C8D4E6] bg-white shadow-[0_12px_30px_-20px_rgba(7,31,73,0.22)] transition hover:border-[#071F49]/60"
              >
                <div>
                  {/* Architectural Product Visual Card */}
                  <div
                    className={`relative flex h-44 flex-col justify-between p-5 ${visualBg}`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold tracking-wider uppercase opacity-80">
                      <span>{product.sku}</span>
                      {product.badge && (
                        <span className="border-b border-current pb-0.5 font-extrabold">
                          {product.badge[locale]}
                        </span>
                      )}
                    </div>
                    <div className="flex items-end justify-between">
                      <div>
                        <div className="text-xs font-semibold opacity-75">
                          {demo.brandName[locale]}
                        </div>
                        <div className="text-lg font-black leading-snug">
                          {product.title[locale]}
                        </div>
                      </div>
                      <ShoppingBag className="h-7 w-7 opacity-30 shrink-0" />
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="space-y-3 p-5">
                    <p className="text-xs leading-relaxed text-[#253652]/85 min-h-[38px]">
                      {product.subtitle[locale]}
                    </p>

                    <div className="flex items-baseline gap-2.5">
                      <span className="text-xl font-black text-[#071F49]">
                        {formatDemoPrice(product.priceUsd, currency, locale)}
                      </span>
                      {product.compareAtUsd && (
                        <span className="text-xs font-semibold text-[#6682AA] line-through">
                          {formatDemoPrice(product.compareAtUsd, currency, locale)}
                        </span>
                      )}
                    </div>

                    {/* Variant Selector */}
                    <div className="space-y-1.5 pt-1">
                      <div className="text-[11px] font-bold text-[#4A6284]">
                        {demo.variantLabel[locale]}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {product.variants.map((v) => {
                          const active = currentVariant === v;
                          return (
                            <button
                              key={v}
                              type="button"
                              onClick={() =>
                                setSelectedVariants((prev) => ({
                                  ...prev,
                                  [product.id]: v,
                                }))
                              }
                              className={
                                active
                                  ? "rounded-lg border border-[#071F49] bg-[#071F49] px-2.5 py-1 text-[11px] font-bold text-white cursor-pointer"
                                  : "rounded-lg border border-[#C8D4E6] bg-[#F7F9FC] px-2.5 py-1 text-[11px] font-semibold text-[#17243A] hover:border-[#071F49] cursor-pointer"
                              }
                            >
                              {v}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-[#DCE4F0] p-4">
                  <Button
                    type="button"
                    size="md"
                    className="w-full"
                    onClick={() => handleAddToCart(product)}
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>{isAr ? "أضف إلى السلة" : "Add to Cart"}</span>
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* 5. BOTTOM CONVERSION BANNER */}
        <section className="rounded-3xl border border-[#071F49] bg-[#071F49] p-6 text-white sm:p-10">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="space-y-2 max-w-2xl">
              <div className="text-xs font-extrabold tracking-widest text-[#C8D4E6] uppercase">
                {isAr
                  ? "أعجبك شكل وسرعة هذا المتجر؟"
                  : "Want This Exact Speed & Store Architecture?"}
              </div>
              <h2 className="text-2xl font-black text-white sm:text-3xl">
                {isAr
                  ? "نخصّص لك هذا المتجر بهويتك وأول 15 منتجاً جاهزاً خلال 48–72 ساعة"
                  : "Get This Store Customized With Your Brand & 15 Products in 48–72 Hours"}
              </h2>
              <p className="text-sm text-white/80">
                {isAr
                  ? "بملكية كاملة وعمولة 0% على المبيعات، مع ربط Meta Pixel و CAPI و GA4 وعرض الدومين والاستضافة بـ $99.99 سنوياً (مجاناً السنة الأولى في باقة النمو)."
                  : "Full ownership with 0% commission, Meta Pixel + CAPI + GA4 verified, and Year 1 .com Domain & Cloud Hosting FREE in our Growth tier ($99.99/yr thereafter)."}
              </p>
            </div>
            <Link
              href="/stores#service-lead-form"
              onClick={() =>
                trackDemoInteraction({
                  niche: demo.niche,
                  action: "book_similar",
                  locale,
                })
              }
            >
              <Button variant="secondary" size="lg">
                <span>
                  {isAr ? "عرض الباقات وحجز متجرك" : "View Packages & Book"}
                </span>
                <DirectionalArrow className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </section>
      </div>

      {/* 6. SLIDE-OVER CART & INSTANT CHECKOUT DRAWER */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#071F49]/50 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? "سلة المشتريات التجريبية" : "Demo Cart"}
        >
          <div className="flex h-full w-full max-w-md flex-col justify-between bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#DCE4F0] px-5 py-4">
              <div className="flex items-center gap-2 font-black text-[#071F49]">
                <ShoppingBag className="h-5 w-5" />
                <span>
                  {isAr
                    ? `سلة المشتريات (${cartCount})`
                    : `Shopping Cart (${cartCount})`}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label={isAr ? "إغلاق السلة" : "Close Cart"}
                className="rounded-lg border border-[#C8D4E6] p-1.5 text-[#071F49] hover:bg-[#F7F9FC] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              {orderSubmitted ? (
                <div className="space-y-4 rounded-2xl border border-[#C8D4E6] bg-[#F7F9FC] p-6 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#071F49]" />
                  <h3 className="text-lg font-black text-[#071F49]">
                    {isAr
                      ? "تم اختبار إتمام الطلب بنجاح!"
                      : "Simulated Order Confirmed!"}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#1F314F]">
                    {isAr
                      ? "هذه تجربة تفاعلية حية — هكذا تماماً سيستلم عملاؤك تأكيد الطلب في متجرك الحقيقي مع تسجيل حدث Purchase لـ Meta Pixel و GA4، ويمكننا تسليم متجرك الكامل خلال 48 ساعة."
                      : "This is a live interactive simulation—this is exactly how seamlessly your real customers complete orders while firing verified Purchase events to Meta Pixel & GA4."}
                  </p>
                  <div className="flex flex-col gap-2 pt-2">
                    <Link
                      href="/stores#service-lead-form"
                      onClick={() => {
                        setDrawerOpen(false);
                        trackDemoInteraction({
                          niche: demo.niche,
                          action: "book_similar",
                          locale,
                        });
                      }}
                    >
                      <Button className="w-full">
                        <span>
                          {isAr
                            ? "احجز متجرك الحقيقي الآن"
                            : "Book Your Real Store Now"}
                        </span>
                        <DirectionalArrow className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Button
                      variant="secondary"
                      type="button"
                      onClick={() => setOrderSubmitted(false)}
                    >
                      {isAr ? "العودة لتجربة المنتجات" : "Continue Testing Store"}
                    </Button>
                  </div>
                </div>
              ) : cart.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <ShoppingBag className="mx-auto h-10 w-10 text-[#94A7C2]" />
                  <p className="text-sm font-bold text-[#071F49]">
                    {isAr ? "السلة فارغة حالياً" : "Your demo cart is empty"}
                  </p>
                  <p className="text-xs text-[#4A6284]">
                    {isAr
                      ? "اختر أي منتج واضغط «أضف إلى السلة» لتجربة سرعة الدفع."
                      : "Click Add to Cart on any item to test the checkout flow."}
                  </p>
                </div>
              ) : (
                <>
                  <ul className="space-y-3">
                    {cart.map((item) => (
                      <li
                        key={item.key}
                        className="flex items-center justify-between gap-3 rounded-xl border border-[#DCE4F0] bg-[#F7F9FC] p-3"
                      >
                        <div className="space-y-0.5">
                          <div className="text-xs font-extrabold text-[#071F49]">
                            {item.product.title[locale]}
                          </div>
                          <div className="text-[11px] font-semibold text-[#4A6284]">
                            {item.variant} ·{" "}
                            {formatDemoPrice(
                              item.product.priceUsd * item.qty,
                              currency,
                              locale
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => updateQty(item.key, -1)}
                            className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#C8D4E6] bg-white text-[#071F49] cursor-pointer"
                            aria-label="Decrease"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-5 text-center text-xs font-bold text-[#071F49]">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.key, 1)}
                            className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#C8D4E6] bg-white text-[#071F49] cursor-pointer"
                            aria-label="Increase"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => updateQty(item.key, -item.qty)}
                            className="flex h-7 w-7 items-center justify-center rounded-lg text-[#6682AA] hover:text-[#071F49] cursor-pointer"
                            aria-label="Remove"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* 1-Step Simulated COD / Online Checkout Form */}
                  <form
                    onSubmit={handleDemoCheckout}
                    className="space-y-3 border-t border-[#DCE4F0] pt-4"
                  >
                    <div className="text-xs font-black text-[#071F49]">
                      {isAr
                        ? "اختبار إتمام الطلب السريع (خطوة واحدة)"
                        : "1-Step Express Checkout Simulation"}
                    </div>

                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder={isAr ? "الاسم (تجريبي) *" : "Customer Name (Demo) *"}
                      className="w-full rounded-xl border border-[#C8D4E6] bg-[#F7F9FC] px-3.5 py-2.5 text-xs outline-none focus:border-[#071F49]"
                    />
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder={isAr ? "رقم الجوال (تجريبي) *" : "Mobile Number (Demo) *"}
                      className="w-full rounded-xl border border-[#C8D4E6] bg-[#F7F9FC] px-3.5 py-2.5 text-xs outline-none focus:border-[#071F49]"
                    />
                    <input
                      type="text"
                      required
                      value={customerCity}
                      onChange={(e) => setCustomerCity(e.target.value)}
                      placeholder={
                        isAr
                          ? "المدينة / العنوان (الرياض، القاهرة، دبي...) *"
                          : "City / District (Riyadh, Cairo, Dubai...) *"
                      }
                      className="w-full rounded-xl border border-[#C8D4E6] bg-[#F7F9FC] px-3.5 py-2.5 text-xs outline-none focus:border-[#071F49]"
                    />

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod("cod")}
                        className={
                          paymentMethod === "cod"
                            ? "rounded-xl border-2 border-[#071F49] bg-[#F7F9FC] px-3 py-2 text-[11px] font-extrabold text-[#071F49] cursor-pointer"
                            : "rounded-xl border border-[#C8D4E6] bg-white px-3 py-2 text-[11px] font-semibold text-[#4A6284] cursor-pointer"
                        }
                      >
                        {isAr ? "الدفع عند الاستلام" : "Cash on Delivery"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setPaymentMethod("card")}
                        className={
                          paymentMethod === "card"
                            ? "rounded-xl border-2 border-[#071F49] bg-[#F7F9FC] px-3 py-2 text-[11px] font-extrabold text-[#071F49] cursor-pointer"
                            : "rounded-xl border border-[#C8D4E6] bg-white px-3 py-2 text-[11px] font-semibold text-[#4A6284] cursor-pointer"
                        }
                      >
                        {isAr ? "مدى / Apple Pay / Tabby" : "Card / Apple Pay / Tabby"}
                      </button>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#DCE4F0] pt-3 text-sm font-black text-[#071F49]">
                      <span>{isAr ? "الإجمالي:" : "Subtotal:"}</span>
                      <span>{formatDemoPrice(subtotalUsd, currency, locale)}</span>
                    </div>

                    <Button type="submit" size="lg" className="w-full">
                      <span>
                        {isAr
                          ? "تأكيد الطلب التجريبي الآن"
                          : "Complete Demo Order"}
                      </span>
                      <DirectionalArrow className="h-4 w-4" />
                    </Button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
