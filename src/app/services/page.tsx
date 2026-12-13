import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SEO_SERVICES } from "@/data/seo-services";
import { withBasePath } from "@/lib/base-path";
import { SectionHeader } from "@/components/ui/SectionHeader";

export const metadata: Metadata = {
  title:
    "خدمات أحمد الجارحي — ميديا باينج، تسويق إلكتروني، تسويق عقاري، تصميم وبرمجة المواقع والتطبيقات",
  description:
    "الخدمات التجارية التنفيذية لأحمد الجارحي في مصر والسعودية والإمارات وقطر والكويت: ميديا باينج، تسويق إلكتروني، تسويق عقاري، التجارة الإلكترونية، تصميم وبرمجة المواقع وتطبيقات App Store وGoogle Play وAppGallery.",
  alternates: { canonical: "https://ahmedelgarhy.com/services" },
};

export default function ServicesHubPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
      <SectionHeader
        as="h1"
        eyebrow="الخدمات التجارية — مصر والخليج والعالم العربي"
        title="خدمات الميديا باينج، التسويق الإلكتروني، تصميم وبرمجة المواقع والتطبيقات"
        subtitle="حلول تنفيذية مباشرة للشركات والمستثمرين ورواد الأعمال في مصر، السعودية، الإمارات، قطر، والكويت — اختر الخدمة للاطلاع على التفاصيل وطلب التنفيذ."
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SEO_SERVICES.map((svc) => (
          <Link
            key={svc.slug}
            href={`/services/${svc.slug}`}
            className="group flex h-full flex-col justify-between rounded-2xl border border-[#C8D4E6] border-t-[3px] border-t-[#071F49] bg-white p-6 shadow-[0_5px_0_-1px_#DCE5F2,0_18px_36px_-18px_rgba(7,31,73,0.22)] transition duration-300 hover:-translate-y-1.5 hover:border-[#071F49]/50 hover:shadow-[0_7px_0_-1px_#C6D3E6,0_28px_52px_-20px_rgba(7,31,73,0.34)]"
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="relative flex h-[74px] w-[74px] items-center justify-center">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-1 rounded-full border border-[#C6D3E6]/70"
                  />
                  <img
                    src={withBasePath(svc.iconSrc)}
                    alt={svc.eyebrow.ar}
                    className="relative z-10 h-16 w-16 object-contain drop-shadow-[0_12px_16px_rgba(7,31,73,0.22)] transition-transform group-hover:scale-105"
                  />
                </div>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D4DFEE] text-[#4A6284] transition group-hover:border-[#071F49] group-hover:bg-[#071F49] group-hover:text-white">
                  <ArrowLeft className="h-3.5 w-3.5" />
                </span>
              </div>

              <div className="space-y-2">
                <h2 className="text-lg font-extrabold text-[#071F49]">
                  {svc.eyebrow.ar}
                </h2>
                <p className="text-xs leading-relaxed text-[#253652]/80 line-clamp-3">
                  {svc.metaDescription.ar}
                </p>
              </div>
            </div>

            <p className="mt-5 border-t border-[#DCE4F0] pt-3 text-[11px] font-semibold text-[#5B7294]">
              {svc.platformsOrTools.slice(0, 4).join("  ·  ")}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
