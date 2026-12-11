"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import {
  WORDMARK_SEGMENTS,
  WORDMARK_WIDTH,
  WORDMARK_HEIGHT,
  type WordmarkSegment,
} from "./wordmark-segments";

interface CinematicNameTypographyProps {
  reducedMotion?: boolean;
}

interface EntryVector {
  x: number;
  y: number;
  rotateX: number;
  rotateY: number;
  rotateZ: number;
  scale: number;
}

// Varied 3D entrance trajectories so each original metallic letter assembles like broadcast motion graphics
const ENTRY_VECTORS: Record<string, EntryVector> = {
  "01-A": { x: -42, y: -18, rotateX: 20, rotateY: -38, rotateZ: -10, scale: 0.72 },
  "02-h1": { x: -24, y: -28, rotateX: 34, rotateY: -18, rotateZ: -6, scale: 0.8 },
  "03-m": { x: -12, y: 24, rotateX: -28, rotateY: 16, rotateZ: 5, scale: 0.82 },
  "04-e": { x: -6, y: -22, rotateX: 26, rotateY: -22, rotateZ: -7, scale: 0.84 },
  "05-d": { x: 4, y: 26, rotateX: -30, rotateY: 20, rotateZ: 6, scale: 0.8 },
  "06-E": { x: 10, y: -32, rotateX: 24, rotateY: 36, rotateZ: 8, scale: 0.74 },
  "07-l": { x: 14, y: 24, rotateX: -32, rotateY: -18, rotateZ: -5, scale: 0.82 },
  "08-g": { x: 18, y: -26, rotateX: 30, rotateY: 22, rotateZ: 7, scale: 0.8 },
  "09-a": { x: 22, y: 22, rotateX: -26, rotateY: -20, rotateZ: -6, scale: 0.84 },
  "10-r": { x: 26, y: -22, rotateX: 28, rotateY: 24, rotateZ: 6, scale: 0.84 },
  "11-h2": { x: 32, y: 24, rotateX: -28, rotateY: -24, rotateZ: -5, scale: 0.8 },
  "12-y": { x: 42, y: -16, rotateX: 22, rotateY: 34, rotateZ: 9, scale: 0.78 },
};

const LETTER_SEGMENTS = WORDMARK_SEGMENTS.filter((seg) => !seg.isUnderline);
const UNDERLINE_SEGMENT = WORDMARK_SEGMENTS.find((seg) => seg.isUnderline) ?? null;

