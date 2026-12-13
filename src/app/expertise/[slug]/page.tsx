import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DEFAULT_EXPERTISE } from "@/data/verified-content";
import { ExpertiseDetailClient } from "@/components/expertise/ExpertiseDetailClient";

export function generateStaticParams() {
  return DEFAULT_EXPERTISE.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = DEFAULT_EXPERTISE.find((entry) => entry.slug === slug);
  if (!item) return { title: "Expertise" };
  return {
    title: `${item.title.ar} — أحمد الجارحي | ${item.title.en}`,
    description: `${item.description.ar} — خدمات ${item.title.ar} في مصر والسعودية والإمارات وقطر والكويت.`,
    keywords: [
      item.title.ar,
      item.title.en,
      `${item.title.ar} مصر`,
      `${item.title.ar} السعودية`,
      `${item.title.ar} الإمارات`,
      `${item.title.ar} قطر`,
      `${item.title.ar} الكويت`,
      "أحمد الجارحي",
      "Ahmed Elgarhy",
      "ميديا باينج",
      "تسويق إلكتروني",
    ],
    alternates: {
      canonical: `https://ahmedelgarhy.com/expertise/${item.slug}`,
    },
    openGraph: {
      title: `${item.title.ar} — أحمد الجارحي | Ahmed Elgarhy`,
      description: item.description.ar,
      url: `https://ahmedelgarhy.com/expertise/${item.slug}`,
      type: "website",
      locale: "ar_EG",
      alternateLocale: ["ar_SA", "ar_AE", "ar_QA", "ar_KW", "en_US"],
    },
  };
}

export default async function ExpertiseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exists = DEFAULT_EXPERTISE.some((item) => item.slug === slug);
  if (!exists) notFound();
  return <ExpertiseDetailClient slug={slug} />;
}
