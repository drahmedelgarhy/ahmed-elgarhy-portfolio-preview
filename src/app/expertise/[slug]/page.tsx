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
    title: `${item.title.ar} | ${item.title.en}`,
    description: item.description.en,
    alternates: {
      canonical: `https://ahmedelgarhy.com/expertise/${item.slug}`,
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
