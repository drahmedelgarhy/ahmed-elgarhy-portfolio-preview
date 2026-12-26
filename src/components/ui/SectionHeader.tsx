import React from "react";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "start" | "center";
  action?: React.ReactNode;
  className?: string;
  as?: "h1" | "h2";
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "start",
  action,
  className,
  as = "h2",
}: SectionHeaderProps) {
  const Heading = as;
  return (
    <div
      className={cn(
        "flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
        align === "center" && "sm:flex-col sm:items-center text-center",
        className
      )}
    >
      <div className={cn("max-w-3xl space-y-2.5", align === "center" && "mx-auto")}>
        {eyebrow && (
          <div
            className={cn(
              "inline-flex items-center gap-2.5 text-xs font-extrabold tracking-[0.12em] text-[#4A6284] uppercase",
              align === "center" && "mx-auto justify-center"
            )}
          >
            <span aria-hidden="true" className="ae-eyebrow-rule h-[2px] w-6 bg-[#071F49]" />
            <span>{eyebrow}</span>
          </div>
        )}
        <Heading className="text-2xl font-extrabold tracking-tight text-[#071F49] sm:text-3xl lg:text-4xl">
          {title}
        </Heading>
        {subtitle && (
          <p className="text-sm leading-relaxed text-[#17243A]/78 sm:text-base">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
