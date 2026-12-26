import React from "react";
import type { Metadata } from "next";
import { FLAGSHIP_PROJECTS, getFlagshipBySlug } from "@/data/flagship-projects";
import { ProjectDetailClient } from "@/components/portfolio/ProjectDetailClient";

export function generateStaticParams() {
  return [...FLAGSHIP_PROJECTS.map((p) => ({ slug: p.slug })), { slug: "_" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const flagship = getFlagshipBySlug(slug);
  if (!flagship) {
    return {
      title: "دراسة حالة مشروع | أحمد الجارحي",
    };
  }

  const canonical = `https://ahmedelgarhy.com/portfolio/${flagship.slug}`;
  return {
    title: `${flagship.title.ar} (${flagship.domainLabel})`,
    description: flagship.summary.ar,
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: canonical,
      title: `${flagship.title.ar} | أحمد الجارحي`,
      description: flagship.summary.ar,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const flagship = getFlagshipBySlug(slug);

  const jsonLd = flagship
    ? {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: flagship.title.ar,
        alternateName: flagship.title.en,
        url: flagship.liveUrl || `https://ahmedelgarhy.com/portfolio/${flagship.slug}`,
        applicationCategory: flagship.sector.en,
        description: flagship.summary.ar,
        creator: { "@id": "https://ahmedelgarhy.com/#person" },
      }
    : null;

  return (
    <>
      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      ) : null}
      <ProjectDetailClient slug={slug} />
    </>
  );
}
