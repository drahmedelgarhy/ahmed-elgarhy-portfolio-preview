import React from "react";
import { cn } from "@/lib/utils";
import { withBasePath } from "@/lib/base-path";

interface BrandLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  src?: string;
}

const OFFICIAL_LOGO_SRC = "/brand/ae-infinity.png";

function resolveOfficialLogoSrc(input?: string): string {
  if (!input) return withBasePath(OFFICIAL_LOGO_SRC);
  const normalized = input.trim();
  if (
    normalized === "" ||
    normalized.includes("ae-logo") ||
    normalized.includes("ae-monogram") ||
    normalized.includes("ae-wordmark")
  ) {
    return withBasePath(OFFICIAL_LOGO_SRC);
  }
  return withBasePath(normalized);
}

export function BrandLogo({ className, size = "md", src }: BrandLogoProps) {
  const dimensions =
    size === "sm"
      ? "h-8 w-auto sm:h-9"
      : size === "lg"
        ? "h-12 w-auto sm:h-14"
        : "h-9 w-auto sm:h-11";

  return (
    <img
      src={resolveOfficialLogoSrc(src)}
      alt="Ahmed Elgarhy Official AE Eagle Emblem"
      width={440}
      height={340}
      className={cn(
        dimensions,
        "object-contain select-none shrink-0 drop-shadow-[0_4px_10px_rgba(7,31,73,0.12)]",
        className
      )}
    />
  );
}
