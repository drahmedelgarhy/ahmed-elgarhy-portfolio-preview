"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, Globe, MonitorSmartphone } from "lucide-react";
import { FLAGSHIP_PROJECTS, type FlagshipProject } from "@/data/flagship-projects";
import { useLocale } from "@/i18n/LocaleContext";
import { trackPortfolioInteraction } from "@/lib/analytics/tracking";
import type { ProjectItem } from "@/types/ecosystem";
import { Button } from "@/components/ui/Button";

function isFlagshipProject(project: ProjectItem): project is FlagshipProject {
  return "domainLabel" in project && Array.isArray((project as FlagshipProject).impactHighlights);
}

function getDisplayDomain(project: ProjectItem): string {
  if (isFlagshipProject(project)) return project.domainLabel;
  if (project.liveUrl) {
    try {
      return new URL(project.liveUrl).hostname.replace(/^www\./, "");
    } catch {
      return project.liveUrl;
    }
  }
  return project.slug;
}

export function FlagshipPortfolioShowcase({
  projects,
  compact = false,
}: {
  projects: ProjectItem[];
  compact?: boolean;
}) {
  const { locale, dict, tText } = useLocale();
  const isAr = locale === "ar";
  const DirectionalArrow = isAr ? ArrowLeft : ArrowRight;

  return (
    <div className={compact ? "grid gap-6 md:grid-cols-2" : "grid gap-7 md:grid-cols-2"}>
      {projects.map((project) => {
        const flagship = isFlagshipProject(project)
          ? project
          : FLAGSHIP_PROJECTS.find((f) => f.slug === project.slug);
        const domain = getDisplayDomain(project);
        const title = tText(project.title);
        const summary = tText(project.summary);
        const sectorLabel = flagship
          ? flagship.sector[locale]
          : dict.projectCategories[project.category] || project.category;

        const whatsappHref = `https://wa.me/mr.elgarhy?text=${encodeURIComponent(
          flagship?.whatsappPrefill ||
            (isAr
              ? `مرحبًا أستاذ أحمد، أرغب في طلب مشروع مشابه لـ ${title}`
              : `Hello Ahmed, I would like to build a project similar to ${title}`)
        )}`;

        return (
          <article
            key={project.id}
            className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#C8D4E6] border-t-[4px] border-t-[#071F49] bg-white shadow-[0_6px_0_-1px_#DCE5F2,0_20px_42px_-20px_rgba(7,31,73,0.22)] transition duration-300 hover:-translate-y-1 hover:border-[#071F49]/60 hover:shadow-[0_8px_0_-1px_#C6D3E6,0_28px_56px_-22px_rgba(7,31,73,0.34)]"
          >
            {/* Browser + Mobile Live Architectural Preview Frame */}
            <div>
              <div className="border-b border-[#C8D4E6] bg-[#071F49] px-4 py-3 text-white">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <MonitorSmartphone className="h-4 w-4 shrink-0 text-[#C8D4E6]" />
                    <span
                      dir="ltr"
                      className="truncate font-mono text-xs font-bold tracking-wide text-white"
                    >
                      {domain}
                    </span>
                  </div>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackPortfolioInteraction({
                          action: "visit_live",
                          projectSlug: project.slug,
                          projectTitle: title,
                          liveUrl: project.liveUrl,
                        })
                      }
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/25 px-2.5 py-1 text-[11px] font-bold text-white transition hover:bg-white hover:text-[#071F49]"
                    >
                      <Globe className="h-3 w-3" />
                      <span>{isAr ? "الموقع الحي" : "Live Site"}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>

              {project.coverImage ? (
                <div className="aspect-[16/9] w-full overflow-hidden border-b border-[#DCE4F0] bg-[#F7F9FC]">
                  <img
                    src={project.coverImage}
                    alt={title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              ) : (
                <div className="border-b border-[#DCE4F0] bg-[#F7F9FC] p-5">
                  <div className="rounded-xl border border-[#C8D4E6] bg-white p-4 shadow-xs">
                    <div className="flex items-center justify-between border-b border-[#DCE4F0] pb-2.5">
                      <span dir="ltr" className="text-xs font-black tracking-tight text-[#071F49]">
                        https://{domain}
                      </span>
                      <span className="text-[11px] font-bold text-[#4A6284]">
                        {dict.projectCategories[project.category] || project.category}
                      </span>
                    </div>

                    {flagship?.impactHighlights ? (
                      <div className="mt-3 grid grid-cols-3 gap-2.5">
                        {flagship.impactHighlights.map((item) => (
                          <div
                            key={item.label.en}
                            className="rounded-lg border border-[#DCE4F0] bg-[#F7F9FC] p-2.5"
                          >
                            <div className="text-[10px] font-semibold text-[#4A6284]">
                              {item.label[locale]}
                            </div>
                            <div className="mt-1 text-xs font-extrabold leading-snug text-[#071F49]">
                              {item.value[locale]}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold text-[#4A6284]">
                        {project.technologies.slice(0, 4).map((tech) => (
                          <span key={tech}>{tech}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Content Body */}
              <div className="space-y-4 p-6">
                <div className="inline-flex items-center gap-2 text-[11px] font-extrabold tracking-wide text-[#4A6284] uppercase">
                  <span aria-hidden="true" className="h-[2px] w-5 bg-[#071F49]" />
                  <span>{sectorLabel}</span>
                </div>

                <h3 className="text-xl font-black leading-snug text-[#071F49]">{title}</h3>

                <p className="text-sm leading-relaxed text-[#17243A]/85">{summary}</p>

                {!compact && project.results && (
                  <ul className="space-y-2 border-t border-[#DCE4F0] pt-4">
                    {(isAr ? project.results.ar : project.results.en)
                      .slice(0, 2)
                      .map((res) => (
                        <li
                          key={res}
                          className="flex items-start gap-2 text-xs font-semibold leading-relaxed text-[#17243A]"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#071F49]" />
                          <span>{res}</span>
                        </li>
                      ))}
                  </ul>
                )}
              </div>
            </div>

            {/* Footer Metadata + Conversion Actions */}
            <div className="space-y-4 border-t border-[#DCE4F0] bg-[#F7F9FC]/70 px-6 py-4">
              <p className="text-[11px] font-bold text-[#4A6284]">
                {project.technologies.slice(0, 5).join("  ·  ")}
              </p>

              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href={`/portfolio/${project.slug}`}
                  onClick={() =>
                    trackPortfolioInteraction({
                      action: "case_study_view",
                      projectSlug: project.slug,
                      projectTitle: title,
                    })
                  }
                >
                  <Button size="sm" variant="primary">
                    <span>{isAr ? "دراسة الحالة" : "Case Study"}</span>
                    <DirectionalArrow className="h-3.5 w-3.5" />
                  </Button>
                </Link>

                <Link
                  href={`/contact?type=service&subject=${encodeURIComponent(
                    isAr ? `طلب مشروع مشابه لـ ${domain}` : `Request project similar to ${domain}`
                  )}`}
                  onClick={() =>
                    trackPortfolioInteraction({
                      action: "request_similar",
                      projectSlug: project.slug,
                      projectTitle: title,
                    })
                  }
                >
                  <Button size="sm" variant="secondary">
                    <span>{isAr ? "اطلب مشروعاً مشابهاً" : "Build Similar"}</span>
                  </Button>
                </Link>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackPortfolioInteraction({
                      action: "request_similar",
                      projectSlug: project.slug,
                      projectTitle: title,
                    })
                  }
                  className="text-xs font-bold text-[#071F49] underline underline-offset-4 hover:text-[#17243A]"
                >
                  {isAr ? "واتساب" : "WhatsApp"}
                </a>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
