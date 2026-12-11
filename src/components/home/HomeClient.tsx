"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Code2,
  GraduationCap,
  Layers,
  MessageSquareQuote,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import {
  DEFAULT_CERTIFICATIONS,
  DEFAULT_EXPERIENCES,
  DEFAULT_EXPERTISE,
  DEFAULT_OWNER_PROFILE,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_SKILLS,
  DEFAULT_TRAINING_PROGRAMS,
} from "@/data/verified-content";
import { useLocale } from "@/i18n/LocaleContext";
import { withBasePath } from "@/lib/base-path";
import {
  getPublicProfile,
  getPublicSettings,
  getPublishedArticles,
  getPublishedCertifications,
  getPublishedExperiences,
  getPublishedExpertise,
  getPublishedProjects,
  getPublishedSkills,
  getPublishedTestimonials,
  getPublishedTraining,
} from "@/lib/firebase/firestore-service";
import type {
  ArticleItem,
  CertificationItem,
  ExperienceItem,
  ExpertiseItem,
  OwnerProfile,
  ProjectItem,
  SiteSettings,
  SkillItem,
  TestimonialItem,
  TrainingProgram,
} from "@/types/ecosystem";
import { ExecutiveHero } from "./ExecutiveHero";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { EmptyState } from "../ui/EmptyState";
import { GlassCard } from "../ui/GlassCard";
import { SectionHeader } from "../ui/SectionHeader";
import { useCvEngine } from "../cv/CvEngineProvider";
import { SocialChannels } from "../social/SocialChannels";

