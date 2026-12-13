"use client";

import React, { useEffect, useState } from "react";
import { DEFAULT_EXPERTISE } from "@/data/verified-content";
import { useLocale } from "@/i18n/LocaleContext";
import { getPublishedExpertise } from "@/lib/firebase/firestore-service";
import type { ExpertiseItem } from "@/types/ecosystem";
import { ExpertiseCard3D } from "@/components/expertise/ExpertiseCard3D";
import { SectionHeader } from "@/components/ui/SectionHeader";

export default function ExpertiseHubPage() {
  const { locale, dict } = useLocale();
  const [items, setItems] = useState<ExpertiseItem[]>(DEFAULT_EXPERTISE);

  useEffect(() => {
    getPublishedExpertise().then(setItems).catch(() => undefined);
  }, []);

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

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <ExpertiseCard3D
            key={item.id}
            item={item}
            locale={locale}
            showDescription
          />
        ))}
      </div>
    </div>
  );
}
