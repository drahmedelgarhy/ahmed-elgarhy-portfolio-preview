"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { DEFAULT_EXPERTISE } from "@/data/verified-content";
import { useLocale } from "@/i18n/LocaleContext";
import { getPublishedExpertise } from "@/lib/firebase/firestore-service";
import type { ExpertiseItem } from "@/types/ecosystem";
import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";

export default function ExpertiseHubPage() {
  const { locale, dict, tText } = useLocale();
  const [items, setItems] = useState<ExpertiseItem[]>(DEFAULT_EXPERTISE);

  useEffect(() => {
    getPublishedExpertise().then(setItems).catch(() => undefined);
  }, []);

  const DirectionalArrow = locale === "ar" ? ArrowLeft : ArrowRight;

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeader
        as="h1"
        eyebrow={dict.home.expertiseEyebrow}
        title={dict.nav.expertise}
        subtitle={
          locale === "ar"
            ? "صفحة مستقلة ومفصّلة لكل تخصص من التخصصات الـ 14 تشمل الوصف، المهارات، الخدمات، الأدوات، الخبرة العملية، والأعمال المرتبطة."
            : "Dedicated deep-dive pages for each of the 14 disciplines covering scope, skills, services, tools, practical record, and related projects."
        }
      />

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <Link key={item.id} href={`/expertise/${item.slug}`} className="group">
            <GlassCard interactive strong className="flex h-full flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="navy">{String(item.order).padStart(2, "0")}</Badge>
                  <DirectionalArrow className="h-4 w-4 text-[#6682AA] transition group-hover:text-[#071F49]" />
                </div>
                <h2 className="text-xl font-bold text-[#071F49]">{tText(item.title)}</h2>
                <p className="text-sm font-medium text-[#6682AA]">{tText(item.tagline)}</p>
                <p className="text-sm leading-relaxed text-[#17243A]/80">
                  {tText(item.description)}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 border-t border-[#DCE2EA] pt-4">
                {item.tools.slice(0, 4).map((tool) => (
                  <Badge key={tool} variant="silver">
                    {tool}
                  </Badge>
                ))}
              </div>
            </GlassCard>
          </Link>
        ))}
      </div>
    </div>
  );
}
