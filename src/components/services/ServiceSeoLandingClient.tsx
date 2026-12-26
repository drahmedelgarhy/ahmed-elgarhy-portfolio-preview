"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Compass,
  ExternalLink,
  Globe2,
  Layers,
  MessageCircle,
  Rocket,
  Send,
  Server,
  ShieldCheck,
  ShoppingBag,
  TrendingUp,
} from "lucide-react";
import {
  SEO_SERVICES,
  TARGET_ARAB_MARKETS,
  type SeoServicePageData,
} from "@/data/seo-services";
import { STORE_DEMOS } from "@/data/store-demos";
import { getFlagshipByService } from "@/data/flagship-projects";
import { useLocale } from "@/i18n/LocaleContext";
import { withBasePath } from "@/lib/base-path";
import { useAuth } from "@/lib/firebase/auth-context";
import {
  submitPublicInquiry,
  trackAnalyticsEvent,
} from "@/lib/firebase/firestore-service";
import {
  formatAttributionSummary,
  trackDemoInteraction,
  trackLeadConversion,
  trackViewContent,
  trackWhatsAppClick,
} from "@/lib/analytics/tracking";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useToast } from "@/components/ui/ToastProvider";
import { FlagshipPortfolioShowcase } from "@/components/portfolio/FlagshipPortfolioShowcase";

const WORKFLOW_ICONS = [Compass, Layers, Rocket, TrendingUp] as const;

