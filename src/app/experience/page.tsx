"use client";

import React, { useEffect, useState } from "react";
import { DEFAULT_EXPERIENCES } from "@/data/verified-content";
import { useLocale } from "@/i18n/LocaleContext";
import { getPublishedExperiences } from "@/lib/firebase/firestore-service";
import type { ExperienceCategory, ExperienceItem } from "@/types/ecosystem";
import { ExperienceCard3D } from "@/components/experience/ExperienceCard3D";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

const CATEGORIES: ("all" | ExperienceCategory)[] = [
  "all",
  "marketing-management",
  "real-estate",
  "media-buying",
  "business-development",
  "software-development",
  "creative-production",
  "training-coaching",
];

export default function ExperiencePage() {
  const { locale, dict } = useLocale();
  const [items, setItems] = useState<ExperienceItem[]>(DEFAULT_EXPERIENCES);
  const [selected, setSelected] = useState<"all" | ExperienceCategory>("all");

  useEffect(() => {
    getPublishedExperiences().then(setItems).catch(() => undefined);
  }, []);

  const filtered =
    selected === "all" ? items : items.filter((item) => item.category === selected);

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeader
        as="h1"
        eyebrow={locale === "ar" ? "15 عامًا من القيادة والتنفيذ" : "15-Year Career Timeline"}
        title={dict.nav.experience}
        subtitle={
          locale === "ar"
            ? "مسيرة مهنية متعددة التخصصات تُدار وتُحدّث بالكامل من لوحة التحكم دون ذكر أسماء شركات غير مُضافة."
            : "A multidisciplinary track across marketing management, real estate, engineering, creative direction, and certified training."
        }
      />

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelected(cat)}
            className={cn(
              "min-h-10 rounded-xl border px-4 py-2 text-xs font-semibold transition cursor-pointer sm:text-sm",
              selected === cat
                ? "border-[#071F49] bg-[#071F49] text-white shadow-xs"
                : "border-[#DCE2EA] bg-white/85 text-[#17243A] hover:border-[#071F49]/40"
            )}
          >
            {dict.experienceCategories[cat]}
          </button>
        ))}
      </div>

      {/* 3D Architectural Career Timeline */}
      <div className="relative space-y-7 before:absolute before:inset-y-2 before:start-5 before:w-px before:bg-[#C8D4E6] sm:before:start-7">
        {filtered.map((exp, index) => (
          <div key={exp.id} className="relative ps-12 sm:ps-16">
            <div className="absolute start-2 top-7 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#071F49] font-mono text-xs font-bold text-white shadow sm:start-3.5">
              {index + 1}
            </div>
            <ExperienceCard3D
              exp={exp}
              index={index}
              locale={locale}
              categoryLabel={dict.experienceCategories[exp.category] || exp.category}
              mode="full"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
