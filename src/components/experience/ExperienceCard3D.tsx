"use client";

import React, { useRef, useState } from "react";
import { withBasePath } from "@/lib/base-path";
import type { ExperienceCategory, ExperienceItem, Locale } from "@/types/ecosystem";

const EXPERIENCE_ICON_MAP: Record<ExperienceCategory, string> = {
  "marketing-management": "/brand/expertise-icons/marketing-mgmt.png",
  "real-estate": "/brand/expertise-icons/real-estate.png",
  "media-buying": "/brand/hero-icons/media-buying.png",
  "business-development": "/brand/expertise-icons/business-growth.png",
  "software-development": "/brand/hero-icons/software.png",
  "creative-production": "/brand/hero-icons/design.png",
  "training-coaching": "/brand/hero-icons/coaching.png",
};

interface ExperienceCard3DProps {
  exp: ExperienceItem;
  index: number;
  locale: Locale;
  categoryLabel: string;
  mode?: "compact" | "full";
}

export function ExperienceCard3D({
  exp,
  index,
  locale,
  categoryLabel,
  mode = "compact",
}: ExperienceCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 30, active: false });

  const iconPath = withBasePath(
    EXPERIENCE_ICON_MAP[exp.category] ?? "/brand/expertise-icons/marketing-mgmt.png"
  );
  const title = locale === "ar" ? exp.title.ar : exp.title.en;
  const organization = locale === "ar" ? exp.organization.ar : exp.organization.en;
  const period = locale === "ar" ? exp.period.ar : exp.period.en;
  const summary = locale === "ar" ? exp.summary.ar : exp.summary.en;
  const responsibilities =
    locale === "ar" ? exp.responsibilities.ar : exp.responsibilities.en;
  const industries = exp.industries
    ? locale === "ar"
      ? exp.industries.ar
      : exp.industries.en
    : [];
  const orderLabel = String(index + 1).padStart(2, "0");

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * (mode === "full" ? 7 : 12);
    const rx = (0.5 - py) * (mode === "full" ? 6 : 10);
    setTilt({
      rx: Number(rx.toFixed(2)),
      ry: Number(ry.toFixed(2)),
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 30, active: false });
  };

  const visibleResponsibilities =
    mode === "full" ? responsibilities : responsibilities.slice(0, 2);

  return (
    <div className="group h-full min-w-0 [perspective:1100px]">
      <article
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          transform: tilt.active
            ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-6px)`
            : "rotateX(0deg) rotateY(0deg) translateY(0px)",
          transformStyle: "preserve-3d",
        }}
        className="relative flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#C8D4E6] border-s-[4px] border-s-[#071F49] bg-white p-5 transition-[transform,box-shadow,border-color] duration-300 ease-out shadow-[0_1px_0_0_rgba(255,255,255,0.95)_inset,0_5px_0_-1px_#DCE5F2,0_20px_40px_-20px_rgba(7,31,73,0.22)] group-hover:border-[#071F49]/50 group-hover:border-s-[#071F49] group-hover:shadow-[0_1px_0_0_rgba(255,255,255,1)_inset,0_7px_0_-1px_#C6D3E6,0_30px_56px_-20px_rgba(7,31,73,0.34)] sm:p-6"
      >
        {/* Dynamic Brushed-Platinum Specular Reflection Following Cursor */}
        <div
          aria-hidden="true"
          style={{
            background: `radial-gradient(320px circle at ${tilt.gx}% ${tilt.gy}%, rgba(212, 224, 242, 0.45), transparent 65%)`,
          }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Subtle Architectural Background Grid Texture */}
        <div
          aria-hidden="true"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(7,31,73,0.025) 1px, transparent 1px), linear-gradient(to bottom, rgba(7,31,73,0.025) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
          className="pointer-events-none absolute inset-0"
        />

        {/* Top Architectural Identity Row */}
        <div className="relative z-10 space-y-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3.5 min-w-0">
              {/* Floating Sculpted 3D Platinum Icon */}
              <div
                style={{ transform: "translateZ(34px)" }}
                className="relative flex h-16 w-16 shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-105"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0.5 rounded-full border border-[#C6D3E6]/75"
                />
                <img
                  src={iconPath}
                  alt={categoryLabel}
                  loading="lazy"
                  className="relative z-10 h-14 w-14 object-contain drop-shadow-[0_12px_16px_rgba(7,31,73,0.24)]"
                />
              </div>

              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-extrabold tracking-wide text-[#071F49]">
                  <span>{categoryLabel}</span>
                  {period && (
                    <>
                      <span aria-hidden="true" className="text-[#9DB2CF]">·</span>
                      <span className="font-semibold text-[#5B7294]">{period}</span>
                    </>
                  )}
                </div>
                <p className="text-xs font-semibold text-[#4A6284]">{organization}</p>
              </div>
            </div>

            {/* Dimensional Etched Milestone Numeral */}
            <span
              dir="ltr"
              className="shrink-0 font-mono text-2xl font-black leading-none tracking-tight text-[#D5DFEE] transition-colors duration-300 group-hover:text-[#071F49]"
            >
              {orderLabel}
            </span>
          </div>

          {/* Authoritative Role Title & Executive Summary */}
          <div style={{ transform: "translateZ(20px)" }} className="space-y-2">
            <h3 className="text-lg font-extrabold leading-snug text-[#071F49] sm:text-[19px]">
              {title}
            </h3>
            <p className="text-sm leading-relaxed text-[#253652]/85">{summary}</p>
          </div>
        </div>

        {/* Structured Executive Responsibilities & Sectors Footer (Zero Colored Pill Boxes) */}
        <div
          style={{ transform: "translateZ(14px)" }}
          className="relative z-10 mt-5 space-y-3 border-t border-[#DCE4F0] pt-4"
        >
          {visibleResponsibilities.length > 0 && (
            <ul
              className={
                mode === "full"
                  ? "grid gap-2.5 sm:grid-cols-2"
                  : "space-y-2"
              }
            >
              {visibleResponsibilities.map((line, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-xs leading-relaxed font-medium text-[#2E4364] sm:text-[13px]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#071F49]"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          )}

          {mode === "full" && industries.length > 0 && (
            <p className="border-t border-[#E6EDF7] pt-3 text-[11.5px] font-bold tracking-wide text-[#5B7294]">
              {industries.join("  ·  ")}
            </p>
          )}
        </div>
      </article>
    </div>
  );
}
