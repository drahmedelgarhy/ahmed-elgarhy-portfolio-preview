"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Award, CheckCircle2, Compass, Download, Eye, Shield, Users } from "lucide-react";
import { DEFAULT_CERTIFICATIONS, DEFAULT_OWNER_PROFILE } from "@/data/verified-content";
import { useLocale } from "@/i18n/LocaleContext";
import { withBasePath } from "@/lib/base-path";
import { getPublicProfile, getPublishedCertifications } from "@/lib/firebase/firestore-service";
import type { CertificationItem, OwnerProfile } from "@/types/ecosystem";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useCvEngine } from "@/components/cv/CvEngineProvider";

export default function AboutPage() {
  const { locale, tText, tList } = useLocale();
  const { downloadCvNow, openCvPreview, isGeneratingCv } = useCvEngine();
  const [profile, setProfile] = useState<OwnerProfile>(DEFAULT_OWNER_PROFILE);
  const [certs, setCerts] = useState<CertificationItem[]>(DEFAULT_CERTIFICATIONS);

  useEffect(() => {
    getPublicProfile().then(setProfile).catch(() => undefined);
    getPublishedCertifications().then(setCerts).catch(() => undefined);
  }, []);

  return (
    <div className="mx-auto max-w-7xl space-y-16 px-4 py-12 sm:px-6 lg:px-8">
      {/* Header & Portraits */}
      <section className="grid items-center gap-10 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <Badge variant="navy">
            {locale === "ar" ? `${profile.yearsOfExperience} عامًا من الخبرة` : `${profile.yearsOfExperience} Years Experience`}
          </Badge>
          <h1 className="text-3xl font-extrabold text-[#071F49] sm:text-5xl">
            {locale === "ar" ? profile.nameAr : profile.nameEn}
          </h1>
          <p className="text-lg font-bold text-[#0A2858]">{tText(profile.headline)}</p>
          <p className="text-base leading-relaxed text-[#17243A]/85">{tText(profile.aboutStory)}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/experience">
              <Button>{locale === "ar" ? "استعرض سجل الخبرات" : "View Experience Timeline"}</Button>
            </Link>
            <Button
              variant="secondary"
              loading={isGeneratingCv}
              onClick={() => void downloadCvNow(locale)}
            >
              <Download className="h-4 w-4" />
              <span>{locale === "ar" ? "تحميل السيرة الذاتية PDF" : "Download Dynamic CV PDF"}</span>
            </Button>
            <Button
              variant="outline"
              onClick={() => void openCvPreview(locale)}
            >
              <Eye className="h-4 w-4" />
              <span>{locale === "ar" ? "معاينة واختيار اللغة" : "Preview CV"}</span>
            </Button>
            <Link href="/contact">
              <Button variant="secondary">
                {locale === "ar" ? "تواصل مباشرة" : "Direct Contact"}
              </Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:col-span-5">
          <GlassCard strong padding="sm" className="overflow-hidden rounded-3xl">
            <img
              src={withBasePath(profile.standingPortraitUrl || "/images/ahmed-portrait-standing.jpg")}
              alt="Ahmed Elgarhy Standing Portrait"
              className="aspect-[3/4] w-full rounded-2xl object-cover object-top"
            />
          </GlassCard>
          <GlassCard strong padding="sm" className="mt-6 overflow-hidden rounded-3xl">
            <img
              src={withBasePath(profile.executivePortraitUrl || "/images/ahmed-portrait-executive.jpg")}
              alt="Ahmed Elgarhy Executive Portrait"
              className="aspect-[3/4] w-full rounded-2xl object-cover object-center"
            />
          </GlassCard>
        </div>
      </section>

      {/* Work Philosophy & Leadership */}
      <section className="grid gap-6 md:grid-cols-2">
        <GlassCard strong className="space-y-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#071F49] text-white">
            <Compass className="h-5 w-5" />
          </div>
          <h2 className="text-2xl font-bold text-[#071F49]">
            {locale === "ar" ? "فلسفة العمل" : "Work Philosophy"}
          </h2>
          <p className="leading-relaxed text-[#17243A]/85">{tText(profile.workPhilosophy)}</p>
        </GlassCard>

        <GlassCard strong className="space-y-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0A2858] text-white">
            <Users className="h-5 w-5" />
          </div>
          <h2 className="text-2xl font-bold text-[#071F49]">
            {locale === "ar" ? "القيادة الإدارية وإدارة الفرق" : "Management & Team Leadership"}
          </h2>
          <p className="leading-relaxed text-[#17243A]/85">{tText(profile.leadershipNote)}</p>
        </GlassCard>
      </section>

      {/* Core Strengths & Administrative Highlights */}
      <section className="grid gap-8 lg:grid-cols-2">
        <GlassCard className="space-y-5">
          <SectionHeader
            eyebrow={locale === "ar" ? "التميز المهني" : "Core Strengths"}
            title={locale === "ar" ? "نقاط القوة الأساسية" : "Strategic Advantages"}
          />
          <ul className="space-y-3">
            {tList(profile.strengths).map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-[#17243A]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#071F49]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </GlassCard>

        <GlassCard className="space-y-5">
          <SectionHeader
            eyebrow={locale === "ar" ? "الخبرة التنفيذية" : "Management Record"}
            title={locale === "ar" ? "الخبرات الإدارية والقطاعية" : "Administrative & Sector Expertise"}
          />
          <ul className="space-y-3">
            {tList(profile.administrativeHighlights).map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-[#17243A]">
                <Shield className="mt-0.5 h-4 w-4 shrink-0 text-[#6682AA]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </GlassCard>
      </section>

      {/* Languages & Credentials */}
      <section className="space-y-6">
        <SectionHeader
          eyebrow={locale === "ar" ? "التأهيل واللغات" : "Accreditations & Languages"}
          title={locale === "ar" ? "المؤهلات والاعتمادات واللغات" : "Qualifications, Certifications & Languages"}
        />

        <div className="grid gap-5 md:grid-cols-3">
          {certs.map((cert) => (
            <GlassCard key={cert.id} className="space-y-2.5">
              <Award className="h-5 w-5 text-[#071F49]" />
              <h3 className="text-base font-bold text-[#071F49]">{tText(cert.title)}</h3>
              <p className="text-xs font-semibold text-[#6682AA]">{tText(cert.issuer)}</p>
              <p className="text-sm text-[#17243A]/80">{tText(cert.description)}</p>
            </GlassCard>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {profile.languages.map((lang) => (
            <GlassCard key={lang.id} padding="sm" className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#071F49]">{tText(lang.name)}</span>
                <Badge variant="silver">{tText(lang.level)}</Badge>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-[#DCE2EA]">
                <div
                  className="h-full rounded-full bg-[#071F49]"
                  style={{ width: `${lang.proficiency}%` }}
                />
              </div>
            </GlassCard>
          ))}
        </div>
      </section>
    </div>
  );
}
