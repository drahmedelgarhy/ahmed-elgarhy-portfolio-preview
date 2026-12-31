"use client";

import React from "react";
import { ArrowUpRight, Globe } from "lucide-react";
import type { Locale, SiteSettings } from "@/types/ecosystem";

export type SocialPlatformKey =
  | "whatsapp"
  | "facebook"
  | "instagram"
  | "youtube"
  | "telegram"
  | "snapchat"
  | "linkedin"
  | "github"
  | "x"
  | "behance";

interface SocialChannelItem {
  key: SocialPlatformKey;
  url: string;
  handle: string;
  label: { ar: string; en: string };
  accentBg: string;
  accentText: string;
}

const PLATFORM_META: Record<
  SocialPlatformKey,
  { label: { ar: string; en: string }; accentBg: string; accentText: string }
> = {
  facebook: {
    label: { ar: "فيسبوك", en: "Facebook" },
    accentBg: "bg-[#1877F2]/10 group-hover:bg-[#1877F2]",
    accentText: "text-[#1877F2] group-hover:text-white",
  },
  instagram: {
    label: { ar: "إنستغرام", en: "Instagram" },
    accentBg: "bg-[#E4405F]/10 group-hover:bg-[#E4405F]",
    accentText: "text-[#E4405F] group-hover:text-white",
  },
  youtube: {
    label: { ar: "يوتيوب", en: "YouTube" },
    accentBg: "bg-[#FF0000]/10 group-hover:bg-[#FF0000]",
    accentText: "text-[#FF0000] group-hover:text-white",
  },
  whatsapp: {
    label: { ar: "واتساب", en: "WhatsApp" },
    accentBg: "bg-[#25D366]/12 group-hover:bg-[#25D366]",
    accentText: "text-[#1DA851] group-hover:text-white",
  },
  telegram: {
    label: { ar: "تيليجرام", en: "Telegram" },
    accentBg: "bg-[#229ED9]/12 group-hover:bg-[#229ED9]",
    accentText: "text-[#229ED9] group-hover:text-white",
  },
  snapchat: {
    label: { ar: "سناب شات", en: "Snapchat" },
    accentBg: "bg-[#F5C518]/18 group-hover:bg-[#F5C518]",
    accentText: "text-[#A67C00] group-hover:text-[#071F49]",
  },
  linkedin: {
    label: { ar: "لينكدإن", en: "LinkedIn" },
    accentBg: "bg-[#0A66C2]/10 group-hover:bg-[#0A66C2]",
    accentText: "text-[#0A66C2] group-hover:text-white",
  },
  github: {
    label: { ar: "جيت هاب", en: "GitHub" },
    accentBg: "bg-[#071F49]/10 group-hover:bg-[#071F49]",
    accentText: "text-[#071F49] group-hover:text-white",
  },
  x: {
    label: { ar: "إكس (X)", en: "X" },
    accentBg: "bg-[#071F49]/10 group-hover:bg-[#071F49]",
    accentText: "text-[#071F49] group-hover:text-white",
  },
  behance: {
    label: { ar: "بيهانس", en: "Behance" },
    accentBg: "bg-[#1769FF]/10 group-hover:bg-[#1769FF]",
    accentText: "text-[#1769FF] group-hover:text-white",
  },
};

function extractHandle(url: string): string {
  try {
    const parsed = new URL(url);
    const segments = parsed.pathname.split("/").filter(Boolean);
    const last = segments[segments.length - 1] || parsed.hostname;
    const clean = last.replace(/^@/, "");
    return clean ? `@${clean}` : parsed.hostname;
  } catch {
    return url;
  }
}

export function getSocialChannelsFromSettings(settings: SiteSettings): SocialChannelItem[] {
  const ordered: Array<[SocialPlatformKey, string | undefined]> = [
    ["facebook", settings.socialLinks?.facebook],
    ["whatsapp", settings.whatsappUrl],
    ["instagram", settings.socialLinks?.instagram],
    ["youtube", settings.socialLinks?.youtube],
    ["telegram", settings.socialLinks?.telegram],
    ["snapchat", settings.socialLinks?.snapchat],
    ["linkedin", settings.socialLinks?.linkedin],
    ["github", settings.socialLinks?.github],
    ["x", settings.socialLinks?.x],
    ["behance", settings.socialLinks?.behance],
  ];

  const items: SocialChannelItem[] = [];
  for (const [key, rawUrl] of ordered) {
    let url = rawUrl?.trim();
    if (!url) continue;
    if (key === "whatsapp") {
      url = url.replace(/wa\.me\/mr\.elgarhy/i, "wa.me/mrelgarhy");
    } else if (key === "facebook") {
      url = url.replace(/facebook\.com\/dr\.ahmed\.elgarhy/i, "facebook.com/Dr.Ahmed.Elgarhy");
    }
    const meta = PLATFORM_META[key];
    items.push({
      key,
      url,
      handle: extractHandle(url),
      label: meta.label,
      accentBg: meta.accentBg,
      accentText: meta.accentText,
    });
  }
  return items;
}

