"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Briefcase, CheckCircle2, Wrench } from "lucide-react";
import { DEFAULT_EXPERTISE } from "@/data/verified-content";
import { useLocale } from "@/i18n/LocaleContext";
import { getPublishedExpertise, getPublishedProjects } from "@/lib/firebase/firestore-service";
import type { ExpertiseItem, ProjectItem } from "@/types/ecosystem";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ExpertiseDetailClient({ slug }: { slug: string }) {
  const { locale, dict, tText, tList } = useLocale();
  const [item, setItem] = useState<ExpertiseItem>(
    () => DEFAULT_EXPERTISE.find((e) => e.slug === slug) || DEFAULT_EXPERTISE[0]
  );
  const [relatedProjects, setRelatedProjects] = useState<ProjectItem[]>([]);

  useEffect(() => {
    getPublishedExpertise()
      .then((list) => {
        const match = list.find((e) => e.slug === slug);
        if (match) {
          setItem(match);
          getPublishedProjects()
            .then((projects) =>
              setRelatedProjects(
                projects.filter((p) => match.relatedProjectCategories.includes(p.category))
              )
            )
            .catch(() => undefined);
        }
      })
      .catch(() => undefined);
  }, [slug]);

  const DirectionalArrow = locale === "ar" ? ArrowLeft : ArrowRight;

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-12 sm:px-6 lg:px-8">
      <div className="space-y-4">
        <Link
          href="/expertise"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#6682AA] hover:text-[#071F49]"
        >
          <span>{dict.common.back}</span>
          <span>/ {dict.nav.expertise}</span>
        </Link>

        <GlassCard strong className="space-y-5 p-7 sm:p-10">
          <Badge variant="navy">{String(item.order).padStart(2, "0")}</Badge>
          <h1 className="text-3xl font-extrabold text-[#071F49] sm:text-4xl">
            {tText(item.title)}
          </h1>
          <p className="text-lg font-semibold text-[#0A2858]">{tText(item.tagline)}</p>
          <p className="max-w-3xl text-base leading-relaxed text-[#17243A]/85">
            {tText(item.description)}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href={`/contact?type=service&subject=${encodeURIComponent(tText(item.title))}`}>
              <Button>
                <span>{locale === "ar" ? "اطلب هذا التخصص لمشروعك" : "Request This Capability"}</span>
                <DirectionalArrow className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/portal/requests/new">
              <Button variant="secondary">{dict.nav.portal}</Button>
            </Link>
          </div>
        </GlassCard>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <GlassCard className="space-y-4">
          <h2 className="text-xl font-bold text-[#071F49]">
            {locale === "ar" ? "المهارات المتخصصة" : "Core Skills"}
          </h2>
          <ul className="space-y-2.5">
            {tList(item.skills).map((skill, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-[#17243A]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#071F49]" />
                <span>{skill}</span>
              </li>
            ))}
          </ul>
        </GlassCard>

        <GlassCard className="space-y-4">
          <h2 className="text-xl font-bold text-[#071F49]">
            {locale === "ar" ? "الخدمات والحلول المقدمة" : "Services & Deliverables"}
          </h2>
          <ul className="space-y-2.5">
            {tList(item.services).map((srv, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-[#17243A]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6682AA]" />
                <span>{srv}</span>
              </li>
            ))}
          </ul>
        </GlassCard>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <GlassCard className="space-y-4">
          <div className="flex items-center gap-2 text-[#071F49]">
            <Wrench className="h-5 w-5" />
            <h2 className="text-xl font-bold">
              {locale === "ar" ? "الأدوات والتقنيات المستخدمة" : "Tools & Technologies"}
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {item.tools.map((tool) => (
              <Badge key={tool} variant="silver" className="py-1.5">
                {tool}
              </Badge>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="space-y-4">
          <h2 className="text-xl font-bold text-[#071F49]">
            {locale === "ar" ? "الخبرة العملية" : "Practical Experience"}
          </h2>
          <p className="text-sm leading-relaxed text-[#17243A]/85 sm:text-base">
            {tText(item.practicalExperience)}
          </p>
        </GlassCard>
      </div>

      <section className="space-y-6">
        <SectionHeader
          title={locale === "ar" ? "نماذج الأعمال المرتبطة" : "Related Portfolio Work"}
        />
        {relatedProjects.length === 0 ? (
          <EmptyState
            icon={<Briefcase className="h-6 w-6" />}
            title={dict.home.portfolioEmptyTitle}
            description={dict.home.portfolioEmptyBody}
          />
        ) : (
          <div className="grid gap-5 md:grid-cols-3">
            {relatedProjects.map((project) => (
              <Link key={project.id} href={`/portfolio/${project.slug}`}>
                <GlassCard interactive className="h-full space-y-2.5">
                  <Badge variant="blue">
                    {dict.projectCategories[project.category] || project.category}
                  </Badge>
                  <h3 className="text-lg font-bold text-[#071F49]">{tText(project.title)}</h3>
                  <p className="text-sm text-[#17243A]/75">{tText(project.summary)}</p>
                </GlassCard>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
