import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "navy" | "silver" | "blue" | "success" | "warning" | "danger";
  className?: string;
}

export function Badge({ children, variant = "silver", className }: BadgeProps) {
  const styles: Record<NonNullable<BadgeProps["variant"]>, string> = {
    navy: "ae-badge-navy border-s-2 border-[#071F49] ps-2 font-extrabold text-[#071F49]",
    silver: "ae-badge-silver border-b border-[#C6D2E3] pb-0.5 font-semibold text-[#4A6284]",
    blue: "ae-badge-navy border-s-2 border-[#071F49]/65 ps-2 font-bold text-[#071F49]",
    success: "border-s-2 border-emerald-700 ps-2 font-bold text-emerald-800",
    warning: "border-s-2 border-amber-700 ps-2 font-bold text-amber-800",
    danger: "border-s-2 border-red-700 ps-2 font-bold text-red-800",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 bg-transparent text-xs leading-snug tracking-wide",
        styles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
