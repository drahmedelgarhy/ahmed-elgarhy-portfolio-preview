import React from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  strong?: boolean;
  interactive?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
}

export function GlassCard({
  children,
  className,
  strong = false,
  interactive = false,
  padding = "md",
  ...props
}: GlassCardProps) {
  const padClass =
    padding === "none"
      ? ""
      : padding === "sm"
        ? "p-4"
        : padding === "lg"
          ? "p-7 sm:p-9"
          : "p-5 sm:p-6";

  return (
    <div
      className={cn(
        "rounded-2xl transition-all duration-300",
        strong ? "glass-surface-strong" : "glass-surface",
        interactive &&
          "hover:-translate-y-0.5 hover:border-[#6682AA]/50 hover:shadow-[0_18px_42px_-16px_rgba(7,31,73,0.16)]",
        padClass,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
