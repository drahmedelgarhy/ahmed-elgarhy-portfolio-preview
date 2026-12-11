"use client";

import React, { useEffect, useState } from "react";
import { Briefcase } from "lucide-react";
import { DEFAULT_EXPERIENCES } from "@/data/verified-content";
import { useLocale } from "@/i18n/LocaleContext";
import { getPublishedExperiences } from "@/lib/firebase/firestore-service";
import type { ExperienceCategory, ExperienceItem } from "@/types/ecosystem";
import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";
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
  const { locale, dict, tText, tList } = useLocale();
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
                : "border-[#DCE2EA] bg-white/85 text-[#17243A] hover:border-[#6682AA]"
            )}
          >
            {dict.experienceCategories[cat]}
          </button>
        ))}
      </div>

      {/* Timeline */}
      <div className="relative space-y-6 before:absolute before:inset-y-2 before:start-5 before:w-px before:bg-[#DCE2EA] sm:before:start-7">
        {filtered.map((exp, index) => (
          <div key={exp.id} className="relative ps-12 sm:ps-16">
            <div className="absolute start-2 top-6 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#071F49] text-xs font-bold text-white shadow sm:start-3.5">
              {index + 1}
            </div>
            <GlassCard strong className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="blue">
                      {dict.experienceCategories[exp.category] || exp.category}
                    </Badge>
                    <Badge variant="silver">{tText(exp.period)}</Badge>
                  </div>
                  <h2 className="text-xl font-bold text-[#071F49]">{tText(exp.title)}</h2>
                  <p className="flex items-center gap-2 text-sm font-semibold text-[#6682AA]">
                    <Briefcase className="h-4 w-4" />
                    <span>{tText(exp.organization)}</span>
                  </p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[#17243A]/85 sm:text-base">
                {tText(exp.summary)}
              </p>

              {tList(exp.responsibilities).length > 0 && (
                <ul className="grid gap-2 border-t border-[#DCE2EA] pt-4 sm:grid-cols-2">
                  {tList(exp.responsibilities).map((resp, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#17243A]/80"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#071F49]" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              )}

              {exp.industries && tList(exp.industries).length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {tList(exp.industries).map((ind, idx) => (
                    <Badge key={idx} variant="silver">
                      {ind}
                    </Badge>
                  ))}
                </div>
              )}
            </GlassCard>
          </div>
        ))}
      </div>
    </div>
  );
}