export function HomeClient() {
  const { locale, dict, tText, tList } = useLocale();
  const { downloadCvNow, openCvPreview, isGeneratingCv } = useCvEngine();

  const [profile, setProfile] = useState<OwnerProfile>(DEFAULT_OWNER_PROFILE);
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [experiences, setExperiences] = useState<ExperienceItem[]>(DEFAULT_EXPERIENCES);
  const [expertise, setExpertise] = useState<ExpertiseItem[]>(DEFAULT_EXPERTISE);
  const [skills, setSkills] = useState<SkillItem[]>(DEFAULT_SKILLS);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [certifications, setCertifications] = useState<CertificationItem[]>(DEFAULT_CERTIFICATIONS);
  const [training, setTraining] = useState<TrainingProgram[]>(DEFAULT_TRAINING_PROGRAMS);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [articles, setArticles] = useState<ArticleItem[]>([]);

  useEffect(() => {
    Promise.all([
      getPublicProfile().then(setProfile),
      getPublicSettings().then(setSettings),
      getPublishedExperiences().then(setExperiences),
      getPublishedExpertise().then(setExpertise),
      getPublishedSkills().then(setSkills),
      getPublishedProjects().then(setProjects),
      getPublishedCertifications().then(setCertifications),
      getPublishedTraining().then(setTraining),
      getPublishedTestimonials().then(setTestimonials),
      getPublishedArticles().then(setArticles),
    ]).catch(() => undefined);
  }, []);

  const DirectionalArrow = locale === "ar" ? ArrowLeft : ArrowRight;

  const handleCvDownload = () => {
    void downloadCvNow(locale);
  };

  const handleCvPreview = () => {
    void openCvPreview(locale);
  };

  const skillGroups = [
    { key: "marketing", label: dict.skillCategories.marketing },
    { key: "leadership", label: dict.skillCategories.leadership },
    { key: "programming", label: dict.skillCategories.programming },
    { key: "design", label: dict.skillCategories.design },
    { key: "creative", label: dict.skillCategories.creative },
    { key: "infrastructure", label: dict.skillCategories.infrastructure },
    { key: "ai-automation", label: dict.skillCategories["ai-automation"] },
  ] as const;

  return (
    <div className="pb-16">
      {/* 1. EXECUTIVE HERO SECTION */}
      <ExecutiveHero
        profile={profile}
        settings={settings}
        expertise={expertise}
        onDownloadCv={handleCvDownload}
        onPreviewCv={handleCvPreview}
        isGeneratingCv={isGeneratingCv}
      />

      {/* 2. ABOUT ME PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <GlassCard strong padding="sm" className="overflow-hidden rounded-3xl">
              <div className="aspect-[1024/682] overflow-hidden rounded-2xl bg-[#071F49]/5">
                <img
                  src={withBasePath(profile.executivePortraitUrl || "/images/ahmed-portrait-executive.jpg")}
                  alt="Ahmed Elgarhy Executive Office"
                  className="h-full w-full object-cover"
                />
              </div>
            </GlassCard>
          </div>

          <div className="space-y-5 lg:col-span-7">
            <SectionHeader
              eyebrow={dict.home.aboutEyebrow}
              title={dict.home.aboutTitle}
              subtitle={tText(profile.aboutStory)}
            />

            <div className="grid gap-3 sm:grid-cols-2">
              {tList(profile.administrativeHighlights).slice(0, 4).map((item, idx) => (
                <GlassCard key={idx} padding="sm" className="flex items-start gap-3">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#071F49]" />
                  <p className="text-sm font-medium leading-relaxed text-[#17243A]">{item}</p>
                </GlassCard>
              ))}
            </div>

            <div>
              <Link href="/about">
                <Button variant="secondary">
                  <span>{dict.home.aboutLink}</span>
                  <DirectionalArrow className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3 & 4. PROFESSIONAL EXPERTISE & CORE 14 SPECIALIZATIONS */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={dict.home.expertiseEyebrow}
          title={dict.home.expertiseTitle}
          subtitle={
            locale === "ar"
              ? "منظومة متكاملة تضم 14 تخصصًا تغطي دورة حياة المشروع من الرؤية والتسويق حتى البرمجة والتصميم وتأهيل الفرق."
              : "Fourteen interconnected disciplines covering the full business lifecycle from marketing leadership to software engineering and coaching."
          }
          action={
            <Link href="/expertise">
              <Button variant="outline" size="sm">
                <span>{dict.home.expertiseLink}</span>
                <DirectionalArrow className="h-4 w-4" />
              </Button>
            </Link>
          }
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {expertise.map((item) => (
            <Link key={item.id} href={`/expertise/${item.slug}`} className="group">
              <GlassCard interactive className="flex h-full flex-col justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#071F49]/6 text-xs font-bold text-[#071F49]">
                      {String(item.order).padStart(2, "0")}
                    </span>
                    <DirectionalArrow className="h-4 w-4 text-[#6682AA] transition group-hover:text-[#071F49]" />
                  </div>
                  <h3 className="text-base font-bold text-[#071F49]">{tText(item.title)}</h3>
                  <p className="text-xs leading-relaxed text-[#17243A]/75 line-clamp-3">
                    {tText(item.tagline)}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 border-t border-[#DCE2EA]/70 pt-3">
                  {item.tools.slice(0, 3).map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md bg-[#F7F8FA] px-2 py-0.5 text-[11px] font-medium text-[#6682AA]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </Link>
          ))}
        </div>
      </section>

      {/* 5. EXPERIENCE HIGHLIGHTS */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={dict.home.experienceEyebrow}
          title={dict.home.experienceTitle}
          action={
            <Link href="/experience">
              <Button variant="outline" size="sm">
                <span>{dict.home.experienceLink}</span>
                <DirectionalArrow className="h-4 w-4" />
              </Button>
            </Link>
          }
        />

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {experiences.slice(0, 6).map((exp) => (
            <GlassCard key={exp.id} interactive className="flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <Badge variant="blue">
                  {dict.experienceCategories[exp.category] || exp.category}
                </Badge>
                <h3 className="text-lg font-bold text-[#071F49]">{tText(exp.title)}</h3>
                <p className="text-xs font-semibold text-[#6682AA]">{tText(exp.organization)}</p>
                <p className="text-sm leading-relaxed text-[#17243A]/80">{tText(exp.summary)}</p>
              </div>
              <ul className="space-y-1.5 border-t border-[#DCE2EA]/80 pt-3 text-xs text-[#17243A]/75">
                {tList(exp.responsibilities).slice(0, 2).map((line, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6682AA]" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* 6. FEATURED PROJECTS (Only real published projects; authentic empty state otherwise) */}
      {settings.homeSections.showFeaturedProjects && (
        <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={dict.home.portfolioEyebrow}
            title={dict.home.portfolioTitle}
            action={
              <Link href="/portfolio">
                <Button variant="outline" size="sm">
                  <span>{dict.home.portfolioLink}</span>
                  <DirectionalArrow className="h-4 w-4" />
                </Button>
              </Link>
            }
          />

          <div className="mt-8">
            {projects.length === 0 ? (
              <EmptyState
                icon={<Briefcase className="h-6 w-6" />}
                title={dict.home.portfolioEmptyTitle}
                description={dict.home.portfolioEmptyBody}
                action={
                  <Link href="/portfolio">
                    <Button variant="secondary" size="sm">
                      {dict.home.portfolioLink}
                    </Button>
                  </Link>
                }
              />
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {projects.slice(0, 6).map((project) => (
                  <Link key={project.id} href={`/portfolio/${project.slug}`}>
                    <GlassCard interactive padding="none" className="overflow-hidden h-full flex flex-col">
                      {project.coverImage && (
                        <div className="aspect-video w-full overflow-hidden bg-[#ECEFF4]">
                          <img
                            src={project.coverImage}
                            alt={tText(project.title)}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      )}
                      <div className="flex-1 p-5 space-y-2.5">
                        <Badge variant="blue">
                          {dict.projectCategories[project.category] || project.category}
                        </Badge>
                        <h3 className="text-lg font-bold text-[#071F49]">
                          {tText(project.title)}
                        </h3>
                        <p className="text-sm text-[#17243A]/75 line-clamp-2">
                          {tText(project.summary)}
                        </p>
                      </div>
                    </GlassCard>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 7. TECHNICAL SKILLS */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={dict.home.skillsEyebrow}
          title={dict.home.skillsTitle}
          action={
            <Link href="/skills">
              <Button variant="outline" size="sm">
                <span>{dict.home.skillsLink}</span>
                <DirectionalArrow className="h-4 w-4" />
              </Button>
            </Link>
          }
        />

        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => {
            const items = skills.filter((s) => s.category === group.key);
            if (items.length === 0) return null;
            return (
              <GlassCard key={group.key} className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-[#071F49]">{group.label}</h3>
                  <Code2 className="h-4 w-4 text-[#6682AA]" />
                </div>
                <div className="space-y-3">
                  {items.map((skill) => (
                    <div key={skill.id} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-semibold text-[#17243A]">
                        <span>{tText(skill.name)}</span>
                        <span className="text-[#6682AA]">{skill.level}%</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#DCE2EA]/70">
                        <div
                          className="h-full rounded-full bg-[#071F49]"
                          style={{ width: `${Math.min(100, Math.max(10, skill.level))}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            );
          })}
        </div>
      </section>

      {/* 8. CERTIFICATIONS */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={dict.home.certificationsEyebrow}
          title={dict.home.certificationsTitle}
          action={
            <Link href="/certifications">
              <Button variant="outline" size="sm">
                <span>{dict.home.certificationsLink}</span>
                <DirectionalArrow className="h-4 w-4" />
              </Button>
            </Link>
          }
        />

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {certifications.map((cert) => (
            <GlassCard key={cert.id} interactive className="space-y-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#071F49]/7 text-[#071F49]">
                <Award className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-bold text-[#071F49]">{tText(cert.title)}</h3>
              <p className="text-xs font-semibold text-[#6682AA]">{tText(cert.issuer)}</p>
              <p className="text-sm leading-relaxed text-[#17243A]/80">{tText(cert.description)}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* 9. TRAINING & COURSES */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={dict.home.trainingEyebrow}
          title={dict.home.trainingTitle}
          action={
            <Link href="/training">
              <Button variant="outline" size="sm">
                <span>{dict.home.trainingLink}</span>
                <DirectionalArrow className="h-4 w-4" />
              </Button>
            </Link>
          }
        />

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {training.map((prog) => (
            <GlassCard key={prog.id} interactive className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <Badge variant="blue">{tText(prog.category)}</Badge>
                  <h3 className="text-lg font-bold text-[#071F49]">{tText(prog.title)}</h3>
                  <p className="text-xs font-semibold text-[#6682AA]">{tText(prog.institution)}</p>
                </div>
                <GraduationCap className="h-6 w-6 shrink-0 text-[#071F49]" />
              </div>
              <p className="text-sm leading-relaxed text-[#17243A]/80">{tText(prog.description)}</p>
              <div className="flex flex-wrap gap-2">
                {tList(prog.topics).map((topic, i) => (
                  <Badge key={i} variant="silver">
                    {topic}
                  </Badge>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* 10. HOW I WORK */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={dict.home.howIWorkEyebrow} title={dict.home.howIWorkTitle} />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {profile.howIWork.map((phase) => (
            <GlassCard key={phase.step} strong className="space-y-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#071F49] text-sm font-extrabold text-white">
                {phase.step}
              </span>
              <h3 className="text-base font-bold text-[#071F49]">{tText(phase.title)}</h3>
              <p className="text-sm leading-relaxed text-[#17243A]/80">
                {tText(phase.description)}
              </p>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* 11. TESTIMONIALS (Authentic published only) */}
      {settings.homeSections.showTestimonials && (
        <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
          <SectionHeader eyebrow={dict.home.testimonialsEyebrow} title={dict.home.testimonialsTitle} />
          <div className="mt-8">
            {testimonials.length === 0 ? (
              <EmptyState
                icon={<MessageSquareQuote className="h-6 w-6" />}
                title={dict.home.testimonialsTitle}
                description={dict.home.testimonialsEmptyBody}
              />
            ) : (
              <div className="grid gap-5 md:grid-cols-3">
                {testimonials.map((item) => (
                  <GlassCard key={item.id} className="space-y-3">
                    <p className="text-sm leading-relaxed text-[#17243A]">
                      &ldquo;{tText(item.quote)}&rdquo;
                    </p>
                    <div className="border-t border-[#DCE2EA] pt-3">
                      <p className="text-sm font-bold text-[#071F49]">{tText(item.authorName)}</p>
                      <p className="text-xs text-[#6682AA]">{tText(item.authorRole)}</p>
                    </div>
                  </GlassCard>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 12. LATEST ARTICLES (Authentic published only) */}
      {settings.homeSections.showArticles && (
        <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={dict.home.articlesEyebrow}
            title={dict.home.articlesTitle}
            action={
              <Link href="/articles">
                <Button variant="outline" size="sm">
                  <span>{dict.home.articlesLink}</span>
                  <DirectionalArrow className="h-4 w-4" />
                </Button>
              </Link>
            }
          />
          <div className="mt-8">
            {articles.length === 0 ? (
              <EmptyState
                icon={<BookOpen className="h-6 w-6" />}
                title={dict.home.articlesTitle}
                description={dict.home.articlesEmptyBody}
              />
            ) : (
              <div className="grid gap-5 md:grid-cols-3">
                {articles.slice(0, 3).map((article) => (
                  <Link key={article.id} href={`/articles/${article.slug}`}>
                    <GlassCard interactive className="h-full space-y-3">
                      <Badge variant="blue">
                        {dict.articleCategories[article.category] || article.category}
                      </Badge>
                      <h3 className="text-lg font-bold text-[#071F49]">{tText(article.title)}</h3>
                      <p className="text-sm text-[#17243A]/75 line-clamp-3">
                        {tText(article.excerpt)}
                      </p>
                    </GlassCard>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 13. EXECUTIVE CONTACT CTA */}
      <section className="mx-auto max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#071F49] p-8 text-white shadow-xl sm:p-12">
          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{dict.home.ctaEyebrow}</span>
              </div>
              <h2 className="text-2xl font-extrabold sm:text-4xl">{dict.home.ctaTitle}</h2>
              <p className="max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
                {dict.home.ctaSubtitle}
              </p>
              <SocialChannels settings={settings} locale={locale} variant="dark" />
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <Link href="/contact">
                <Button size="lg" variant="secondary">
                  <TrendingUp className="h-4 w-4 text-[#071F49]" />
                  <span>{dict.home.ctaButton}</span>
                </Button>
              </Link>
              <Link href="/portal">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10"
                >
                  <Layers className="h-4 w-4" />
                  <span>{dict.nav.portal}</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
