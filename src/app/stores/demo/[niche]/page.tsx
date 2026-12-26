import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { STORE_DEMOS, getStoreDemoByNiche } from "@/data/store-demos";
import { StoreDemoClient } from "@/components/stores/StoreDemoClient";
import { AuraFashionStoreClient } from "@/components/stores/AuraFashionStoreClient";

export function generateStaticParams() {
  return STORE_DEMOS.map((demo) => ({ niche: demo.niche }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ niche: string }>;
}): Promise<Metadata> {
  const { niche } = await params;
  const demo = getStoreDemoByNiche(niche);
  if (!demo) {
    return { title: "Live Store Demo | أحمد الجارحي" };
  }

  const canonical = `https://ahmedelgarhy.com/stores/demo/${demo.niche}`;
  return {
    title: `${demo.brandName.ar} — متجر تفاعلي (${demo.label.ar})`,
    description: demo.heroSubheadline.ar,
    alternates: { canonical },
    openGraph: {
      type: "website",
      locale: "ar_EG",
      alternateLocale: ["ar_SA", "ar_AE", "en_US"],
      url: canonical,
      title: `${demo.brandName.ar} — معاينة متجر إلكتروني حي`,
      description: demo.heroSubheadline.ar,
      images: [
        {
          url: "/images/ahmed-portrait-original.png",
          width: 682,
          height: 1024,
          alt: demo.brandName.ar,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${demo.brandName.ar} — معاينة متجر إلكتروني حي`,
      description: demo.heroSubheadline.ar,
      images: ["/images/ahmed-portrait-original.png"],
    },
  };
}

export default async function StoreDemoPage({
  params,
}: {
  params: Promise<{ niche: string }>;
}) {
  const { niche } = await params;
  const demo = getStoreDemoByNiche(niche);
  if (!demo) notFound();

  if (demo.niche === "fashion") {
    return <AuraFashionStoreClient />;
  }

  return <StoreDemoClient demo={demo} />;
}
