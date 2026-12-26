"use client";

import React from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

export function Button({
  children,
  className,
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  type = "button",
  ...props
}: ButtonProps) {
  const variantStyles: Record<NonNullable<ButtonProps["variant"]>, string> = {
    primary:
      "ae-btn-primary bg-[#071F49] text-white hover:bg-[#0A2858] shadow-[0_8px_24px_-8px_rgba(7,31,73,0.45)] border border-[#071F49]",
    secondary:
      "ae-btn-secondary bg-white/85 text-[#071F49] hover:bg-white border border-[#DCE2EA] shadow-sm backdrop-blur-md",
    outline:
      "ae-btn-outline bg-transparent text-[#071F49] hover:bg-[#071F49]/5 border border-[#071F49]/25",
    ghost:
      "ae-btn-ghost bg-transparent text-[#17243A] hover:bg-[#DCE2EA]/40 border border-transparent",
    danger:
      "bg-red-700 text-white hover:bg-red-800 border border-red-700",
  };

  const sizeStyles: Record<NonNullable<ButtonProps["size"]>, string> = {
    sm: "min-h-9 px-3.5 py-1.5 text-xs sm:text-sm rounded-xl",
    md: "min-h-11 px-5 py-2.5 text-sm rounded-xl",
    lg: "min-h-12 px-6 py-3 text-base rounded-2xl",
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={cn(
        "inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 cursor-pointer select-none disabled:opacity-55 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#071F49]",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin shrink-0" />}
      {children}
    </button>
  );
}
