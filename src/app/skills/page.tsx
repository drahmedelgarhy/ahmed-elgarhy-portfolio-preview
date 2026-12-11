"use client";

import React, { useEffect, useState } from "react";
import { Code2, Cpu, Layers, Palette, Server, TrendingUp, Users } from "lucide-react";
import { DEFAULT_OWNER_PROFILE, DEFAULT_SKILLS } from "@/data/verified-content";
import { useLocale } from "@/i18n/LocaleContext";
import { getPublicProfile, getPublishedSkills } from "@/lib/firebase/firestore-service";
import type { SkillCategory, SkillItem } from "@/types/ecosystem";
import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

const SKILL_CATEGORIES: { key: "all" | SkillCategory; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: "all", icon: Layers },
  { key: "marketing", icon: TrendingUp },
  { key: "leadership", icon: Users },
  { key: "programming", icon: Code2 },
  { key: "design", icon: Palette },
  { key: "creative", icon: Layers },
  { key: "infrastructure", icon: Server },
  { key: "ai-automation", icon: Cpu },
];

export default function SkillsPage() {
  const { locale, dict, tText } = useLocale();
  const [skills, setSkills] = useState<SkillItem[]>(DEFAULT_SKILLS);
  const [selected, setSelected] = useState<"all" | SkillCategory>("all");

  useEffect(() => {
    getPublishedSkills().then(setSkills).catch(() => undefined);
  }, []);

  const visibleGroups = SKILL_CATEGORIES.filter(
    (g) => g.key !== "all" && (selected === "all" || selected === g.key)
  );

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeader
        as="h1"
        eyebrow={dict.home.skillsEyebrow}
        title={dict.nav.skills}
        subtitle={
          locale === "ar"
            ? "توزيع احترافي للمهارات عبر 7 مجموعات متكاملة تغطي التسويق والقيادة والبرمجة والتصميم والبنية التقنية والذكاء الاصطناعي."
            : "Structured capability matrix across 7 domains covering Marketing, Leadership, Programming, Design, Creative Production, Infrastructure, and AI."
        }
      />

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {SKILL_CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          return (
            <button
              key={cat.key}
              type="button"
              onClick={() => setSelected(cat.key)}
              className={cn(
                "inline-flex min-h-10 items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition cursor-pointer sm:text-sm",
                selected === cat.key
                  ? "border-[#071F49] bg-[#071F49] text-white"
                  : "border-[#DCE2EA] bg-white/85 text-[#17243A] hover:border-[#6682AA]"
              )}
            >
              <Icon className="h-4 w-4" />
              <span>{dict.skillCategories[cat.key]}</span>
            </button>
          );
        })}
      </div>

      {/* Grouped Matrix */}
      <div className="space-y-8">
        {visibleGroups.map((group) => {
          const items = skills.filter((s) => s.category === group.key);
          if (items.length === 0) return null;
          const GroupIcon = group.icon;

          return (
            <section key={group.key} className="space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#071F49] text-white">
                  <GroupIcon className="h-4 w-4" />
                </div>
                <h2 className="text-xl font-bold text-[#071F49]">
                  {dict.skillCategories[group.key]}
                </h2>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {items.map((skill) => (
                  <GlassCard key={skill.id} strong className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-base font-bold text-[#071F49]">{tText(skill.name)}</h3>
                      <Badge variant="navy">{skill.level}%</Badge>
                    </div>
                    <p className="text-sm leading-relaxed text-[#17243A]/80">
                      {tText(skill.description)}
                    </p>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[#DCE2EA]">
                      <div
                        className="h-full rounded-full bg-[#071F49]"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                    {skill.tools && skill.tools.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {skill.tools.map((tool) => (
                          <Badge key={tool} variant="silver">
                            {tool}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </GlassCard>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* Languages & Creative Suite Summary */}
      <GlassCard strong className="grid gap-6 md:grid-cols-2">
        <div className="space-y-3">
          <h2 className="text-lg font-bold text-[#071F49]">
            {locale === "ar" ? "اللغات" : "Languages"}
          </h2>
          <div className="space-y-2.5">
            {DEFAULT_OWNER_PROFILE.languages.map((lang) => (
              <div key={lang.id} className="flex items-center justify-between rounded-xl bg-[#F7F8FA] p-3">
                <span className="font-semibold text-[#071F49]">{tText(lang.name)}</span>
                <Badge variant="blue">{tText(lang.level)}</Badge>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="text-lg font-bold text-[#071F49]">
            {locale === "ar" ? "البرامج الإبداعية المعتمدة" : "Creative Software Suite"}
          </h2>
          <div className="flex flex-wrap gap-2">
            {["Adobe Photoshop", "Adobe Illustrator", "Figma", "Adobe Premiere Pro"].map(
              (software) => (
                <Badge key={software} variant="silver" className="py-2 px-4 text-sm">
                  {software}
                </Badge>
              )
            )}
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
