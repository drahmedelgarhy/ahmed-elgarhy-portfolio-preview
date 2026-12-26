import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSeoServiceBySlug } from "@/data/seo-services";
import { ServiceSeoLandingClient } from "@/components/services/ServiceSeoLandingClient";

const storesUrl = "https://ahmedelgarhy.com/stores";

export const metadata: Metadata = {
  title:
    "امتلك متجرك الإلكتروني الجاهز خلال 48 ساعة — عمولة 0% ودومين واستضافة بـ $99.99/سنة | أحمد الجارحي",
  description:
    "صمّم وبرمج متجرك الإلكتروني الجاهز للإعلانات خلال 48–72 ساعة بـ 15 منتجاً جاهزاً، عمولة 0% على المبيعات، ربط Meta Pixel و CAPI و GA4 و GTM وبوابات الدفع في مصر والخليج، مع عرض الدومين .com والاستضافة السحابية بـ $99.99 سنوياً.",
  keywords: [
    "تصميم متجر الكتروني",
    "برمجة متجر الكتروني",
    "متجر الكتروني جاهز",
    "انشاء متجر الكتروني في مصر والسعودية",
    "متجر الكتروني بدون عمولة",
  ],
  alternates: { canonical: storesUrl },
  openGraph: {
    type: "website",
    locale: "ar_EG",
    alternateLocale: ["ar_SA", "ar_AE", "ar_QA", "ar_KW", "en_US"],
    url: storesUrl,
    title: "امتلك متجرك الإلكتروني الجاهز للإعلانات خلال 48 ساعة | أحمد الجارحي",
    description:
      "متاجر إلكترونية سريعة بملكية كاملة و15 منتجاً جاهزاً وربط Meta Pixel + CAPI + GA4 وبوابات الدفع في مصر والخليج.",
    images: [
      {
        url: "/images/ahmed-portrait-original.png",
        width: 682,
        height: 1024,
        alt: "تصميم وبرمجة المتاجر الإلكترونية الجاهزة — أحمد الجارحي",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "امتلك متجرك الإلكتروني الجاهز للإعلانات خلال 48 ساعة | أحمد الجارحي",
    description:
      "متاجر إلكترونية سريعة بملكية كاملة و15 منتجاً جاهزاً وربط Meta Pixel + CAPI + GA4.",
    images: ["/images/ahmed-portrait-original.png"],
  },
};

export default function StoresLandingPage() {
  const service = getSeoServiceBySlug("ecommerce");
  if (!service) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${storesUrl}#service`,
        name: service.h1.ar,
        alternateName: service.h1.en,
        description: service.metaDescription.ar,
        url: storesUrl,
        serviceType: service.eyebrow.ar,
        provider: { "@id": "https://ahmedelgarhy.com/#person" },
        areaServed: [
          { "@type": "Country", name: "Egypt" },
          { "@type": "Country", name: "Saudi Arabia" },
          { "@type": "Country", name: "United Arab Emirates" },
          { "@type": "Country", name: "Qatar" },
          { "@type": "Country", name: "Kuwait" },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Turnkey E-Commerce Store Packages",
          itemListElement: [
            {
              "@type": "Offer",
              name: "Rapid Launch Store (48h Delivery)",
              price: "199",
              priceCurrency: "USD",
              description: "Bilingual mobile-first store + 15 ready products + COD + Meta Pixel",
            },
            {
              "@type": "Offer",
              name: "Growth & Ads-Ready Store (Year 1 Hosting FREE)",
              price: "399",
              priceCurrency: "USD",
              description:
                "Custom CRO storefront + Year 1 .com Domain & Cloud Hosting FREE + Paymob/Mada/Apple Pay/Tabby/Tamara + Meta Pixel + CAPI + GA4 + GTM",
            },
            {
              "@type": "Offer",
              name: "Full Commerce Ecosystem + AI",
              price: "749",
              priceCurrency: "USD",
              description:
                "35 ready products + PWA app + 24/7 AI Sales Assistant + 3 Ad Creatives + Year 1 .com Domain & Cloud Hosting FREE",
            },
            {
              "@type": "Offer",
              name: "Annual Managed .com Domain + Cloudflare CDN Cloud Hosting",
              price: "99.99",
              priceCurrency: "USD",
              description:
                "Official .com domain + Cloudflare CDN cloud hosting + SSL + periodic backups engineered for ad peaks (100,000+ monthly visits)",
            },
          ],
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${storesUrl}#faq`,
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question.ar,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer.ar,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "الرئيسية",
            item: "https://ahmedelgarhy.com",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "المتاجر الإلكترونية الجاهزة",
            item: storesUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServiceSeoLandingClient service={service} />
    </>
  );
}
