"use client";

import React, { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { withBasePath } from "@/lib/base-path";
import type { Locale } from "@/types/ecosystem";

interface AboutPortrait3DFrameProps {
  nameAr: string;
  nameEn: string;
  yearsOfExperience: number;
  locale: Locale;
}

/**
 * Interactive 3D Architectural Portrait Frame for the About Page.
 * Uses the official Hero portrait (`/images/ahmed-portrait-original.png`)
 * with multi-depth Royal Navy & Brushed Platinum layers and zero face overlap.
 */
export function AboutPortrait3DFrame({
  nameAr,
  nameEn,
  yearsOfExperience,
  locale,
}: AboutPortrait3DFrameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = Boolean(useReducedMotion());

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 180, damping: 24, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const experienceLabel =
    locale === "ar"
      ? `خبرة تنفيذية +${yearsOfExperience} عاماً`
      : `${yearsOfExperience}+ Years Executive Leadership`;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: "1200px" }}
      className="relative mx-auto h-[440px] w-full max-w-[420px] select-none sm:h-[500px] lg:h-[520px]"
    >
      {/* Ambient Architectural Floor Shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 -bottom-4 h-10 rounded-full bg-[#071F49]/25 blur-2xl"
      />

      <motion.div
        style={
          reducedMotion
            ? { transformStyle: "preserve-3d" }
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        className="relative h-full w-full"
      >
        {/* Layer 1: Machined Platinum Outer Bevel Frame (translateZ: 0) */}
        <div
          style={{ transform: "translateZ(0px)" }}
          className="absolute inset-0 rounded-[30px] border border-[#C8D4E6] bg-gradient-to-b from-[#FFFFFF] via-[#F7F9FC] to-[#DCE5F2] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_28px_60px_-22px_rgba(7,31,73,0.42)]"
        >
          {/* Precision Silver Corner Brackets */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-3 h-6 w-6 rounded-tl-xl border-t-2 border-l-2 border-[#071F49]/40"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 right-3 h-6 w-6 rounded-tr-xl border-t-2 border-r-2 border-[#071F49]/40"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-3 h-6 w-6 rounded-bl-xl border-b-2 border-l-2 border-[#94A7C2]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-3 h-6 w-6 rounded-br-xl border-b-2 border-r-2 border-[#94A7C2]"
          />

          {/* Layer 2: Recessed Royal Navy Backdrop + Subtle Orbital Geometry (translateZ: -12px inside inner box) */}
          <div className="relative h-full w-full overflow-hidden rounded-[22px] border border-[#94A7C2]/50 bg-gradient-to-b from-[#071F49] via-[#0A2858] to-[#0C2D66] shadow-[inset_0_10px_28px_rgba(4,16,40,0.65)]">
            {/* Subtle Radial Specular Sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_24%,rgba(200,212,230,0.22),transparent_62%)]"
            />

            {/* Low-opacity Eagle Emblem Watermark */}
            <img
              src={withBasePath("/brand/ae-infinity.png")}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute top-8 left-1/2 h-44 w-44 -translate-x-1/2 object-contain opacity-[0.07]"
            />

            {/* Delicate Platinum Orbital Geometry Behind Torso/Shoulders */}
            <svg
              aria-hidden="true"
              viewBox="0 0 420 500"
              className="pointer-events-none absolute inset-0 h-full w-full"
              fill="none"
            >
              <circle
                cx="210"
                cy="290"
                r="172"
                stroke="#C8D4E6"
                strokeOpacity="0.22"
                strokeWidth="1"
              />
              <circle
                cx="210"
                cy="290"
                r="134"
                stroke="#94A7C2"
                strokeOpacity="0.24"
                strokeWidth="1"
                strokeDasharray="6 8"
              />
              <polygon
                points="46,245 78,215 342,215 374,245 374,458 344,486 76,486 46,458"
                stroke="#C8D4E6"
                strokeOpacity="0.26"
                strokeWidth="1.2"
              />
            </svg>
          </div>
        </div>

        {/* Layer 3: Pop-Out Hero Portrait (translateZ: 34px) */}
        <div
          style={{ transform: "translateZ(34px)" }}
          className="pointer-events-none absolute inset-x-3 top-3 bottom-[54px] z-20 flex items-end justify-center overflow-hidden rounded-t-[20px]"
        >
          <img
            src={withBasePath("/images/ahmed-portrait-original.png")}
            alt={locale === "ar" ? nameAr : nameEn}
            width={682}
            height={1024}
            loading="eager"
            className="h-[92%] w-auto max-w-none object-contain object-bottom drop-shadow-[0_22px_28px_rgba(4,14,34,0.55)]"
          />
        </div>

        {/* Layer 4: Foreground Lower Architectural Pedestal Nameplate (translateZ: 52px) */}
        <div
          style={{ transform: "translateZ(52px)" }}
          className="absolute inset-x-5 bottom-5 z-30 flex items-center justify-between gap-3 rounded-2xl border border-[#C8D4E6]/35 bg-[#071F49]/95 px-4 py-3 text-white shadow-[0_14px_30px_-10px_rgba(4,14,34,0.75)] backdrop-blur-md"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src={withBasePath("/brand/ae-infinity.png")}
              alt=""
              aria-hidden="true"
              className="h-6 w-6 shrink-0 object-contain"
            />
            <div className="min-w-0">
              <div
                dir="ltr"
                className="truncate text-xs font-black tracking-[0.16em] text-white uppercase"
              >
                AHMED ELGARHY
              </div>
              <div className="truncate text-[11px] font-semibold text-[#C8D4E6]">
                {experienceLabel}
              </div>
            </div>
          </div>
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full bg-[#C8D4E6]"
          />
        </div>
      </motion.div>
    </div>
  );
}