export function ServiceSeoLandingClient({
  service,
}: {
  service: SeoServicePageData;
}) {
  const { locale } = useLocale();
  const { user, profile } = useAuth();
  const { showToast } = useToast();
  const isAr = locale === "ar";
  const DirectionalArrow = isAr ? ArrowLeft : ArrowRight;

  const [selectedPackage, setSelectedPackage] = useState<string>(
    service.packages.find((p) => p.recommended)?.name[locale] ||
      service.packages[0]?.name[locale] ||
      ""
  );
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [budgetOrValue, setBudgetOrValue] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(true);
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  useEffect(() => {
    trackViewContent({
      contentId: service.slug,
      contentName: service.eyebrow.ar,
      contentCategory: "commercial_service",
      locale,
    });
  }, [service.slug, service.eyebrow.ar, locale]);

  useEffect(() => {
    if (user) {
      setName((prev) => prev || profile?.displayName || user.displayName || "");
      setEmail((prev) => prev || user.email || "");
      setPhone((prev) => prev || profile?.phone || "");
    }
  }, [user, profile]);

  const matchingProjects = getFlagshipByService(service.slug);
  const otherServices = SEO_SERVICES.filter((s) => s.slug !== service.slug);

  const buildWhatsAppHref = (packageLabel?: string) => {
    const attribution = formatAttributionSummary();
    const textParts = [service.whatsappPrefill];
    if (packageLabel) {
      textParts.push(
        isAr ? `الباقة المهتم بها: ${packageLabel}` : `Selected Tier: ${packageLabel}`
      );
    }
    if (attribution) {
      textParts.push(attribution);
    }
    return `https://wa.me/mr.elgarhy?text=${encodeURIComponent(textParts.join("\n"))}`;
  };

  const scrollToFormWithPackage = (packageName?: string) => {
    if (packageName) setSelectedPackage(packageName);
    const el = document.getElementById("service-lead-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) {
      showToast(
        isAr
          ? "يرجى الموافقة على سياسة الخصوصية قبل الإرسال."
          : "Please accept the privacy consent first.",
        "error"
      );
      return;
    }

    setSubmitting(true);
    try {
      const attributionSummary = formatAttributionSummary();
      const baseDetails = [
        selectedPackage ? `Package: ${selectedPackage}` : "",
        message.trim() || (isAr ? `طلب خدمة ${service.eyebrow.ar}` : `Inquiry for ${service.eyebrow.en}`),
        attributionSummary,
      ]
        .filter(Boolean)
        .join("\n\n");

      const inquirySubject = selectedPackage
        ? `${service.eyebrow.ar} — ${selectedPackage}`
        : service.eyebrow.ar;

      const id = await submitPublicInquiry({
        type: "service",
        name,
        email,
        phone,
        subject: inquirySubject,
        message: baseDetails,
        budgetOrValue,
        locale,
        consentAccepted: true,
        honeypot,
        userId: user?.uid || null,
      });

      trackAnalyticsEvent(`/services/${service.slug}`, locale, "inquiry_submit").catch(
        () => undefined
      );
      trackLeadConversion({
        serviceSlug: service.slug,
        serviceName: service.eyebrow.ar,
        packageName: selectedPackage,
        email,
        phone,
        locale,
        source: "service_landing_page",
      });

      setSubmittedId(id);
      showToast(
        isAr
          ? "تم استلام طلبك بنجاح! يمكنك المتابعة فوراً عبر واتساب أو انتظار ردنا."
          : "Request received! You can follow up directly on WhatsApp or await our reply.",
        "success"
      );
      setMessage("");
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : "Failed to submit.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <article className="mx-auto max-w-6xl space-y-14 px-4 pt-10 pb-28 sm:px-6 md:pb-16 lg:px-8">
      {/* Breadcrumb */}
      <nav
        aria-label={isAr ? "مسار التنقل" : "Breadcrumb"}
        className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#5B7294]"
      >
        <Link href="/" className="hover:text-[#071F49]">
          {isAr ? "الرئيسية" : "Home"}
        </Link>
        <span>/</span>
        <Link href="/services" className="hover:text-[#071F49]">
          {isAr ? "الخدمات والحلول التجارية" : "Commercial Services"}
        </Link>
        <span>/</span>
        <span className="font-bold text-[#071F49]">{service.eyebrow[locale]}</span>
      </nav>

      {/* 1. ABOVE-THE-FOLD SALES HERO */}
      <header className="relative overflow-hidden rounded-2xl border border-[#C8D4E6] border-t-[4px] border-t-[#071F49] bg-white p-6 shadow-[0_20px_48px_-24px_rgba(7,31,73,0.22)] sm:p-10">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-9">
            <div className="inline-flex items-center gap-2.5 text-xs font-extrabold tracking-[0.12em] text-[#4A6284] uppercase">
              <span aria-hidden="true" className="h-[2px] w-6 bg-[#071F49]" />
              <span>{service.eyebrow[locale]}</span>
            </div>

            <h1 className="text-2xl font-black leading-tight text-[#071F49] sm:text-4xl">
              {service.h1[locale]}
            </h1>

            <p className="text-sm leading-relaxed font-medium text-[#1F314F] sm:text-base">
              {service.leadAnswer[locale]}
            </p>

            {/* Clean Architectural Trust Line (No Colored Pills Behind Words) */}
            <p className="border-t border-[#DCE4F0] pt-3 text-xs font-bold text-[#4A6284]">
              {isAr
                ? "خبرة تنفيذية +15 عاماً  ·  مصر والسعودية والإمارات وقطر والكويت  ·  ربط قياس GA4 و Meta Pixel"
                : "15+ Years Executive Experience  ·  Egypt, KSA, UAE, Qatar & Kuwait  ·  GA4 & Meta Pixel Attribution Ready"}
            </p>

            {/* Primary Conversion CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button size="lg" onClick={() => scrollToFormWithPackage()}>
                <span>
                  {isAr ? "احصل على عرض سعر وخطة تنفيذ" : "Request Proposal & Quote"}
                </span>
                <DirectionalArrow className="h-4 w-4" />
              </Button>
              <a
                href={buildWhatsAppHref(selectedPackage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackWhatsAppClick({
                    source: "service_hero",
                    serviceSlug: service.slug,
                  })
                }
                className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[#071F49]/25 bg-white px-5 py-2.5 text-sm font-bold text-[#071F49] transition hover:border-[#071F49] hover:bg-[#071F49] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{isAr ? "تواصل مباشر عبر واتساب" : "Direct WhatsApp Inquiry"}</span>
              </a>
            </div>
          </div>

          {/* Sculpted 3D Platinum Service Icon */}
          <div className="flex justify-center lg:col-span-3">
            <div className="relative flex h-36 w-36 items-center justify-center sm:h-44 sm:w-44">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 rounded-full border border-[#C8D4E6]"
              />
              <img
                src={withBasePath(service.iconSrc)}
                alt={service.h1[locale]}
                className="relative z-10 h-32 w-32 object-contain drop-shadow-[0_18px_24px_rgba(7,31,73,0.25)] sm:h-36 sm:w-36"
              />
            </div>
          </div>
        </div>
      </header>

      {/* 2. PAIN POINTS VS. EXECUTIVE SOLUTION */}
      <section className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-[#C8D4E6] bg-[#F7F9FC] p-6 sm:p-8">
          <div className="flex items-center gap-2.5 border-b border-[#DCE4F0] pb-3 text-[#071F49]">
            <AlertTriangle className="h-4 w-4 shrink-0 text-[#4A6284]" />
            <h2 className="text-lg font-extrabold">
              {isAr
                ? "التحديات التي تهدر ميزانيات الشركات"
                : "Common Gaps That Drain Growth Budgets"}
            </h2>
          </div>
          <ul className="mt-4 space-y-3">
            {service.painPoints[locale].map((pain) => (
              <li
                key={pain}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[#17243A]/85"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#4A6284]" />
                <span>{pain}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[#071F49] bg-[#071F49] p-6 text-white sm:p-8">
          <div className="flex items-center gap-2.5 border-b border-white/15 pb-3">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#C8D4E6]" />
            <h2 className="text-lg font-extrabold text-white">
              {isAr
                ? "المنهجية التنفيذية التي نطبقها لك"
                : "The Executive Architecture We Deliver"}
            </h2>
          </div>
          <ul className="mt-4 space-y-3">
            {service.deliverables[locale].slice(0, 3).map((sol) => (
              <li
                key={sol}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-white/90"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C8D4E6]" />
                <span>{sol}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. FULL DELIVERABLES + REGIONAL MARKETS MATRIX */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-[#C8D4E6] bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
          <h2 className="border-b border-[#DCE4F0] pb-3 text-xl font-extrabold text-[#071F49]">
            {isAr
              ? "ماذا ستحصل عليه عند العمل مع أحمد الجارحي؟"
              : "Key Deliverables & Execution Scope"}
          </h2>
          <ul className="mt-5 space-y-3.5">
            {service.deliverables[locale].map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 text-sm leading-relaxed font-medium text-[#1F314F]"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#071F49]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 border-t border-[#DCE4F0] pt-4">
            <div className="text-xs font-extrabold tracking-wide text-[#071F49]">
              {isAr ? "المنصات والأدوات المعتمدة" : "Core Platforms & Stack"}
            </div>
            <p className="mt-1.5 text-xs font-semibold leading-relaxed text-[#4A6284]">
              {service.platformsOrTools.join("  ·  ")}
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-[#071F49] bg-[#071F49] p-6 text-white shadow-lg sm:p-8 lg:col-span-5">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.12em] text-white/75 uppercase">
              <Globe2 className="h-4 w-4" />
              <span>{isAr ? "نطاق التغطية الإقليمي" : "Regional Coverage"}</span>
            </div>
            <h2 className="text-xl font-extrabold leading-snug text-white">
              {isAr
                ? "نخدم العملاء والشركات في مصر والخليج والعالم العربي"
                : "Serving Enterprises & Founders Across Egypt & GCC"}
            </h2>
            <p className="text-sm leading-relaxed text-white/80">
              {service.regionalNote[locale]}
            </p>

            <ul className="grid grid-cols-2 gap-2.5 border-t border-white/15 pt-4 text-xs font-bold text-white/92">
              {TARGET_ARAB_MARKETS.map((m) => (
                <li key={m.code} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 shrink-0 bg-white/80" />
                  <span>{m[locale]}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border-t border-white/15 pt-4">
            <Link
              href={`/expertise/${service.relatedExpertiseSlug}`}
              className="inline-flex items-center gap-2 text-xs font-bold text-white hover:underline"
            >
              <span>
                {isAr
                  ? "استعرض الخبرة العملية الكاملة في هذا التخصص"
                  : "View Full Track Record & Related Work"}
              </span>
              <DirectionalArrow className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. MATCHING LIVE PORTFOLIO PROOF */}
      <section className="space-y-6">
        <SectionHeader
          eyebrow={isAr ? "نماذج حية من سابقة الأعمال" : "Verified Live Work"}
          title={
            isAr
              ? "منصات وأعمال منجزة مرتبطة بهذا التخصص"
              : "Live Platforms & Case Studies in This Domain"
          }
          action={
            <Link href="/portfolio">
              <Button variant="outline" size="sm">
                <span>{isAr ? "كل سابقة الأعمال" : "Full Portfolio"}</span>
                <DirectionalArrow className="h-4 w-4" />
              </Button>
            </Link>
          }
        />
        <FlagshipPortfolioShowcase projects={matchingProjects} compact />
      </section>

      {/* 4B. LIVE INTERACTIVE STORE DEMOS SHOWCASE (E-Commerce Only) */}
      {service.slug === "ecommerce" && (
        <section className="space-y-6">
          <SectionHeader
            eyebrow={
              isAr ? "جرّب المتجر بنفسك قبل الحجز" : "Interactive Live Storefronts"
            }
            title={
              isAr
                ? "نماذج متاجر حية قابلة للتجربة الآن — جرّب السلة وإتمام الطلب"
                : "Test Live Interactive Store Demos Before Booking"
            }
            subtitle={
              isAr
                ? "تصفح 3 نماذج كاملة لأكثر القطاعات طلباً في مصر والخليج، واختبر الفلاتر والعملات وسلة المشتريات وخطوة تأكيد الطلب على الجوال."
                : "Explore 3 ready storefronts across the highest-demand Egypt & GCC niches—test currency switching, variants, cart drawer, and checkout flow."
            }
          />

          <div className="grid gap-6 md:grid-cols-3">
            {[
              STORE_DEMOS.find((d) => d.niche === "fashion"),
              STORE_DEMOS.find((d) => d.niche === "perfumes"),
              STORE_DEMOS.find((d) => d.niche === "electronics"),
            ]
              .filter((d): d is NonNullable<typeof d> => Boolean(d))
              .map((demo) => {
                const previewImg =
                  demo.niche === "fashion"
                    ? "/demos/previews/fashion-2035.jpg"
                    : demo.niche === "perfumes"
                      ? "/demos/previews/perfumes-2035.jpg"
                      : "/demos/previews/electronics-2035.jpg";

                const isAuraLive = demo.niche === "fashion";

                return (
                  <div
                    key={demo.niche}
                    className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#C8D4E6] border-t-[4px] border-t-[#071F49] bg-white shadow-[0_14px_34px_-20px_rgba(7,31,73,0.22)] transition hover:border-[#071F49]"
                  >
                    <div>
                      <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#DCE4F0] bg-[#F7F9FC]">
                        <img
                          src={withBasePath(previewImg)}
                          alt={demo.brandName[locale]}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="space-y-3 p-6 pb-2">
                        <div className="flex items-center justify-between gap-2 text-xs font-extrabold tracking-wide text-[#4A6284]">
                          <span>
                            {isAuraLive
                              ? isAr
                                ? "الأزياء 2035 · نسخة حية مكتملة"
                                : "Fashion 2035 · Full Live Build"
                              : demo.label[locale]}
                          </span>
                          <ShoppingBag className="h-4 w-4 text-[#071F49]" />
                        </div>
                        <h3 className="text-lg font-black text-[#071F49]">
                          {isAuraLive
                            ? isAr
                              ? "AURA ATELIER — متجر الأزياء 2035"
                              : "AURA ATELIER — 2035 Fashion"
                            : demo.brandName[locale]}
                        </h3>
                        <p className="text-xs leading-relaxed text-[#253652]/85">
                          {demo.heroSubheadline[locale]}
                        </p>
                        <p className="border-t border-[#DCE4F0] pt-2.5 text-[11px] font-bold text-[#0A2858]">
                          {isAuraLive
                            ? isAr
                              ? "واجهة VisionOS مستقلة + 3D Fit + عملات (SAR/EGP/AED/USD)"
                              : "Independent VisionOS UI + 3D Fit + SAR/EGP/AED/USD"
                            : isAr
                              ? `${demo.products.length} منتجات تفاعلية · تحويل عملات (SAR/EGP/AED/USD)`
                              : `${demo.products.length} interactive items · SAR/EGP/AED/USD switcher`}
                        </p>
                      </div>
                    </div>

                    <div className="p-6 pt-4">
                      {isAuraLive ? (
                        <a
                          href="https://clothes.ahmedelgarhy.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() =>
                            trackDemoInteraction({
                              niche: demo.niche,
                              action: "open_demo",
                              locale,
                            })
                          }
                        >
                          <Button variant="primary" size="md" className="w-full">
                            <span>
                              {isAr
                                ? "افتح المتجر الحي (clothes.ahmedelgarhy.com)"
                                : "Open Live Store (clothes.ahmedelgarhy.com)"}
                            </span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </Button>
                        </a>
                      ) : (
                        <Link
                          href={`/stores/demo/${demo.niche}`}
                          onClick={() =>
                            trackDemoInteraction({
                              niche: demo.niche,
                              action: "open_demo",
                              locale,
                            })
                          }
                        >
                          <Button variant="secondary" size="md" className="w-full">
                            <span>
                              {isAr ? "جرّب المتجر الحي الآن" : "Launch Live Demo"}
                            </span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </Button>
                        </Link>
                      )}
                    </div>
                  </div>
                );
              })}
          </div>
        </section>
      )}

      {/* 5. ENGAGEMENT PACKAGES / TIERS */}
      <section className="space-y-6">
        <SectionHeader
          eyebrow={isAr ? "باقات ونماذج العمل" : "Engagement Packages"}
          title={
            isAr
              ? `اختر الباقة الأنسب لحجم مشروعك في ${service.eyebrow.ar}`
              : `Choose the Right Tier for ${service.eyebrow.en}`
          }
          subtitle={
            isAr
              ? "جميع الباقات واضحة ومباشرة ويمكن تخصيصها وفق السوق المستهدف ونطاق التنفيذ."
              : "Clear, structured execution tiers tailored cleanly to your target market."
          }
        />

        <div className="grid gap-6 md:grid-cols-3">
          {service.packages.map((pkg) => {
            const isHighlighted = Boolean(pkg.recommended);
            return (
              <div
                key={pkg.id}
                className={
                  isHighlighted
                    ? "flex h-full flex-col justify-between rounded-2xl border-2 border-[#071F49] bg-white p-6 shadow-[0_22px_48px_-20px_rgba(7,31,73,0.3)]"
                    : "flex h-full flex-col justify-between rounded-2xl border border-[#C8D4E6] bg-white p-6 shadow-xs"
                }
              >
                <div className="space-y-4">
                  <div className="space-y-2 border-b border-[#DCE4F0] pb-4">
                    {isHighlighted && (
                      <div className="text-[11px] font-black tracking-wider text-[#071F49] uppercase">
                        {isAr ? "الأكثر طلباً للشركات والمتاجر" : "Most Popular"}
                      </div>
                    )}
                    <h3 className="text-lg font-black text-[#071F49]">
                      {pkg.name[locale]}
                    </h3>
                    {(pkg.priceLabel || pkg.deliveryTime) && (
                      <div className="flex flex-wrap items-baseline justify-between gap-2 pt-0.5">
                        {pkg.priceLabel && (
                          <span className="text-2xl font-black tracking-tight text-[#071F49]">
                            {pkg.priceLabel[locale]}
                          </span>
                        )}
                        {pkg.deliveryTime && (
                          <span className="text-xs font-extrabold text-[#0A2858]">
                            {pkg.deliveryTime[locale]}
                          </span>
                        )}
                      </div>
                    )}
                    <p className="text-xs leading-relaxed text-[#4A6284]">
                      {pkg.subtitle[locale]}
                    </p>
                    {pkg.hostingHighlight && (
                      <p className="border-t border-[#DCE4F0] pt-2 text-[11px] font-extrabold text-[#071F49]">
                        {pkg.hostingHighlight[locale]}
                      </p>
                    )}
                  </div>

                  <ul className="space-y-2.5">
                    {pkg.features[locale].map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-xs leading-relaxed font-medium text-[#17243A]"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#071F49]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-2">
                  <Button
                    type="button"
                    size="md"
                    variant={isHighlighted ? "primary" : "secondary"}
                    className="w-full"
                    onClick={() => scrollToFormWithPackage(pkg.name[locale])}
                  >
                    <span>{pkg.ctaLabel[locale]}</span>
                    <DirectionalArrow className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* $99.99/yr Domain & Managed Cloud Hosting Highlight Strip (E-Commerce Only) */}
        {service.slug === "ecommerce" && (
          <div className="rounded-2xl border-2 border-[#071F49] bg-[#F7F9FC] p-6 sm:p-8">
            <div className="grid items-center gap-6 lg:grid-cols-12">
              <div className="space-y-2 lg:col-span-8">
                <div className="inline-flex items-center gap-2 text-xs font-black tracking-wider text-[#071F49] uppercase">
                  <Server className="h-4 w-4" />
                  <span>
                    {isAr
                      ? "باقة التشغيل والبنية السحابية السنوية"
                      : "Managed Domain & Cloud Infrastructure"}
                  </span>
                </div>
                <h3 className="text-xl font-black text-[#071F49]">
                  {isAr
                    ? "دومين .com رسمي + استضافة سحابية فائقة السرعة بـ $99.99 سنوياً ($8.33/شهر)"
                    : "Official .com Domain + Cloudflare CDN Cloud Hosting for $99.99/yr ($8.33/mo)"}
                </h3>
                <p className="text-sm leading-relaxed text-[#1F314F]">
                  {isAr
                    ? "مدعومة بشبكة Cloudflare CDN وشهادة SSL ونسخ احتياطي دوري ومهيأة لتحمل ذروة الحملات الإعلانية (حتى 100,000+ زيارة شهرية) — مع عمولة 0% على المبيعات للأبد. وتُمنح مجاناً للسنة الأولى ضمن باقتي «النمو والربح» و«المنظومة الشاملة»."
                    : "Backed by Cloudflare CDN, full SSL encryption, and periodic backups—engineered to absorb paid ad peaks (100,000+ monthly visits) with 0% sales commission forever. Included FREE for Year 1 in Growth and Full Ecosystem packages."}
                </p>
              </div>
              <div className="flex flex-col items-start gap-2 rounded-xl border border-[#C8D4E6] bg-white p-5 lg:col-span-4 lg:items-center lg:text-center">
                <span className="text-xs font-extrabold text-[#4A6284]">
                  {isAr ? "توفير 4× مقارنة بالمنصات الشهرية" : "4x Lower Cost Than SaaS Rentals"}
                </span>
                <span className="text-3xl font-black text-[#071F49]">$99.99 / yr</span>
                <span className="text-xs font-bold text-[#0A2858]">
                  {isAr ? "السنة الأولى مجاناً في باقة النمو" : "Year 1 FREE in Growth Tier"}
                </span>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 6. EXECUTION WORKFLOW (Icon-Based, Zero Serial Numerals) */}
      <section className="space-y-6">
        <SectionHeader
          eyebrow={isAr ? "منهجية التنفيذ" : "Execution Workflow"}
          title={
            isAr
              ? "كيف ننتقل من الفكرة إلى النتائج القابلة للقياس؟"
              : "From Discovery to Measurable Results"
          }
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {service.workflowSteps.map((step, idx) => {
            const Icon = WORKFLOW_ICONS[idx % WORKFLOW_ICONS.length];
            return (
              <div
                key={step.title.en}
                className="rounded-2xl border border-[#C8D4E6] bg-white p-5 space-y-3"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C8D4E6] bg-[#F7F9FC] text-[#071F49]">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="text-base font-extrabold text-[#071F49]">
                  {step.title[locale]}
                </h3>
                <p className="text-xs leading-relaxed text-[#253652]/85">
                  {step.description[locale]}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. OBJECTION-HANDLING FAQ */}
      <section className="space-y-5">
        <SectionHeader
          eyebrow={isAr ? "الأسئلة الشائعة" : "Frequently Asked Questions"}
          title={
            isAr
              ? `إجابات مباشرة حول ${service.eyebrow.ar}`
              : `Key Answers on ${service.eyebrow.en}`
          }
        />
        <div className="grid gap-4 md:grid-cols-2">
          {service.faqs.map((faq) => (
            <div
              key={faq.question.en}
              className="rounded-2xl border border-[#C8D4E6] bg-white p-6 space-y-2.5"
            >
              <h3 className="text-base font-extrabold text-[#071F49]">
                {faq.question[locale]}
              </h3>
              <p className="text-sm leading-relaxed text-[#253652]/85">
                {faq.answer[locale]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. INLINE HIGH-INTENT QUALIFICATION LEAD FORM */}
      <section
        id="service-lead-form"
        className="scroll-mt-24 rounded-2xl border border-[#071F49] bg-[#071F49] p-6 text-white shadow-[0_24px_56px_-22px_rgba(7,31,73,0.45)] sm:p-10"
      >
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.12em] text-[#C8D4E6] uppercase">
              <span aria-hidden="true" className="h-[2px] w-6 bg-[#C8D4E6]" />
              <span>{isAr ? "اطلب عرض سعر وتنفيذ" : "Start Your Project"}</span>
            </div>

            <h2 className="text-2xl font-black leading-snug text-white sm:text-3xl">
              {isAr
                ? `ابدأ مشروعك في ${service.eyebrow.ar} الآن`
                : `Launch Your ${service.eyebrow.en} Project`}
            </h2>

            <p className="text-sm leading-relaxed text-white/80">
              {isAr
                ? "سجّل بياناتك ليتم حفظ الطلب في مركز التحكم وتقييم المتطلبات، أو انتقل مباشرة لمحادثة واتساب بخطة واضحة."
                : "Submit your brief to register your inquiry in our Control Center, or jump straight into a pre-filled WhatsApp consultation."}
            </p>

            <div className="space-y-2 border-t border-white/15 pt-4 text-xs font-semibold text-white/85">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C8D4E6]" />
                <span>
                  {isAr
                    ? "تقييم مبدئي مجاني وخارطة عمل واضحة"
                    : "Complimentary initial diagnostic & roadmap"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C8D4E6]" />
                <span>
                  {isAr
                    ? "توثيق كامل للمصدر والتحويلات بدقة"
                    : "Direct founder communication — no agency layers"}
                </span>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={buildWhatsAppHref(selectedPackage)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackWhatsAppClick({
                    source: "service_form_sidebar",
                    serviceSlug: service.slug,
                  })
                }
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-white hover:text-[#071F49]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{isAr ? "أو تواصل فوراً عبر واتساب" : "Or Chat Directly on WhatsApp"}</span>
              </a>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 text-[#17243A] lg:col-span-7">
            {submittedId ? (
              <div className="space-y-4 py-6 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-[#071F49]" />
                <h3 className="text-xl font-black text-[#071F49]">
                  {isAr ? "تم استلام طلبك بنجاح!" : "Inquiry Received Successfully"}
                </h3>
                <p className="text-sm text-[#17243A]/80">
                  {isAr
                    ? "تم تسجيل بياناتك وبإمكانك تسريع البدء بمراسلتنا مباشرة على واتساب."
                    : "Your project brief has been logged. You can also message us directly on WhatsApp to expedite."}
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <a
                    href={buildWhatsAppHref(selectedPackage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackWhatsAppClick({
                        source: "service_post_submit",
                        serviceSlug: service.slug,
                      })
                    }
                  >
                    <Button>
                      <MessageCircle className="h-4 w-4" />
                      <span>{isAr ? "تأكيد عبر واتساب الآن" : "Confirm on WhatsApp"}</span>
                    </Button>
                  </a>
                  <Button
                    variant="secondary"
                    type="button"
                    onClick={() => setSubmittedId(null)}
                  >
                    {isAr ? "إرسال طلب آخر" : "Send Another Request"}
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleLeadSubmit} className="space-y-4">
                <input
                  type="text"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={isAr ? "الاسم الكامل *" : "Full Name *"}
                    className="w-full rounded-xl border border-[#C8D4E6] bg-[#F7F9FC] px-4 py-3 text-sm outline-none focus:border-[#071F49] focus:bg-white"
                  />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={isAr ? "رقم الواتساب / الهاتف *" : "WhatsApp / Phone *"}
                    className="w-full rounded-xl border border-[#C8D4E6] bg-[#F7F9FC] px-4 py-3 text-sm outline-none focus:border-[#071F49] focus:bg-white"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={isAr ? "البريد الإلكتروني *" : "Email Address *"}
                    className="w-full rounded-xl border border-[#C8D4E6] bg-[#F7F9FC] px-4 py-3 text-sm outline-none focus:border-[#071F49] focus:bg-white"
                  />
                  <select
                    value={selectedPackage}
                    onChange={(e) => setSelectedPackage(e.target.value)}
                    className="w-full rounded-xl border border-[#C8D4E6] bg-[#F7F9FC] px-4 py-3 text-sm font-semibold text-[#071F49] outline-none focus:border-[#071F49] focus:bg-white"
                  >
                    {service.packages.map((pkg) => (
                      <option key={pkg.id} value={pkg.name[locale]}>
                        {pkg.name[locale]}
                      </option>
                    ))}
                  </select>
                </div>

                <input
                  type="text"
                  value={budgetOrValue}
                  onChange={(e) => setBudgetOrValue(e.target.value)}
                  placeholder={
                    isAr
                      ? "الميزانية التقديرية أو الدولة المستهدفة (مصر / السعودية / الإمارات...)"
                      : "Estimated Budget or Target Market (Egypt / KSA / UAE...)"
                  }
                  className="w-full rounded-xl border border-[#C8D4E6] bg-[#F7F9FC] px-4 py-3 text-sm outline-none focus:border-[#071F49] focus:bg-white"
                />

                <textarea
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    isAr
                      ? "اشرح بإيجاز مشروعك أو هدفك التسويقي / البرمجي *"
                      : "Briefly describe your project or target business goal *"
                  }
                  className="w-full rounded-xl border border-[#C8D4E6] bg-[#F7F9FC] px-4 py-3 text-sm outline-none focus:border-[#071F49] focus:bg-white"
                />

                <label className="flex items-start gap-2.5 text-xs text-[#17243A]/80 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-[#C8D4E6] accent-[#071F49]"
                  />
                  <span>
                    {isAr
                      ? "أوافق على معالجة بياناتي للتواصل بخصوص هذه الخدمة وفق سياسة الخصوصية."
                      : "I consent to processing my inquiry details in accordance with the Privacy Policy."}
                  </span>
                </label>

                <Button type="submit" size="lg" className="w-full" loading={submitting}>
                  <Send className="h-4 w-4" />
                  <span>
                    {isAr ? "إرسال الطلب والحصول على عرض السعر" : "Submit Request & Get Proposal"}
                  </span>
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Internal Cross-Linking Mesh for PageRank & Discovery */}
      <section className="space-y-5 border-t border-[#DCE4F0] pt-10">
        <h2 className="text-lg font-extrabold text-[#071F49]">
          {isAr
            ? "خدمات وحلول أخرى يقدمها أحمد الجارحي في مصر والخليج"
            : "Related Executive Services"}
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {otherServices.map((item) => (
            <Link
              key={item.slug}
              href={`/services/${item.slug}`}
              className="group flex items-center gap-3 rounded-xl border border-[#C8D4E6] bg-white p-3.5 transition hover:-translate-y-0.5 hover:border-[#071F49]"
            >
              <img
                src={withBasePath(item.iconSrc)}
                alt=""
                className="h-10 w-10 shrink-0 object-contain"
              />
              <span className="text-xs font-extrabold text-[#071F49] group-hover:underline">
                {item.eyebrow[locale]}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Sticky Mobile Conversion Bar (sits cleanly above MobileBottomNav) */}
      <div className="fixed bottom-[66px] inset-x-3 z-30 flex items-center gap-2 rounded-2xl border border-[#C8D4E6] bg-white/95 p-2 shadow-[0_12px_32px_-8px_rgba(7,31,73,0.28)] backdrop-blur-md md:hidden">
        <Button
          type="button"
          size="sm"
          className="flex-1"
          onClick={() => scrollToFormWithPackage()}
        >
          <span>{isAr ? "اطلب عرض سعر" : "Request Quote"}</span>
        </Button>
        <a
          href={buildWhatsAppHref(selectedPackage)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackWhatsAppClick({
              source: "service_sticky_mobile",
              serviceSlug: service.slug,
            })
          }
          className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#071F49] bg-white px-3.5 text-xs font-bold text-[#071F49]"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>{isAr ? "واتساب" : "WhatsApp"}</span>
        </a>
      </div>
    </article>
  );
}
