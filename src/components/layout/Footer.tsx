"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Mail, Shield } from "lucide-react";
import { DEFAULT_SITE_SETTINGS } from "@/data/verified-content";
import { useLocale } from "@/i18n/LocaleContext";
import { getPublicSettings } from "@/lib/firebase/firestore-service";
import type { SiteSettings } from "@/types/ecosystem";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const pathname = usePathname();
  const { locale, dict, tText } = useLocale();
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);

  useEffect(() => {
    getPublicSettings().then(setSettings).catch(() => undefined);
  }, []);

  if (pathname?.startsWith("/admin") || pathname?.startsWith("/portal")) {
    return null;
  }

  const socialEntries = Object.entries(settings.socialLinks || {}).filter(
    ([, url]) => Boolean(url && url.trim())
  );

  return (
    <footer className="mt-20 border-t border-[#DCE2EA] bg-white/90 pb-20 md:pb-8">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <BrandLogo size="md" src={settings.logoUrl || "/brand/ae-infinity.png"} />
              <div>
                <p className="text-base font-bold text-[#071F49]">
                  {locale === "ar" ? "أحمد الجارحي" : "Ahmed Elgarhy"}
                </p>
                <p className="text-xs text-[#6682AA]">{dict.brand.roleBadge}</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#17243A]/75">
              {locale === "ar"
                ? "أجمع بين التفكير الاستراتيجي والإبداع والتنفيذ التقني لتحويل الأفكار إلى نتائج ومشروعات حقيقية."
                : "Combining strategic thinking, creative direction, and technical execution to transform ideas into measurable ventures."}
            </p>
            {settings.location && (
              <p className="text-xs font-medium text-[#6682AA]">{tText(settings.location)}</p>
            )}
          </div>

          <div>
            <h3 className="mb-3 text-sm font-bold text-[#071F49]">
              {locale === "ar" ? "خريطة المنصة" : "Ecosystem"}
            </h3>
            <ul className="space-y-2 text-sm text-[#17243A]/80">
              <li><Link href="/about" className="hover:text-[#071F49]">{dict.nav.about}</Link></li>
              <li><Link href="/experience" className="hover:text-[#071F49]">{dict.nav.experience}</Link></li>
              <li><Link href="/expertise" className="hover:text-[#071F49]">{dict.nav.expertise}</Link></li>
              <li><Link href="/portfolio" className="hover:text-[#071F49]">{dict.nav.portfolio}</Link></li>
              <li><Link href="/skills" className="hover:text-[#071F49]">{dict.nav.skills}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-bold text-[#071F49]">
              {locale === "ar" ? "المعرفة والاعتمادات" : "Credentials & Portal"}
            </h3>
            <ul className="space-y-2 text-sm text-[#17243A]/80">
              <li><Link href="/certifications" className="hover:text-[#071F49]">{dict.nav.certifications}</Link></li>
              <li><Link href="/training" className="hover:text-[#071F49]">{dict.nav.training}</Link></li>
              <li><Link href="/articles" className="hover:text-[#071F49]">{dict.nav.articles}</Link></li>
              <li><Link href="/portal" className="hover:text-[#071F49]">{dict.nav.portal}</Link></li>
              <li><Link href="/contact" className="hover:text-[#071F49]">{dict.nav.contact}</Link></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold text-[#071F49]">
              {locale === "ar" ? "التواصل والخصوصية" : "Connect & Legal"}
            </h3>
            <div className="space-y-2 text-sm">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[#DCE2EA] bg-[#F7F8FA] px-3.5 py-2 font-semibold text-[#071F49] hover:bg-white"
              >
                <Mail className="h-4 w-4 text-[#6682AA]" />
                <span>{dict.hero.contactMe}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              {settings.contactEmail && (
                <p className="text-xs text-[#17243A]/75">{settings.contactEmail}</p>
              )}
              {settings.contactPhone && (
                <p className="text-xs text-[#17243A]/75">{settings.contactPhone}</p>
              )}
            </div>

            {socialEntries.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {socialEntries.map(([network, url]) => (
                  <a
                    key={network}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg border border-[#DCE2EA] bg-[#F7F8FA] px-2.5 py-1 text-xs font-medium capitalize text-[#071F49] hover:bg-white"
                  >
                    {network}
                  </a>
                ))}
              </div>
            )}

            <div className="flex flex-wrap gap-4 pt-2 text-xs text-[#6682AA]">
              <Link href="/privacy" className="hover:text-[#071F49]">{dict.common.privacy}</Link>
              <Link href="/terms" className="hover:text-[#071F49]">{dict.common.terms}</Link>
              <Link href="/admin" className="inline-flex items-center gap-1 hover:text-[#071F49]">
                <Shield className="h-3 w-3" />
                <span>{dict.nav.admin}</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#DCE2EA] pt-6 text-xs text-[#6682AA] sm:flex-row">
          <p>
            © {new Date().getFullYear()} {locale === "ar" ? "أحمد الجارحي — Ahmed Elgarhy" : "Ahmed Elgarhy — أحمد الجارحي"}.{" "}
            {dict.common.rights}.
          </p>
          <p>ahmedelgarhy.com</p>
        </div>
      </div>
    </footer>
  );
}
