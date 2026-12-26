import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SEO_SERVICES, getSeoServiceBySlug } from "@/data/seo-services";
import { ServiceSeoLandingClient } from "@/components/services/ServiceSeoLandingClient";

export function generateStaticParams() {
  return SEO_SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getSeoServiceBySlug(slug);
  if (!service) return { title: "Services | أحمد الجارحي" };

  const canonical = `https://ahmedelgarhy.com/services/${service.slug}`;
  return {
    title: service.metaTitle.ar,
    description: service.metaDescription.ar,
    keywords: service.keywords,
    alternates: { canonical },
    openGraph: {
      type: "website",
      locale: "ar_EG",
      alternateLocale: ["ar_SA", "ar_AE", "ar_QA", "ar_KW", "en_US"],
      url: canonical,
      title: `${service.metaTitle.ar} | أحمد الجارحي`,
      description: service.metaDescription.ar,
      images: [
        {
          url: "/images/ahmed-portrait-original.png",
          width: 682,
          height: 1024,
          alt: service.metaTitle.ar,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.metaTitle.ar} | أحمد الجارحي`,
      description: service.metaDescription.ar,
      images: ["/images/ahmed-portrait-original.png"],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getSeoServiceBySlug(slug);
  if (!service) notFound();

  const serviceUrl = `https://ahmedelgarhy.com/services/${service.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${serviceUrl}#service`,
        name: service.h1.ar,
        alternateName: service.h1.en,
        description: service.metaDescription.ar,
        url: serviceUrl,
        serviceType: service.eyebrow.ar,
        provider: { "@id": "https://ahmedelgarhy.com/#person" },
        areaServed: [
          { "@type": "Country", name: "Egypt" },
          { "@type": "Country", name: "Saudi Arabia" },
          { "@type": "Country", name: "United Arab Emirates" },
          { "@type": "Country", name: "Qatar" },
          { "@type": "Country", name: "Kuwait" },
          { "@type": "Country", name: "Bahrain" },
          { "@type": "Country", name: "Oman" },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${serviceUrl}#faq`,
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
            name: "الخدمات",
            item: "https://ahmedelgarhy.com/services",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: service.eyebrow.ar,
            item: serviceUrl,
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
