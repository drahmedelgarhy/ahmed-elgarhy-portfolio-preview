"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  BarChart3,
  Bell,
  BookOpen,
  Briefcase,
  Building2,
  FileBadge2,
  FileText,
  FolderOpen,
  Globe,
  Handshake,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  SearchCode,
  Settings,
  Users,
  X,
} from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { useAuth } from "@/lib/firebase/auth-context";
import { subscribeNotifications } from "@/lib/firebase/firestore-service";
import { BrandLogo } from "../layout/BrandLogo";
import { Button } from "../ui/Button";
import { cn } from "@/lib/utils";

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { locale, toggleLocale, dict } = useLocale();
  const { user, logout } = useAuth();
  const [unreadCount, setUnreadCount] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const unsub = subscribeNotifications("admin", (list) => {
      setUnreadCount(list.filter((n) => !n.read).length);
    });
    return () => unsub();
  }, []);

  const navItems = [
    { href: "/admin", label: dict.admin.overview, icon: LayoutDashboard, exact: true },
    { href: "/admin/cms", label: dict.admin.cms, icon: FileText },
    { href: "/admin/courses", label: locale === "ar" ? "إدارة الكورسات" : "Courses", icon: BookOpen },
    { href: "/admin/portfolio", label: dict.admin.portfolio, icon: Briefcase },
    { href: "/admin/crm", label: dict.admin.crm, icon: Users },
    { href: "/admin/jobs", label: dict.admin.jobs, icon: Building2 },
    { href: "/admin/collaborations", label: dict.admin.collaborations, icon: Handshake },
    { href: "/admin/messages", label: dict.admin.messages, icon: MessageSquare, badge: unreadCount },
    { href: "/admin/media", label: dict.admin.media, icon: FolderOpen },
    { href: "/admin/cv", label: dict.admin.cv, icon: FileBadge2 },
    { href: "/admin/seo", label: dict.admin.seo, icon: SearchCode },
    { href: "/admin/settings", label: dict.admin.settings, icon: Settings },
    { href: "/admin/analytics", label: dict.admin.analytics, icon: BarChart3 },
    { href: "/admin/activity", label: dict.admin.activity, icon: Activity },
  ];

  const renderLinks = (onSelect?: () => void) => (
    <nav className="space-y-1">
      {navItems.map((item) => {
        const Icon = item.icon;
        const active = item.exact ? pathname === item.href : pathname?.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onSelect}
            className={cn(
              "flex min-h-10 items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold transition sm:text-sm",
              active
                ? "bg-[#071F49] text-white shadow-xs"
                : "text-[#17243A] hover:bg-[#F7F8FA]"
            )}
          >
            <span className="flex items-center gap-2.5 truncate">
              <Icon className="h-4 w-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </span>
            {item.badge && item.badge > 0 ? (
              <span className="rounded-full bg-red-600 px-2 py-0.5 text-[10px] font-bold text-white">
                {item.badge}
              </span>
            ) : null}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      <header className="sticky top-0 z-30 border-b border-[#DCE2EA] bg-white/92 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen((p) => !p)}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#DCE2EA] bg-white text-[#071F49] lg:hidden cursor-pointer"
              aria-label="Menu"
            >
              {drawerOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
            <Link href="/admin" className="flex items-center gap-2.5">
              <BrandLogo size="sm" />
              <div>
                <p className="text-sm font-extrabold text-[#071F49]">{dict.admin.title}</p>
                <p className="text-[11px] text-[#6682AA] truncate max-w-[180px] sm:max-w-xs">
                  {user?.email}
                </p>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/admin/messages"
              className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#DCE2EA] bg-[#F7F8FA] text-[#071F49]"
              aria-label="Admin Notifications"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -end-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-bold text-white">
                  {unreadCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={toggleLocale}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-xl border border-[#DCE2EA] bg-[#F7F8FA] px-3 text-xs font-bold text-[#071F49] cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5 text-[#6682AA]" />
              <span>{dict.nav.toggleLocale}</span>
            </button>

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

        {drawerOpen && (
          <div className="border-t border-[#DCE2EA] bg-white p-4 lg:hidden">
            {renderLinks(() => setDrawerOpen(false))}
          </div>
        )}
      </header>

      <div className="mx-auto grid max-w-[1440px] gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12">
        <aside className="hidden lg:block lg:col-span-3 xl:col-span-2">
          <div className="glass-surface-strong sticky top-22 rounded-2xl p-3">
            {renderLinks()}
          </div>
        </aside>
        <div className="min-w-0 lg:col-span-9 xl:col-span-10">{children}</div>
      </div>
    </div>
  );
}
