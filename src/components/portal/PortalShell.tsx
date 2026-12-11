"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  CalendarClock,
  FilePlus2,
  FolderKanban,
  Globe,
  Home,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  ShieldCheck,
  UserCog,
} from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { useAuth } from "@/lib/firebase/auth-context";
import { subscribeNotifications } from "@/lib/firebase/firestore-service";
import { BrandLogo } from "../layout/BrandLogo";
import { Button } from "../ui/Button";
import { cn } from "@/lib/utils";

export function PortalShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { locale, toggleLocale, dict } = useLocale();
  const { user, profile, isAdmin, logout } = useAuth();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    if (!user) return;
    const unsub = subscribeNotifications(user.uid, (list) => {
      setUnreadCount(list.filter((n) => !n.read).length);
    });
    return () => unsub();
  }, [user]);

  const navItems = [
    { href: "/portal", label: dict.portal.overview, icon: LayoutDashboard, exact: true },
    { href: "/portal/requests", label: dict.portal.requests, icon: FolderKanban, exact: true },
    { href: "/portal/requests/new", label: dict.portal.newRequest, icon: FilePlus2 },
    { href: "/portal/messages", label: dict.portal.messages, icon: MessageSquare },
    { href: "/portal/appointments", label: dict.portal.appointments, icon: CalendarClock },
    {
      href: "/portal/notifications",
      label: dict.portal.notifications,
      icon: Bell,
      badge: unreadCount,
    },
    { href: "/portal/profile", label: dict.portal.profile, icon: UserCog },
  ];

  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      <header className="sticky top-0 z-30 border-b border-[#DCE2EA] bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link href="/">
              <BrandLogo size="sm" />
            </Link>
            <div>
              <p className="text-sm font-bold text-[#071F49]">{dict.portal.title}</p>
              <p className="text-[11px] text-[#6682AA] truncate max-w-[180px] sm:max-w-xs">
                {profile?.displayName || user?.displayName || user?.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLocale}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-[#DCE2EA] bg-[#F7F8FA] px-3 text-xs font-bold text-[#071F49] cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5 text-[#6682AA]" />
              <span>{dict.nav.toggleLocale}</span>
            </button>

            {isAdmin && (
              <Link href="/admin">
                <Button size="sm" variant="secondary">
                  <ShieldCheck className="h-4 w-4" />
                  <span className="hidden sm:inline">{dict.nav.admin}</span>
                </Button>
              </Link>
            )}

            <Link href="/">
              <Button size="sm" variant="ghost">
                <Home className="h-4 w-4" />
                <span className="hidden sm:inline">{dict.nav.home}</span>
              </Button>
            </Link>

            <Button size="sm" variant="outline" onClick={() => logout()}>
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">{dict.nav.signOut}</span>
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12 lg:px-8">
        <aside className="lg:col-span-3">
          <div className="glass-surface-strong sticky top-22 rounded-2xl p-3 space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = item.exact
                ? pathname === item.href
                : pathname?.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex min-h-11 items-center justify-between rounded-xl px-3.5 py-2 text-sm font-semibold transition",
                    active
                      ? "bg-[#071F49] text-white shadow-xs"
                      : "text-[#17243A] hover:bg-[#F7F8FA]"
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </span>
                  {item.badge && item.badge > 0 ? (
                    <span className="rounded-full bg-red-600 px-2 py-0.5 text-[10px] font-bold text-white">
                      {item.badge}
                    </span>
                  ) : null}
                </Link>
              );
            })}
            <p className="mt-3 rounded-xl bg-[#F7F8FA] p-3 text-[11px] leading-relaxed text-[#6682AA]">
              {dict.portal.onlyYourData}
            </p>
          </div>
        </aside>

        <div className="min-w-0 lg:col-span-9">{children}</div>
      </div>

      {/* Quick Mobile Tabs */}
      <div className="fixed bottom-0 inset-x-0 z-30 border-t border-[#DCE2EA] bg-white/95 px-2 py-1.5 lg:hidden">
        <div className="grid grid-cols-5 gap-1 text-[10px] font-semibold">
          <Link href="/portal" className="flex flex-col items-center py-1 text-[#071F49]">
            <LayoutDashboard className="h-4 w-4" />
            <span>{locale === "ar" ? "الرئيسية" : "Home"}</span>
          </Link>
          <Link href="/portal/requests" className="flex flex-col items-center py-1 text-[#071F49]">
            <FolderKanban className="h-4 w-4" />
            <span>{locale === "ar" ? "طلباتي" : "Requests"}</span>
          </Link>
          <Link href="/portal/requests/new" className="flex flex-col items-center py-1 text-[#071F49]">
            <FilePlus2 className="h-4 w-4" />
            <span>{locale === "ar" ? "جديد" : "New"}</span>
          </Link>
          <Link href="/portal/messages" className="flex flex-col items-center py-1 text-[#071F49]">
            <MessageSquare className="h-4 w-4" />
            <span>{locale === "ar" ? "الرسائل" : "Messages"}</span>
          </Link>
          <Link href="/portal/profile" className="flex flex-col items-center py-1 text-[#071F49]">
            <UserCog className="h-4 w-4" />
            <span>{locale === "ar" ? "حسابي" : "Profile"}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
