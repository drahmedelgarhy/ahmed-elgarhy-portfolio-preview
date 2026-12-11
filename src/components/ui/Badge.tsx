import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "navy" | "silver" | "blue" | "success" | "warning" | "danger";
  className?: string;
}

export function Badge({ children, variant = "silver", className }: BadgeProps) {
  const styles: Record<NonNullable<BadgeProps["variant"]>, string> = {
    navy: "bg-[#071F49] text-white border-[#071F49]",
    silver: "bg-[#F7F8FA] text-[#17243A] border-[#DCE2EA]",
    blue: "bg-[#6682AA]/12 text-[#0A2858] border-[#6682AA]/30",
    success: "bg-emerald-50 text-emerald-800 border-emerald-200",
    warning: "bg-amber-50 text-amber-800 border-amber-200",
    danger: "bg-red-50 text-red-800 border-red-200",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium leading-none",
        styles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
