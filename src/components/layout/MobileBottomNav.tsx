"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Briefcase, Home, Layers, Mail, UserCircle2 } from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { useAuth } from "@/lib/firebase/auth-context";
import { cn } from "@/lib/utils";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { dict } = useLocale();
  const { user } = useAuth();

  if (pathname?.startsWith("/admin") || pathname?.startsWith("/portal") || pathname?.startsWith("/demo") || pathname?.startsWith("/stores/demo")) {
    return null;
  }

  const items = [
    { href: "/", label: dict.nav.home, icon: Home },
    { href: "/expertise", label: dict.nav.expertise, icon: Layers },
    { href: "/portfolio", label: dict.nav.portfolio, icon: Briefcase },
    { href: "/contact", label: dict.nav.contact, icon: Mail },
    { href: user ? "/portal" : "/auth/login", label: dict.nav.portal, icon: UserCircle2 },
  ];

  return (
    <nav
      aria-label="Mobile Quick Navigation"
      className="fixed bottom-0 inset-x-0 z-40 border-t border-[#DCE2EA] bg-white/94 backdrop-blur-xl px-2 py-1.5 shadow-[0_-8px_24px_-12px_rgba(7,31,73,0.16)] md:hidden"
    >
      <div className="grid grid-cols-5 gap-1">
        {items.map((item) => {
          const Icon = item.icon;
          const active = item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex min-h-12 flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1 text-[10px] font-semibold transition",
                active ? "bg-[#071F49] text-white" : "text-[#17243A]/75 hover:bg-[#F7F8FA]"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="truncate max-w-full">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