export function SocialPlatformIcon({
  platform,
  className = "h-4 w-4",
}: {
  platform: SocialPlatformKey;
  className?: string;
}) {
  switch (platform) {
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V22h3.3z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
          <circle cx="12" cy="12" r="4.2" />
          <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M22.5 7.2a2.9 2.9 0 0 0-2-2C18.7 4.7 12 4.7 12 4.7s-6.7 0-8.5.5a2.9 2.9 0 0 0-2 2C1 9 1 12 1 12s0 3 .5 4.8a2.9 2.9 0 0 0 2 2c1.8.5 8.5.5 8.5.5s6.7 0 8.5-.5a2.9 2.9 0 0 0 2-2c.5-1.8.5-4.8.5-4.8s0-3-.5-4.8zM9.8 15.2V8.8l5.6 3.2-5.6 3.2z" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M12.04 2a9.94 9.94 0 0 0-8.55 15.02L2 22l5.15-1.35A9.95 9.95 0 1 0 12.04 2zm5.79 14.08c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.14.11-1.84-.12-.43-.14-.98-.32-1.69-.63-2.97-1.29-4.91-4.3-5.06-4.5-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.59.84 2.05.91 2.2.08.15.13.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.14 1.01 2.09 1.33 2.39 1.48.3.15.47.13.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.96.3.15.5.22.57.35.07.12.07.72-.17 1.4z" />
        </svg>
      );
    case "telegram":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M21.9 4.3c.3-1.2-.5-1.8-1.5-1.4L2.9 9.7c-1.2.5-1.2 1.2-.2 1.5l4.5 1.4 10.4-6.6c.5-.3.9-.1.6.2l-8.4 7.6-.3 4.6c.5 0 .7-.2 1-.5l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8l2.6-14.1z" />
        </svg>
      );
    case "snapchat":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
          <path d="M12.2 2.5c-2.6 0-5.1 1.7-5.4 5.2-.1 1 0 2.1.1 3.1-.4.2-.8.1-1.3-.1-.3-.1-.6-.2-.9-.1-.5.1-.8.6-.7 1.1.1.5.6.9 1.4 1.1.5.2 1 .3 1.1.7.1.3-.2.9-.7 1.6-.9 1.2-2.2 2.1-3.5 2.4-.5.1-.8.5-.7 1 .1.4.5.7 1 .8.8.2 1.6.3 2.1.5.3.1.4.4.5.8.1.4.4.7.9.7.6 0 1.2-.2 2-.2.8 0 1.6.2 2.4.7.6.4 1.2.7 2 .7.8 0 1.4-.3 2-.7.8-.5 1.6-.7 2.4-.7.8 0 1.4.2 2 .2.5 0 .8-.3.9-.7.1-.4.2-.7.5-.8.5-.2 1.3-.3 2.1-.5.5-.1.9-.4 1-.8.1-.5-.2-.9-.7-1-1.3-.3-2.6-1.2-3.5-2.4-.5-.7-.8-1.3-.7-1.6.1-.4.6-.5 1.1-.7.8-.2 1.3-.6 1.4-1.1.1-.5-.2-1-.7-1.1-.3-.1-.6 0-.9.1-.5.2-.9.3-1.3.1.1-1 .2-2.1.1-3.1-.3-3.5-2.8-5.2-5.4-5.2z" />
        </svg>
      );
    default:
      return <Globe className={className} />;
  }
}

interface SocialChannelsProps {
  settings: SiteSettings;
  locale: Locale;
  variant?: "footer" | "cards" | "dark";
}

export function SocialChannels({
  settings,
  locale,
  variant = "footer",
}: SocialChannelsProps) {
  const channels = getSocialChannelsFromSettings(settings);
  if (channels.length === 0) return null;

  if (variant === "cards") {
    return (
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
        {channels.map((ch) => (
          <a
            key={ch.key}
            href={ch.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-3 rounded-xl border border-[#DCE2EA] bg-white/90 px-3.5 py-2.5 transition hover:border-[#1250C2]/40 hover:bg-white hover:shadow-sm"
          >
            <div className="flex min-w-0 items-center gap-3">
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition ${ch.accentBg} ${ch.accentText}`}
              >
                <SocialPlatformIcon platform={ch.key} className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#071F49]">{ch.label[locale]}</p>
                <p dir="ltr" className="truncate text-[11px] font-medium text-[#6682AA]">
                  {ch.handle}
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-[#6682AA] transition group-hover:text-[#071F49]" />
          </a>
        ))}
      </div>
    );
  }

  if (variant === "dark") {
    return (
      <div className="flex flex-wrap items-center gap-2 pt-2">
        {channels.map((ch) => (
          <a
            key={ch.key}
            href={ch.url}
            target="_blank"
            rel="noopener noreferrer"
            title={`${ch.label[locale]} (${ch.handle})`}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-sm transition hover:border-white/45 hover:bg-white hover:text-[#071F49]"
          >
            <SocialPlatformIcon platform={ch.key} className="h-3.5 w-3.5 shrink-0" />
            <span>{ch.label[locale]}</span>
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-2">
      {channels.map((ch) => (
        <a
          key={ch.key}
          href={ch.url}
          target="_blank"
          rel="noopener noreferrer"
          title={`${ch.label[locale]} (${ch.handle})`}
          className="group inline-flex items-center gap-1.5 rounded-xl border border-[#DCE2EA] bg-[#F7F8FA] px-2.5 py-1.5 text-xs font-semibold text-[#071F49] transition hover:border-[#1250C2]/40 hover:bg-white hover:shadow-xs"
        >
          <span
            className={`flex h-5 w-5 items-center justify-center rounded-md transition ${ch.accentBg} ${ch.accentText}`}
          >
            <SocialPlatformIcon platform={ch.key} className="h-3.5 w-3.5" />
          </span>
          <span>{ch.label[locale]}</span>
        </a>
      ))}
    </div>
  );
}