export function CinematicNameTypography({
  reducedMotion = false,
}: CinematicNameTypographyProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const wordGroupRef = useRef<HTMLDivElement>(null);
  // Outer wrappers own entrance + ambient idle float + periodic split/reassembly
  const outerRefs = useRef<Array<HTMLSpanElement | null>>([]);
  // Inner wrappers own interactive pointer hover + magnetic neighbor repel + mobile tap wave
  const innerRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const underlineRef = useRef<HTMLSpanElement>(null);

  const rotateXQuick = useRef<gsap.QuickToFunc | null>(null);
  const rotateYQuick = useRef<gsap.QuickToFunc | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const isInteractingRef = useRef(false);

  useEffect(() => {
    const stage = stageRef.current;
    const wordGroup = wordGroupRef.current;
    const underline = underlineRef.current;
    const letters = outerRefs.current.filter((el): el is HTMLSpanElement => el !== null);
    if (!stage || !wordGroup || letters.length === 0) return;

    if (reducedMotion) {
      gsap.set(wordGroup, { clearProps: "transform" });
      gsap.set(letters, { clearProps: "all", opacity: 1 });
      const innerLetters = innerRefs.current.filter((el): el is HTMLSpanElement => el !== null);
      gsap.set(innerLetters, { clearProps: "all", opacity: 1 });
      if (underline) {
        gsap.set(underline, { clearProps: "all", opacity: 1 });
      }
      return;
    }

    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    let breatheInterval: ReturnType<typeof setInterval> | null = null;

    const ctx = gsap.context(() => {
      rotateXQuick.current = gsap.quickTo(wordGroup, "rotateX", {
        duration: 0.42,
        ease: "power3.out",
      });
      rotateYQuick.current = gsap.quickTo(wordGroup, "rotateY", {
        duration: 0.42,
        ease: "power3.out",
      });

      gsap.set(wordGroup, {
        transformPerspective: 1100,
        transformStyle: "preserve-3d",
      });

      // 1. Staggered 3D assembly entrance of every original metallic letter slice
      const entranceTl = gsap.timeline();

      LETTER_SEGMENTS.forEach((seg, idx) => {
        const el = outerRefs.current[idx];
        if (!el) return;
        const vec = ENTRY_VECTORS[seg.id] ?? {
          x: 0,
          y: 20,
          rotateX: 20,
          rotateY: 0,
          rotateZ: 0,
          scale: 0.85,
        };

        const factor = isMobile ? 0.55 : 1;
        gsap.set(el, {
          opacity: 0,
          x: vec.x * factor,
          y: vec.y * factor,
          rotateX: vec.rotateX * factor,
          rotateY: vec.rotateY * factor,
          rotateZ: vec.rotateZ * factor,
          scale: isMobile ? 0.9 : vec.scale,
          transformPerspective: 950,
          force3D: true,
        });

        entranceTl.to(
          el,
          {
            opacity: 1,
            x: 0,
            y: 0,
            rotateX: 0,
            rotateY: 0,
            rotateZ: 0,
            scale: 1,
            duration: isMobile ? 0.62 : 0.78,
            ease: "expo.out",
            force3D: true,
          },
          idx * (isMobile ? 0.032 : 0.044)
        );
      });

      if (underline) {
        gsap.set(underline, {
          opacity: 0,
          clipPath: "inset(0 100% 0 0)",
          y: 6,
          scaleX: 0.96,
        });
        entranceTl.to(
          underline,
          {
            opacity: 1,
            clipPath: "inset(0 0% 0 0)",
            y: 0,
            scaleX: 1,
            duration: isMobile ? 0.58 : 0.74,
            ease: "power3.out",
          },
          isMobile ? 0.24 : 0.34
        );
      }

      // 2. Subtle living micro-float per letter (isolated on outerRefs so hover tweens never interrupt)
      const startLivingMotion = () => {
        LETTER_SEGMENTS.forEach((seg, idx) => {
          const el = outerRefs.current[idx];
          if (!el) return;
          const ampY = isMobile ? 1.1 : seg.isCapital ? 2.2 : 1.6;
          const ampRotY = isMobile ? 0.8 : 2.0;

          gsap.to(el, {
            y: idx % 2 === 0 ? -ampY : ampY * 0.85,
            rotateY: idx % 2 === 0 ? ampRotY : -ampRotY,
            rotateX: idx % 3 === 0 ? 1.2 : -1.2,
            duration: 2.3 + (idx % 4) * 0.35,
            delay: (idx * 0.14) % 1.4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        });

        if (underline) {
          gsap.to(underline, {
            y: isMobile ? 0.8 : 1.4,
            duration: 3.1,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        }
      };

      // 3. Desktop-only periodic sculptural separation & magnetic reassembly
      entranceTl.eventCallback("onComplete", () => {
        startLivingMotion();

        if (!isMobile) {
          breatheInterval = setInterval(() => {
            if (isInteractingRef.current) return;

            const pulseTl = gsap.timeline({
              onComplete: () => {
                LETTER_SEGMENTS.forEach((_, idx) => {
                  const el = outerRefs.current[idx];
                  if (!el) return;
                  gsap.to(el, {
                    x: 0,
                    rotateZ: 0,
                    scale: 1,
                    duration: 0.72,
                    ease: "elastic.out(0.9, 0.65)",
                  });
                });
              },
            });

            LETTER_SEGMENTS.forEach((seg, idx) => {
              const el = outerRefs.current[idx];
              if (!el) return;
              const rel = idx - 5.4;
              const spreadX = rel * 1.15;
              const rotZ = (rel / 6) * 2.1;
              pulseTl.to(
                el,
                {
                  x: spreadX,
                  rotateZ: rotZ,
                  scale: seg.isCapital ? 1.032 : 1.015,
                  duration: 0.56,
                  ease: "power2.out",
                },
                Math.abs(rel) * 0.024
              );
            });

            if (underline) {
              pulseTl
                .to(
                  underline,
                  {
                    scaleX: 1.018,
                    duration: 0.56,
                    ease: "power2.out",
                  },
                  0.04
                )
                .to(
                  underline,
                  {
                    scaleX: 1,
                    duration: 0.7,
                    ease: "power3.inOut",
                  },
                  0.66
                );
            }
          }, 8600);
        }
      });
    }, stage);

    return () => {
      if (breatheInterval) clearInterval(breatheInterval);
      ctx.revert();
    };
  }, [reducedMotion]);

  const handleLetterEnter = (idx: number) => {
    if (reducedMotion) return;
    isInteractingRef.current = true;
    setHoveredIdx(idx);

    LETTER_SEGMENTS.forEach((_, i) => {
      const el = innerRefs.current[i];
      if (!el) return;

      if (i === idx) {
        gsap.to(el, {
          y: -8,
          scale: 1.11,
          rotateY: idx < 6 ? 9 : -9,
          rotateX: -7,
          rotateZ: idx % 2 === 0 ? -2.2 : 2.2,
          duration: 0.34,
          ease: "back.out(2.1)",
          overwrite: "auto",
        });
      } else {
        const dist = i - idx;
        const absDist = Math.abs(dist);
        const pushX =
          absDist === 1
            ? Math.sign(dist) * 4.2
            : absDist === 2
              ? Math.sign(dist) * 1.8
              : 0;
        gsap.to(el, {
          x: pushX,
          y: absDist === 1 ? -1.5 : 0,
          scale: absDist === 1 ? 0.99 : 1,
          rotateY: Math.sign(dist) * (absDist <= 2 ? 3 : 0),
          duration: 0.36,
          ease: "power3.out",
          overwrite: "auto",
        });
      }
    });
  };

  const handleLetterLeave = () => {
    if (reducedMotion) return;
    setHoveredIdx(null);
    isInteractingRef.current = false;

    LETTER_SEGMENTS.forEach((_, i) => {
      const el = innerRefs.current[i];
      if (!el) return;
      gsap.to(el, {
        x: 0,
        y: 0,
        scale: 1,
        rotateX: 0,
        rotateY: 0,
        rotateZ: 0,
        duration: 0.56,
        ease: "elastic.out(0.85, 0.65)",
        overwrite: "auto",
      });
    });
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rotateYQuick.current?.(nx * 10);
    rotateXQuick.current?.(-ny * 7);
  };

  const handleStagePointerLeave = () => {
    rotateXQuick.current?.(0);
    rotateYQuick.current?.(0);
    if (hoveredIdx !== null) {
      handleLetterLeave();
    }
  };

  const handleTapWave = () => {
    if (reducedMotion) return;
    isInteractingRef.current = true;
    const tl = gsap.timeline({
      onComplete: () => {
        isInteractingRef.current = false;
      },
    });
    LETTER_SEGMENTS.forEach((_, idx) => {
      const el = innerRefs.current[idx];
      if (!el) return;
      tl.to(
        el,
        {
          y: -6,
          scale: 1.07,
          rotateY: idx % 2 === 0 ? 8 : -8,
          duration: 0.22,
          ease: "power2.out",
          overwrite: "auto",
        },
        idx * 0.028
      ).to(
        el,
        {
          y: 0,
          scale: 1,
          rotateY: 0,
          duration: 0.42,
          ease: "back.out(1.7)",
        },
        idx * 0.028 + 0.16
      );
    });
  };

  const getSegmentBoxStyle = (seg: WordmarkSegment): CSSProperties => ({
    left: `${(seg.x / WORDMARK_WIDTH) * 100}%`,
    top: `${(seg.y / WORDMARK_HEIGHT) * 100}%`,
    width: `${(seg.width / WORDMARK_WIDTH) * 100}%`,
    height: `${(seg.height / WORDMARK_HEIGHT) * 100}%`,
    transformOrigin: `${seg.pivotX}% ${seg.pivotY}%`,
    ...(reducedMotion
      ? {}
      : ({ "--char-delay": `${(seg.order * 0.28).toFixed(2)}s` } as CSSProperties)),
  });

  return (
    <h1 className="hero-wordmark-stage m-0 flex w-full max-w-[356px] flex-col items-center justify-center py-1 sm:max-w-[500px] md:max-w-[560px] lg:max-w-[620px]">
      <span className="sr-only">Ahmed Elgarhy</span>

      <div
        ref={stageRef}
        dir="ltr"
        aria-hidden="true"
        onPointerMove={handleStagePointerMove}
        onPointerLeave={handleStagePointerLeave}
        onClick={handleTapWave}
        style={{ aspectRatio: `${WORDMARK_WIDTH} / ${WORDMARK_HEIGHT}` }}
        className="relative w-full cursor-pointer select-none overflow-visible [perspective:1100px]"
      >
        <div
          ref={wordGroupRef}
          className="relative h-full w-full overflow-visible [transform-style:preserve-3d]"
        >
          {/* Original metallic royal-blue & silver underline swoosh */}
          {UNDERLINE_SEGMENT && (
            <span
              ref={underlineRef}
              data-wordmark-part={UNDERLINE_SEGMENT.id}
              style={getSegmentBoxStyle(UNDERLINE_SEGMENT)}
              className="pointer-events-none absolute z-0 block will-change-transform"
            >
              <img
                src={UNDERLINE_SEGMENT.src}
                alt=""
                draggable={false}
                width={UNDERLINE_SEGMENT.width}
                height={UNDERLINE_SEGMENT.height}
                className="h-full w-full select-none object-fill"
              />
              {!reducedMotion && (
                <span
                  aria-hidden="true"
                  style={{
                    WebkitMaskImage: `url(${UNDERLINE_SEGMENT.src})`,
                    maskImage: `url(${UNDERLINE_SEGMENT.src})`,
                  }}
                  className="hero-wordmark-sheen pointer-events-none absolute inset-0 block opacity-55"
                />
              )}
            </span>
          )}

          {/* 12 Individually Segmented Original Characters ("A h m e d E l g a r h y") */}
          {LETTER_SEGMENTS.map((seg, idx) => {
            const isActive = hoveredIdx === idx;
            return (
              <span
                key={seg.id}
                ref={(el) => {
                  outerRefs.current[idx] = el;
                }}
                data-wordmark-part={seg.id}
                data-wordmark-char={seg.char}
                onPointerEnter={() => handleLetterEnter(idx)}
                onPointerLeave={handleLetterLeave}
                style={{
                  ...getSegmentBoxStyle(seg),
                  zIndex: isActive ? 30 : seg.isCapital ? 20 : 10,
                }}
                className="absolute block cursor-pointer will-change-transform [transform-style:preserve-3d]"
              >
                <span
                  ref={(el) => {
                    innerRefs.current[idx] = el;
                  }}
                  style={{ transformOrigin: `${seg.pivotX}% ${seg.pivotY}%` }}
                  className="block h-full w-full will-change-transform [transform-style:preserve-3d]"
                >
                  <img
                    src={seg.src}
                    alt=""
                    draggable={false}
                    width={seg.width}
                    height={seg.height}
                    className={`h-full w-full select-none object-fill transition-[filter] duration-300 ${
                      isActive
                        ? "drop-shadow-[0_10px_18px_rgba(18,80,194,0.34)] brightness-110"
                        : ""
                    }`}
                  />
                  {!reducedMotion && (
                    <span
                      aria-hidden="true"
                      style={{
                        WebkitMaskImage: `url(${seg.src})`,
                        maskImage: `url(${seg.src})`,
                      }}
                      className={`hero-wordmark-sheen pointer-events-none absolute inset-0 block transition-opacity duration-300 ${
                        isActive ? "opacity-90" : "opacity-55"
                      }`}
                    />
                  )}
                </span>
              </span>
            );
          })}
        </div>
      </div>
    </h1>
  );
}
