"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Globe2, MessageCircle } from "lucide-react";
import {
  SEO_SERVICES,
  TARGET_ARAB_MARKETS,
  type SeoServicePageData,
} from "@/data/seo-services";
import { useLocale } from "@/i18n/LocaleContext";
import { withBasePath } from "@/lib/base-path";
import { Button } from "@/components/ui/Button";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ServiceSeoLandingClient({
  service,
}: {
  service: SeoServicePageData;
}) {
  const { locale } = useLocale();
  const isAr = locale === "ar";
  const DirectionalArrow = isAr ? ArrowLeft : ArrowRight;

  const whatsappUrl = `https://wa.me/mr.elgarhy?text=${encodeURIComponent(
    service.whatsappPrefill
  )}`;
  const otherServices = SEO_SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <article className="mx-auto max-w-6xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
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

      {/* Hero Service Card — Clean Architectural Royal Navy & Platinum (Zero Colored Word Boxes) */}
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

            {/* Self-Contained GEO Authoritative Answer Block (Top 30% Citability) */}
            <p className="text-sm leading-relaxed font-medium text-[#1F314F] sm:text-base">
              {service.leadAnswer[locale]}
            </p>

            {/* Primary Conversion CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href={`/contact?type=service&subject=${encodeURIComponent(
                  service.eyebrow.ar
                )}`}
              >
                <Button size="lg">
                  <span>
                    {isAr ? "اطلب الخدمة / احجز استشارة" : "Request Service / Book Call"}
                  </span>
                  <DirectionalArrow className="h-4 w-4" />
                </Button>
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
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

      {/* Deliverables + Target Arab Markets Matrix */}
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

        {/* Regional Authority Coverage — Egypt, KSA, UAE, Qatar, Kuwait */}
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

      {/* Structured Question-Based FAQ Block (Matches Google & AI Overview Query Patterns) */}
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
    </article>
  );
}
