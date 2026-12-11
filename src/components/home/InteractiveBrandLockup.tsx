"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { motion } from "framer-motion";
import { withBasePath } from "@/lib/base-path";
import { CinematicNameTypography } from "./CinematicNameTypography";

interface InteractiveBrandLockupProps {
  reducedMotion: boolean;
  onLogoFocusChange?: (focused: boolean) => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function InteractiveBrandLockup({
  reducedMotion,
  onLogoFocusChange,
}: InteractiveBrandLockupProps) {
  const lockupRef = useRef<HTMLDivElement>(null);
  const infinityStageRef = useRef<HTMLDivElement>(null);
  const emblemRef = useRef<HTMLDivElement>(null);
  const depthAuraRef = useRef<HTMLDivElement>(null);
  const orbitRingOuterRef = useRef<HTMLDivElement>(null);
  const orbitRingInnerRef = useRef<HTMLDivElement>(null);
  const [hoveredEmblem, setHoveredEmblem] = useState(false);

  useEffect(() => {
    const root = lockupRef.current;
    if (!root || reducedMotion) return;

    const ctx = gsap.context(() => {
      if (orbitRingOuterRef.current) {
        gsap.to(orbitRingOuterRef.current, {
          rotateZ: 360,
          duration: 24,
          repeat: -1,
          ease: "none",
        });
      }

      if (orbitRingInnerRef.current) {
        gsap.to(orbitRingInnerRef.current, {
          rotateZ: -360,
          duration: 18,
          repeat: -1,
          ease: "none",
        });
      }

      if (emblemRef.current) {
        gsap.to(emblemRef.current, {
          y: -5,
          rotateY: 8,
          rotateX: -4,
          duration: 3.6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      if (depthAuraRef.current) {
        gsap.to(depthAuraRef.current, {
          scale: 1.07,
          opacity: 0.9,
          duration: 3.6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
    }, root);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType === "touch" || !lockupRef.current) return;
    const rect = lockupRef.current.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    if (infinityStageRef.current) {
      gsap.to(infinityStageRef.current, {
        rotateY: nx * 16,
        rotateX: -ny * 12,
        x: nx * 9,
        y: ny * 7,
        duration: 0.45,
        ease: "power2.out",
      });
    }

    if (depthAuraRef.current) {
      gsap.to(depthAuraRef.current, {
        x: -nx * 14,
        y: -ny * 10,
        duration: 0.5,
        ease: "power2.out",
      });
    }
  };

  const handlePointerLeave = () => {
    setHoveredEmblem(false);
    onLogoFocusChange?.(false);
    if (reducedMotion) return;

    for (const el of [infinityStageRef.current, depthAuraRef.current]) {
      if (el) {
        gsap.to(el, {
          rotateY: 0,
          rotateX: 0,
          x: 0,
          y: 0,
          duration: 0.65,
          ease: "power3.out",
        });
      }
    }
  };

  const toggleFocus = (next: boolean) => {
    setHoveredEmblem(next);
    onLogoFocusChange?.(next);
  };

  return (
    <div
      ref={lockupRef}
      dir="ltr"
      data-hero-logo-lockup="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: "1000px" }}
      className="pointer-events-auto relative mx-auto flex w-full flex-col items-center justify-center text-center"
    >
      {/* 1. Official Single Brand Emblem (/brand/ae-infinity.png) With 3D Royal-Blue Ambient Depth */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, scale: 0.86, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.85, ease: EASE_OUT_EXPO }}
        onMouseEnter={() => toggleFocus(true)}
        onMouseLeave={() => toggleFocus(false)}
        onClick={() => toggleFocus(!hoveredEmblem)}
        className="relative mx-auto flex items-center justify-center py-1"
      >
        <div
          ref={depthAuraRef}
          aria-hidden="true"
          style={{ transform: "translateZ(-24px)" }}
          className="hero-logo-depth-aura pointer-events-none absolute -inset-x-10 -inset-y-4 rounded-full blur-2xl"
        />
        <div
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 58% 42% at 50% 62%, rgba(7, 31, 73, 0.22) 0%, rgba(18, 80, 194, 0.12) 52%, transparent 80%)",
          }}
          className="pointer-events-none absolute -inset-x-6 -bottom-2.5 h-9 rounded-full blur-xl"
        />

        <div
          ref={infinityStageRef}
          style={{ transformStyle: "preserve-3d" }}
          className="relative flex h-[64px] w-[108px] items-center justify-center sm:h-[84px] sm:w-[140px] lg:h-[112px] lg:w-[178px]"
        >
          <div
            aria-hidden="true"
            style={{ transform: "rotateX(70deg) rotateZ(-14deg)" }}
            className="pointer-events-none absolute inset-[-16%]"
          >
            <div
              ref={orbitRingOuterRef}
              className={`h-full w-full rounded-full border border-[#1250C2]/32 transition-colors duration-300 ${
                hoveredEmblem ? "border-[#1250C2]/65" : ""
              }`}
            >
              <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#1250C2]" />
            </div>
          </div>

          <div
            aria-hidden="true"
            style={{ transform: "rotateX(72deg) rotateZ(20deg)" }}
            className="pointer-events-none absolute inset-[-6%]"
          >
            <div
              ref={orbitRingInnerRef}
              className={`h-full w-full rounded-full border border-dashed border-[#8EA4C4]/45 transition-colors duration-300 ${
                hoveredEmblem ? "border-[#4A6FA5]/75" : ""
              }`}
            >
              <span className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#9BB0CE]" />
            </div>
          </div>

          <div
            ref={emblemRef}
            className={`relative z-10 flex items-center justify-center transition-transform duration-300 ease-out will-change-transform ${
              hoveredEmblem ? "scale-[1.07]" : "scale-100"
            }`}
          >
            <img
              src={withBasePath("/brand/ae-infinity.png")}
              alt="Ahmed Elgarhy Official AE Eagle Emblem"
              width={440}
              height={340}
              fetchPriority="high"
              className="hero-logo-3d-shadow-emblem h-[62px] w-auto select-none object-contain sm:h-[82px] lg:h-[108px] xl:h-[116px]"
            />
            {!reducedMotion && (
              <div
                aria-hidden="true"
                style={{
                  WebkitMaskImage: `url("${withBasePath("/brand/ae-infinity.png")}")`,
                  maskImage: `url("${withBasePath("/brand/ae-infinity.png")}")`,
                }}
                className="hero-logo-sheen-infinity pointer-events-none absolute inset-0"
              />
            )}
          </div>
        </div>
      </motion.div>

      {/* 2. Signature 3D Letter-by-Letter Animated Name: Ahmed Elgarhy */}
      <CinematicNameTypography reducedMotion={reducedMotion} />
    </div>
  );
}
