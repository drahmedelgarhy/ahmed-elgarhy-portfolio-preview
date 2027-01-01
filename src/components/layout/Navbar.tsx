"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Globe,
  LayoutDashboard,
  Menu,
  Moon,
  ShieldCheck,
  Sun,
  UserCheck,
  X,
} from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { useAuth } from "@/lib/firebase/auth-context";
import { useTheme } from "@/components/theme/ThemeContext";
import { cn } from "@/lib/utils";
import { BrandLogo, BrandWordmark } from "./BrandLogo";
import { Button } from "../ui/Button";

export function Navbar() {
  const pathname = usePathname();
  const { locale, toggleLocale, dict } = useLocale();
  const { user, isAdmin, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "/", label: dict.nav.home },
    { href: "/about", label: dict.nav.about },
    { href: "/experience", label: dict.nav.experience },
    { href: "/expertise", label: dict.nav.expertise },
    { href: "/courses", label: locale === "ar" ? "الأكاديمية" : "Academy" },
    { href: "/portfolio", label: dict.nav.portfolio },
    { href: "/skills", label: dict.nav.skills },
    { href: "/certifications", label: dict.nav.certifications },
    { href: "/training", label: dict.nav.training },
    { href: "/articles", label: dict.nav.articles },
    { href: "/contact", label: dict.nav.contact },
  ];

  // Hide public header inside dedicated portal/admin shells
  if (pathname?.startsWith("/admin") || pathname?.startsWith("/portal") || pathname?.startsWith("/demo") || pathname?.startsWith("/stores/demo")) {
    return null;
  }

  return (
    <header className="ae-portfolio-header sticky top-0 z-40 w-full border-b border-[#DCE2EA]/80 bg-[#F7F8FA]/88 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-1.5 px-3 sm:gap-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          dir="ltr"
          aria-label="Ahmed Elgarhy — Home"
          className="flex min-w-0 items-center gap-1.5 sm:gap-2.5 shrink group"
        >
          <BrandLogo size="md" />
          <span
            aria-hidden="true"
            className="hidden sm:block h-7 w-px bg-gradient-to-b from-transparent via-[#1250C2]/40 to-transparent"
          />
          <div className="flex flex-col items-start max-w-[140px] sm:max-w-none">
            <BrandWordmark size="sm" />
            <span className="hidden sm:block text-[10px] font-medium tracking-[0.14em] text-[#6682AA] leading-tight mt-0.5">
              ahmedelgarhy.com
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main Navigation" className="hidden xl:flex items-center gap-0.5">
          {navItems.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-xl px-2 py-2 text-[13px] font-semibold transition-colors whitespace-nowrap",
                  active
                    ? "ae-nav-active bg-[#071F49] text-white shadow-xs"
                    : "ae-nav-link text-[#17243A]/85 hover:bg-white hover:text-[#071F49]"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-[#DCE2EA] bg-white/90 text-[#071F49] shadow-2xs transition hover:border-[#6682AA] cursor-pointer"
            aria-label={
              theme === "dark"
                ? locale === "ar"
                  ? "الوضع الفاتح"
                  : "Light Mode"
                : locale === "ar"
                  ? "الوضع الداكن"
                  : "Dark Mode"
            }
            title={
              theme === "dark"
                ? locale === "ar"
                  ? "الوضع الفاتح"
                  : "Light Mode"
                : locale === "ar"
                  ? "الوضع الداكن"
                  : "Dark Mode"
            }
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex h-9 sm:min-h-10 items-center gap-1 rounded-xl border border-[#DCE2EA] bg-white/90 px-2 sm:px-3 py-1.5 text-xs font-bold text-[#071F49] shadow-2xs transition hover:border-[#6682AA] cursor-pointer"
            aria-label="Switch language"
          >
            <Globe className="h-3.5 w-3.5 text-[#6682AA]" />
            <span className="hidden sm:inline">{dict.nav.toggleLocale}</span>
            <span className="sm:hidden">{locale === "ar" ? "EN" : "ع"}</span>
          </button>

          {isAdmin && (
            <Link href="/admin" className="hidden md:inline-flex">
              <Button size="sm" variant="secondary">
                <ShieldCheck className="h-4 w-4 text-[#071F49]" />
                <span>{dict.nav.admin}</span>
              </Button>
            </Link>
          )}

          {user ? (
            <Link href="/portal" className="hidden sm:inline-flex">
              <Button size="sm" variant="primary">
                <LayoutDashboard className="h-4 w-4" />
                <span>{dict.nav.portal}</span>
              </Button>
            </Link>
          ) : (
            <Link href="/auth/login" className="hidden sm:inline-flex">
              <Button size="sm" variant="primary">
                <UserCheck className="h-4 w-4" />
                <span>{dict.nav.portal}</span>
              </Button>
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border border-[#DCE2EA] bg-white text-[#071F49] xl:hidden cursor-pointer"
            aria-label={dict.nav.menu}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#DCE2EA] bg-white/95 backdrop-blur-xl px-4 py-5 xl:hidden">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex min-h-11 items-center rounded-xl px-3.5 py-2.5 text-sm font-semibold transition",
                    active
                      ? "ae-nav-active bg-[#071F49] text-white"
                      : "ae-nav-link bg-[#F7F8FA] text-[#17243A] hover:bg-[#DCE2EA]/40"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap gap-2 border-t border-[#DCE2EA] pt-4">
            <Button
              type="button"
              variant="secondary"
              size="md"
              className="w-full"
              onClick={() => {
                toggleTheme();
                setMobileOpen(false);
              }}
            >
              {theme === "dark" ? (
                <>
                  <Sun className="h-4 w-4" />
                  <span>{locale === "ar" ? "الوضع الفاتح" : "Light Mode"}</span>
                </>
              ) : (
                <>
                  <Moon className="h-4 w-4" />
                  <span>{locale === "ar" ? "الوضع الداكن" : "Dark Mode"}</span>
                </>
              )}
            </Button>
            <Link href={user ? "/portal" : "/auth/login"} className="flex-1" onClick={() => setMobileOpen(false)}>
              <Button className="w-full" size="md">
                {user ? dict.nav.portal : dict.nav.signIn}
              </Button>
            </Link>
            {isAdmin && (
              <Link href="/admin" className="flex-1" onClick={() => setMobileOpen(false)}>
                <Button className="w-full" variant="secondary" size="md">
                  {dict.nav.admin}
                </Button>
              </Link>
            )}
            {user && (
              <Button
                variant="outline"
                size="md"
                onClick={() => {
                  logout();
                  setMobileOpen(false);
                }}
              >
                {dict.nav.signOut}
              </Button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
