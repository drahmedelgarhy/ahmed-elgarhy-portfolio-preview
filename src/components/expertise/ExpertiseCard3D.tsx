"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { withBasePath } from "@/lib/base-path";
import type { ExpertiseItem, Locale } from "@/types/ecosystem";

const EXPERTISE_ICON_MAP: Record<string, string> = {
  "digital-marketing": "/brand/hero-icons/marketing.png",
  "real-estate-marketing": "/brand/expertise-icons/real-estate.png",
  "media-buying": "/brand/hero-icons/media-buying.png",
  "business-development": "/brand/expertise-icons/business-growth.png",
  "marketing-management": "/brand/expertise-icons/marketing-mgmt.png",
  "team-leadership": "/brand/expertise-icons/leadership.png",
  "software-development": "/brand/hero-icons/software.png",
  "ui-ux-design": "/brand/hero-icons/design.png",
  "graphic-design": "/brand/expertise-icons/graphic-design.png",
  photography: "/brand/expertise-icons/photography.png",
  "video-production": "/brand/expertise-icons/video-production.png",
  "life-coaching": "/brand/hero-icons/coaching.png",
  "professional-training": "/brand/expertise-icons/training-education.png",
  "marketing-education": "/brand/expertise-icons/training-education.png",
};

interface ExpertiseCard3DProps {
  item: ExpertiseItem;
  locale: Locale;
  showDescription?: boolean;
}

export function ExpertiseCard3D({
  item,
  locale,
  showDescription = false,
}: ExpertiseCard3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 30, active: false });

  const DirectionalArrow = locale === "ar" ? ArrowLeft : ArrowRight;
  const iconPath = withBasePath(
    EXPERTISE_ICON_MAP[item.slug] ?? "/brand/hero-icons/software.png"
  );
  const title = locale === "ar" ? item.title.ar : item.title.en;
  const tagline = locale === "ar" ? item.tagline.ar : item.tagline.en;
  const description = locale === "ar" ? item.description.ar : item.description.en;
  const orderLabel = String(item.order).padStart(2, "0");

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 14;
    const rx = (0.5 - py) * 12;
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

  return (
    <Link
      href={`/expertise/${item.slug}`}
      className="group block h-full min-w-0 [perspective:1100px] focus-visible:outline-none"
    >
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          transform: tilt.active
            ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-6px)`
            : "rotateX(0deg) rotateY(0deg) translateY(0px)",
          transformStyle: "preserve-3d",
        }}
        className="relative flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#C8D4E6] bg-white p-5 transition-[transform,box-shadow,border-color] duration-300 ease-out shadow-[0_1px_0_0_rgba(255,255,255,0.95)_inset,0_5px_0_-1px_#DCE5F2,0_18px_36px_-18px_rgba(7,31,73,0.22)] group-hover:border-[#071F49]/45 group-hover:shadow-[0_1px_0_0_rgba(255,255,255,1)_inset,0_7px_0_-1px_#C6D3E6,0_28px_52px_-20px_rgba(7,31,73,0.34)]"
      >
        {/* Top Architectural Royal Navy Hairline Accent */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-[#071F49] opacity-85 transition-opacity group-hover:opacity-100"
        />

        {/* Dynamic Brushed-Platinum Specular Light Reflection Following Cursor */}
        <div
          aria-hidden="true"
          style={{
            background: `radial-gradient(280px circle at ${tilt.gx}% ${tilt.gy}%, rgba(212, 224, 242, 0.45), transparent 65%)`,
          }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />

        {/* Subtle Architectural Background Grid Texture */}
        <div
          aria-hidden="true"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(7,31,73,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(7,31,73,0.03) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
          className="pointer-events-none absolute inset-0"
        />

        {/* Top 3D Stage: Sculpted Floating 3D Icon + Dimensional Etched Numeral */}
        <div className="relative z-10 space-y-4">
          <div className="flex items-start justify-between gap-3">
            {/* Floating 3D Sculpted Icon Pedestal */}
            <div
              style={{ transform: "translateZ(34px)" }}
              className="relative flex h-[76px] w-[76px] items-center justify-center transition-transform duration-300 group-hover:scale-105"
            >
              {/* Subtle Architectural Concentric Ring Under Icon */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-1 rounded-full border border-[#C6D3E6]/70"
              />
              <img
                src={iconPath}
                alt={title}
                loading="lazy"
                className="relative z-10 h-[68px] w-[68px] object-contain drop-shadow-[0_14px_18px_rgba(7,31,73,0.24)]"
              />
            </div>

            {/* Dimensional Etched Numeral + Hover Arrow (Zero Colored Boxes) */}
            <div className="flex flex-col items-end gap-2">
              <span
                dir="ltr"
                className="font-mono text-2xl font-black leading-none tracking-tight text-[#D5DFEE] transition-colors duration-300 group-hover:text-[#071F49]"
              >
                {orderLabel}
              </span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#D4DFEE] bg-white text-[#4A6284] transition-all duration-300 group-hover:border-[#071F49] group-hover:bg-[#071F49] group-hover:text-white">
                <DirectionalArrow className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>

          {/* Crisp Executive Typography */}
          <div style={{ transform: "translateZ(20px)" }} className="space-y-1.5">
            <h3 className="text-base font-extrabold leading-snug text-[#071F49] sm:text-[17px]">
              {title}
            </h3>
            <p className="text-xs font-medium leading-relaxed text-[#3B5172] line-clamp-2">
              {tagline}
            </p>
            {showDescription && (
              <p className="pt-1 text-xs leading-relaxed text-[#17243A]/75 line-clamp-3">
                {description}
              </p>
            )}
          </div>
        </div>

        {/* Clean Plain Editorial Tools Strip (ZERO Colored/Gray Pill Backgrounds!) */}
        <div
          style={{ transform: "translateZ(14px)" }}
          className="relative z-10 mt-5 border-t border-[#DCE4F0] pt-3"
        >
          <p className="text-[11px] font-semibold leading-relaxed tracking-wide text-[#5B7294]">
            {item.tools.slice(0, showDescription ? 4 : 3).join("  ·  ")}
          </p>
        </div>
      </div>
    </Link>
  );
}
