"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Code2, ExternalLink, Globe, MessageCircle } from "lucide-react";
import { getFlagshipBySlug } from "@/data/flagship-projects";
import { useLocale } from "@/i18n/LocaleContext";
import { trackPortfolioInteraction, trackWhatsAppClick } from "@/lib/analytics/tracking";
import { getPublishedProjects } from "@/lib/firebase/firestore-service";
import type { ProjectItem } from "@/types/ecosystem";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { GlassCard } from "@/components/ui/GlassCard";

export function ProjectDetailClient({ slug }: { slug: string }) {
  const { locale, dict, tText, tList } = useLocale();
  const initialFlagship = getFlagshipBySlug(slug) || null;
  const [project, setProject] = useState<ProjectItem | null>(initialFlagship);
  const [loading, setLoading] = useState(!initialFlagship);

  useEffect(() => {
    getPublishedProjects()
      .then((list) => setProject(list.find((p) => p.slug === slug) || initialFlagship))
      .catch(() => undefined)
      .finally(() => setLoading(false));
  }, [slug, initialFlagship]);

  useEffect(() => {
    if (!project) return;
    trackPortfolioInteraction({
      action: "case_study_view",
      projectSlug: project.slug,
      projectTitle: project.title.ar,
      liveUrl: project.liveUrl,
    });
  }, [project]);

  const DirectionalArrow = locale === "ar" ? ArrowLeft : ArrowRight;

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-16">
        <div className="h-72 animate-pulse rounded-3xl bg-white/80" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <EmptyState
          title={locale === "ar" ? "المشروع غير متاح حاليًا" : "Project Not Found"}
          description={dict.home.portfolioEmptyBody}
          action={
            <Link href="/portfolio">
              <Button>{dict.nav.portfolio}</Button>
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/portfolio"
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#6682AA] hover:text-[#071F49]"
      >
        <span>{dict.common.back}</span>
        <span>/ {dict.nav.portfolio}</span>
      </Link>

      <GlassCard strong className="space-y-6 p-6 sm:p-10">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-extrabold tracking-wide text-[#4A6284] uppercase">
            <span aria-hidden="true" className="h-[2px] w-6 bg-[#071F49]" />
            <span>{dict.projectCategories[project.category] || project.category}</span>
          </div>
          <h1 className="text-3xl font-extrabold text-[#071F49] sm:text-4xl">
            {tText(project.title)}
          </h1>
          <p className="text-base leading-relaxed text-[#17243A]/85">
            {tText(project.summary)}
          </p>
        </div>

        {project.coverImage ? (
          <div className="overflow-hidden rounded-2xl border border-[#DCE2EA]">
            <img
              src={project.coverImage}
              alt={tText(project.title)}
              className="w-full max-h-[520px] object-cover"
            />
          </div>
        ) : initialFlagship ? (
          <div className="overflow-hidden rounded-2xl border border-[#C8D4E6] bg-[#F7F9FC]">
            <div className="flex items-center justify-between bg-[#071F49] px-5 py-3 text-white">
              <span dir="ltr" className="font-mono text-xs font-bold">
                https://{initialFlagship.domainLabel}
              </span>
              <span className="text-xs font-semibold text-[#C8D4E6]">
                {initialFlagship.sector[locale]}
              </span>
            </div>
            <div className="grid gap-4 p-5 sm:grid-cols-3">
              {initialFlagship.impactHighlights.map((item) => (
                <div key={item.label.en} className="rounded-xl border border-[#C8D4E6] bg-white p-4">
                  <div className="text-xs font-semibold text-[#4A6284]">{item.label[locale]}</div>
                  <div className="mt-1.5 text-sm font-extrabold text-[#071F49]">
                    {item.value[locale]}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        <div className="flex flex-wrap gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackPortfolioInteraction({
                  action: "visit_live",
                  projectSlug: project.slug,
                  projectTitle: tText(project.title),
                  liveUrl: project.liveUrl,
                })
              }
            >
              <Button>
                <Globe className="h-4 w-4" />
                <span>{locale === "ar" ? "زيارة الموقع الحي" : "Visit Live Platform"}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Button>
            </a>
          )}
          <Link
            href={`/contact?type=service&subject=${encodeURIComponent(
              locale === "ar"
                ? `طلب مشروع مشابه لـ ${tText(project.title)}`
                : `Request project similar to ${tText(project.title)}`
            )}`}
            onClick={() =>
              trackPortfolioInteraction({
                action: "request_similar",
                projectSlug: project.slug,
                projectTitle: tText(project.title),
              })
            }
          >
            <Button variant="secondary">
              <span>{locale === "ar" ? "اطلب مشروعاً مشابهاً" : "Build a Similar Project"}</span>
              <DirectionalArrow className="h-4 w-4" />
            </Button>
          </Link>
          <a
            href={`https://wa.me/mr.elgarhy?text=${encodeURIComponent(
              initialFlagship?.whatsappPrefill ||
                (locale === "ar"
                  ? `مرحبًا أستاذ أحمد، أرغب في تنفيذ مشروع مشابه لـ ${tText(project.title)}`
                  : `Hello Ahmed, I would like to request a project similar to ${tText(project.title)}`)
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackWhatsAppClick({
                source: "portfolio_detail",
                serviceSlug: project.slug,
              })
            }
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#071F49]/25 bg-white px-4 py-2 text-sm font-bold text-[#071F49] transition hover:border-[#071F49] hover:bg-[#071F49] hover:text-white"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{locale === "ar" ? "واتساب مباشر" : "Direct WhatsApp"}</span>
          </a>
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="outline">
                <Code2 className="h-4 w-4" />
                <span>{locale === "ar" ? "المستودع التقني" : "Repository"}</span>
              </Button>
            </a>
          )}
        </div>
      </GlassCard>

      <div className="grid gap-6 md:grid-cols-2">
        <GlassCard className="space-y-3">
          <h2 className="text-xl font-bold text-[#071F49]">
            {locale === "ar" ? "التحدي والمشكلة" : "The Challenge"}
          </h2>
          <p className="text-sm leading-relaxed text-[#17243A]/85">{tText(project.challenge)}</p>
        </GlassCard>

        <GlassCard className="space-y-3">
          <h2 className="text-xl font-bold text-[#071F49]">
            {locale === "ar" ? "الحل والتنفيذ" : "The Solution"}
          </h2>
          <p className="text-sm leading-relaxed text-[#17243A]/85">{tText(project.solution)}</p>
        </GlassCard>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <GlassCard className="space-y-3">
          <h2 className="text-xl font-bold text-[#071F49]">
            {locale === "ar" ? "دوري في المشروع" : "My Role"}
          </h2>
          <p className="text-sm leading-relaxed text-[#17243A]/85">{tText(project.role)}</p>
          <div className="mt-3 border-t border-[#DCE4F0] pt-3 text-xs font-bold text-[#4A6284]">
            {project.technologies.join("  ·  ")}
          </div>
        </GlassCard>

        <GlassCard className="space-y-3">
          <h2 className="text-xl font-bold text-[#071F49]">
            {locale === "ar" ? "النتائج الفعلية" : "Actual Results"}
          </h2>
          <ul className="space-y-2">
            {tList(project.results).map((res, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm text-[#17243A]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#071F49]" />
                <span>{res}</span>
              </li>
            ))}
          </ul>
        </GlassCard>
      </div>

      {project.videoUrl && (
        <GlassCard className="space-y-3">
          <h2 className="text-xl font-bold text-[#071F49]">
            {locale === "ar" ? "فيديو المشروع" : "Project Video"}
          </h2>
          <video controls className="w-full rounded-2xl" src={project.videoUrl} />
        </GlassCard>
      )}

      {project.galleryImages.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2">
          {project.galleryImages.map((img, i) => (
            <GlassCard key={i} padding="sm" className="overflow-hidden">
              <img src={img} alt={`${tText(project.title)} ${i + 1}`} className="w-full rounded-xl object-cover" />
            </GlassCard>
          ))}
        </div>
      )}

      <div className="flex justify-end">
        <Link href="/contact?type=collaboration">
          <Button>
            <span>{dict.hero.requestCollaboration}</span>
            <DirectionalArrow className="h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div>
  );
}
