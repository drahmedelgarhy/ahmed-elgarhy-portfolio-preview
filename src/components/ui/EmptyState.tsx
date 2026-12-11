import React from "react";
import { GlassCard } from "./GlassCard";

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <GlassCard className="flex flex-col items-center justify-center py-12 px-6 text-center">
      {icon && (
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#DCE2EA] bg-[#F7F8FA] text-[#071F49]">
          {icon}
        </div>
      )}
      <h3 className="text-lg font-bold text-[#071F49]">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-[#17243A]/75">
        {description}
      </p>
      {action && <div className="mt-6">{action}</div>}
    </GlassCard>
  );
}
