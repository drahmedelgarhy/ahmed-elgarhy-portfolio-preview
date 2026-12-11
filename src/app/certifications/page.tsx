"use client";

import React, { useEffect, useState } from "react";
import { Award, ExternalLink, FileText } from "lucide-react";
import { DEFAULT_CERTIFICATIONS } from "@/data/verified-content";
import { useLocale } from "@/i18n/LocaleContext";
import { getPublishedCertifications } from "@/lib/firebase/firestore-service";
import type { CertificationItem } from "@/types/ecosystem";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";

export default function CertificationsPage() {
  const { locale, dict, tText } = useLocale();
  const [items, setItems] = useState<CertificationItem[]>(DEFAULT_CERTIFICATIONS);

  useEffect(() => {
    getPublishedCertifications().then(setItems).catch(() => undefined);
  }, []);

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeader
        as="h1"
        eyebrow={dict.home.certificationsEyebrow}
        title={dict.nav.certifications}
        subtitle={
          locale === "ar"
            ? "المؤهلات الأكاديمية والاعتمادات المهنية في التدريب والكوتشنج، مع دعم عرض صور الشهادات وملفات PDF عند رفعها من لوحة التحكم."
            : "Academic qualifications and accredited coaching & TOT credentials, supporting certificate imagery and PDF downloads from the Control Center."
        }
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((cert) => (
          <GlassCard key={cert.id} strong className="flex flex-col justify-between gap-5">
            <div className="space-y-3">
              {cert.imageUrl ? (
                <div className="overflow-hidden rounded-xl border border-[#DCE2EA] bg-[#F7F8FA]">
                  <img
                    src={cert.imageUrl}
                    alt={tText(cert.title)}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
              ) : (
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#071F49] text-white">
                  <Award className="h-6 w-6" />
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="blue">
                  {cert.credentialType === "degree"
                    ? locale === "ar"
                      ? "مؤهل جامعي"
                      : "Academic Degree"
                    : cert.credentialType === "certification"
                      ? locale === "ar"
                        ? "اعتماد مهني"
                        : "Certification"
                      : locale === "ar"
                        ? "تدريب مهني"
                        : "Professional Training"}
                </Badge>
                {cert.issueDate && <Badge variant="silver">{cert.issueDate}</Badge>}
              </div>

              <h2 className="text-xl font-bold text-[#071F49]">{tText(cert.title)}</h2>
              <p className="text-sm font-semibold text-[#6682AA]">{tText(cert.issuer)}</p>
              <p className="text-sm leading-relaxed text-[#17243A]/85">
                {tText(cert.description)}
              </p>
            </div>

            {cert.pdfUrl && (
              <a
                href={cert.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pt-2"
              >
                <Button variant="secondary" size="sm" className="w-full">
                  <FileText className="h-4 w-4" />
                  <span>{locale === "ar" ? "عرض ملف الشهادة (PDF)" : "View Certificate PDF"}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </Button>
              </a>
            )}
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
