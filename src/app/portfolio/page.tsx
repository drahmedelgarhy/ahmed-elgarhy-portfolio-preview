"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Briefcase, ExternalLink, Search, Video } from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { useAuth } from "@/lib/firebase/auth-context";
import { getPublishedProjects } from "@/lib/firebase/firestore-service";
import type { ProjectCategory, ProjectItem } from "@/types/ecosystem";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

const CATEGORIES: ("all" | ProjectCategory)[] = [
  "all",
  "real-estate",
  "marketing-campaigns",
  "media-buying",
  "branding-graphic-design",
  "web-development",
  "mobile-applications",
  "ui-ux",
  "photography",
  "video-production",
  "ai-automation",
];

export default function PortfolioPage() {
  const { locale, dict, tText } = useLocale();
  const { isAdmin } = useAuth();
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<"all" | ProjectCategory>("all");
  const [queryText, setQueryText] = useState("");

  useEffect(() => {
    getPublishedProjects()
      .then(setProjects)
      .catch(() => undefined)
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    return projects.filter((p) => {
      if (selectedCategory !== "all" && p.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        p.title.ar.toLowerCase().includes(q) ||
        p.title.en.toLowerCase().includes(q) ||
        p.summary.ar.toLowerCase().includes(q) ||
        p.summary.en.toLowerCase().includes(q) ||
        p.technologies.some((tech) => tech.toLowerCase().includes(q))
      );
    });
  }, [projects, selectedCategory, queryText]);

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeader
          as="h1"
          eyebrow={dict.home.portfolioEyebrow}
          title={dict.nav.portfolio}
          subtitle={
            locale === "ar"
              ? "معرض الأعمال الموثقة مع تفاصيل المشكلة والحل والدور والتقنيات والنتائج الفعلية. تُدار جميع المشروعات عبر مركز التحكم."
              : "Authenticated case studies with problem, solution, role, technologies, and measurable results—managed directly from the Control Center."
          }
        />
        {isAdmin && (
          <Link href="/admin/portfolio">
            <Button size="sm">{locale === "ar" ? "إدارة الأعمال" : "Manage Projects"}</Button>
          </Link>
        )}
      </div>

      {/* Search & Filters */}
      <GlassCard padding="sm" className="space-y-4">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#6682AA]" />
          <input
            type="search"
            value={queryText}
            onChange={(e) => setQueryText(e.target.value)}
            placeholder={
              locale === "ar"
                ? "ابحث باسم المشروع أو التقنية..."
                : "Search by project title or technology..."
            }
            className="w-full rounded-xl border border-[#DCE2EA] bg-white py-2.5 ps-10 pe-4 text-sm text-[#17243A] outline-none focus:border-[#071F49]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "min-h-9 rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer",
                selectedCategory === cat
                  ? "border-[#071F49] bg-[#071F49] text-white"
                  : "border-[#DCE2EA] bg-white/80 text-[#17243A] hover:border-[#6682AA]"
              )}
            >
              {dict.projectCategories[cat]}
            </button>
          ))}
        </div>
      </GlassCard>

      {loading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-72 animate-pulse rounded-2xl bg-white/70" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<Briefcase className="h-6 w-6" />}
          title={dict.home.portfolioEmptyTitle}
          description={dict.home.portfolioEmptyBody}
          action={
            isAdmin ? (
              <Link href="/admin/portfolio">
                <Button>{locale === "ar" ? "إضافة أول مشروع" : "Add First Project"}</Button>
              </Link>
            ) : (
              <Link href="/contact?type=collaboration">
                <Button variant="secondary">{dict.hero.requestCollaboration}</Button>
              </Link>
            )
          }
        />
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <Link key={project.id} href={`/portfolio/${project.slug}`}>
              <GlassCard interactive padding="none" className="flex h-full flex-col overflow-hidden">
                <div className="relative aspect-video w-full overflow-hidden bg-[#ECEFF4]">
                  {project.coverImage ? (
                    <img
                      src={project.coverImage}
                      alt={tText(project.title)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-[#6682AA]">
                      <Briefcase className="h-10 w-10" />
                    </div>
                  )}
                  {project.videoUrl && (
                    <span className="absolute top-3 end-3 inline-flex items-center gap-1 rounded-full bg-[#071F49]/85 px-2.5 py-1 text-[11px] font-semibold text-white">
                      <Video className="h-3 w-3" />
                      <span>Video</span>
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                  <div className="space-y-2">
                    <Badge variant="blue">
                      {dict.projectCategories[project.category] || project.category}
                    </Badge>
                    <h2 className="text-lg font-bold text-[#071F49]">{tText(project.title)}</h2>
                    <p className="text-sm text-[#17243A]/75 line-clamp-2">
                      {tText(project.summary)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#DCE2EA] pt-3">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <Badge key={tech} variant="silver">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <ExternalLink className="h-4 w-4 shrink-0 text-[#6682AA]" />
                  </div>
                </div>
              </GlassCard>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
