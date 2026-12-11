"use client";

import React from "react";

interface PortraitMotionFramesProps {
  reducedMotion: boolean;
}

/**
 * Cinematic Metallic Silver & Royal-Blue Floating Geometric Frames Around Portrait.
 *
 * STRICT SAFETY INVARIANT:
 * - Back layer (`z-10`) sits behind opaque `z-20` portrait PNG (`ahmed-portrait-original.png`)
 *   with orbital geometry kept in torso/shoulder perimeter (`y >= 280` on 600x840 viewBox),
 *   so ZERO strokes or frames ever overlap Ahmed's face, eyes, nose, mouth, or beard.
 * - Foreground accent brackets (`z-30`) stay strictly at `top >= 68%` along lower coat edges.
 */
export function PortraitFramesBehind({ reducedMotion }: PortraitMotionFramesProps) {
  return (
    <div
      aria-hidden="true"
      data-portrait-frames="behind"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden select-none"
    >
      {/* Far 3D Perspective Orbiting Geometric Layer */}
      <div
        style={{
          transform: reducedMotion
            ? "none"
            : "translate3d(calc(var(--hero-px, 0) * -15px), calc(var(--hero-py, 0) * -10px), 0)",
        }}
        className="absolute inset-0 transition-transform duration-300 ease-out will-change-transform"
      >
        <div className={reducedMotion ? "h-full w-full" : "hero-frame-orbit-3d h-full w-full"}>
          <svg
            viewBox="0 0 600 840"
            preserveAspectRatio="xMidYMax meet"
            className="h-full w-full"
            fill="none"
          >
            <defs>
              <linearGradient id="aeFrameBlueSilverA" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1250C2" stopOpacity="0.54" />
                <stop offset="48%" stopColor="#9DB2CF" stopOpacity="0.62" />
                <stop offset="100%" stopColor="#071F49" stopOpacity="0.34" />
              </linearGradient>
              <linearGradient id="aeFrameSilverB" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#B8C7DC" stopOpacity="0.7" />
                <stop offset="55%" stopColor="#1250C2" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#D6E1F0" stopOpacity="0.55" />
              </linearGradient>
            </defs>

            {/* Primary Asymmetric Chamfered Frame Framing Shoulders & Jacket (y: 280..814) */}
            <polygon
              points="92,315 135,280 508,280 538,318 538,775 498,814 114,814 82,780"
              stroke="url(#aeFrameBlueSilverA)"
              strokeWidth="1.35"
              strokeLinejoin="round"
              className={reducedMotion ? "" : "hero-geo-fade-segment"}
            />

            {/* Specular Traveling Royal-Blue Dash Trace */}
            <polygon
              points="106,332 145,296 496,296 524,334 524,764 488,798 124,798 96,766"
              stroke="#1250C2"
              strokeOpacity="0.46"
              strokeWidth="1.2"
              strokeDasharray="68 42 18 54"
              className={reducedMotion ? "" : "hero-geo-dash-slow"}
            />

            {/* Slowly Orbiting Metallic Diamond Centerpiece Behind Jacket Chest */}
            <g
              className={reducedMotion ? "" : "hero-geo-rotate-slow"}
              style={{ transformOrigin: "305px 530px" }}
            >
              <polygon
                points="305,346 482,530 305,714 128,530"
                stroke="url(#aeFrameSilverB)"
                strokeWidth="1.15"
                strokeDasharray="110 38 42 28"
              />
            </g>
          </svg>
        </div>
      </div>

      {/* Mid Counter-Parallax Architectural Frame Layer */}
      <div
        style={{
          transform: reducedMotion
            ? "none"
            : "translate3d(calc(var(--hero-px, 0) * 11px), calc(var(--hero-py, 0) * 8px), 0)",
        }}
        className="hidden sm:block absolute inset-0 transition-transform duration-300 ease-out will-change-transform"
      >
        <svg
          viewBox="0 0 600 840"
          preserveAspectRatio="xMidYMax meet"
          className="h-full w-full"
          fill="none"
        >
          <g
            className={reducedMotion ? "" : "hero-geo-rotate-reverse"}
            style={{ transformOrigin: "305px 540px" }}
          >
            <polygon
              points="210,368 400,368 478,446 478,634 400,712 210,712 132,634 132,446"
              stroke="#7A94B8"
              strokeOpacity="0.46"
              strokeWidth="1.05"
              strokeDasharray="48 26 14 26"
            />
          </g>

          <path
            d="M 54 340 L 54 472 L 68 486 L 68 745"
            stroke="#1250C2"
            strokeOpacity="0.48"
            strokeWidth="1.25"
            strokeLinecap="round"
            className={reducedMotion ? "" : "hero-geo-fade-segment-delayed"}
          />
          <circle cx="54" cy="340" r="2.8" fill="#1250C2" fillOpacity="0.65" />
          <circle cx="68" cy="745" r="2.6" fill="#8FA6C6" fillOpacity="0.72" />

          <path
            d="M 552 355 L 552 530 L 538 548 L 538 770"
            stroke="#8BA2C2"
            strokeOpacity="0.6"
            strokeWidth="1.25"
            strokeLinecap="round"
            className={reducedMotion ? "" : "hero-geo-fade-segment"}
          />
          <circle cx="552" cy="355" r="2.7" fill="#8BA2C2" fillOpacity="0.75" />
        </svg>
      </div>
    </div>
  );
}

/**
 * Lower Coat Corner Accent Brackets (Foreground z-30, strictly top >= 68%, zero face overlap).
 */
export function PortraitFramesLowerAccent({ reducedMotion }: PortraitMotionFramesProps) {
  return (
    <div
      aria-hidden="true"
      data-portrait-frames="lower-accent"
      style={{
        transform: reducedMotion
          ? "none"
          : "translate3d(calc(var(--hero-px, 0) * 16px), calc(var(--hero-py, 0) * 11px), 0)",
      }}
      className="pointer-events-none absolute inset-x-3 bottom-3 top-[68%] z-30 hidden transition-transform duration-300 ease-out will-change-transform md:block lg:inset-x-4 lg:bottom-5 lg:top-[68%]"
    >
      <div className="relative h-full w-full">
        <span className="hero-geo-fade-segment absolute bottom-3 left-2 h-11 w-11 border-b-[1.35px] border-l-[1.35px] border-[#1250C2]/46" />
        <span className="hero-geo-fade-segment-delayed absolute bottom-6 right-2 h-10 w-12 border-b-[1.35px] border-r-[1.35px] border-[#8FA6C7]/58" />
      </div>
    </div>
  );
}
