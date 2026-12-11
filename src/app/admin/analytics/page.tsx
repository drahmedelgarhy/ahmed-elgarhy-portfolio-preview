"use client";

import React, { useEffect, useState } from "react";
import { BarChart3, Download, Eye, Globe, MonitorSmartphone, Send } from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { adminListCollection } from "@/lib/firebase/firestore-service";
import type { AnalyticsEvent } from "@/types/ecosystem";
import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";

export default function AdminAnalyticsPage() {
  const { locale, dict } = useLocale();
  const [events, setEvents] = useState<AnalyticsEvent[]>([]);

  useEffect(() => {
    adminListCollection<AnalyticsEvent>("analytics", 400).then(setEvents).catch(() => undefined);
  }, []);

  const pageviews = events.filter((e) => e.eventType === "pageview");
  const cvDownloads = events.filter((e) => e.eventType === "cv_download").length;
  const conversions = events.filter((e) => e.eventType === "inquiry_submit").length;

  const topPaths = Object.entries(
    pageviews.reduce<Record<string, number>>((acc, e) => {
      acc[e.path] = (acc[e.path] || 0) + 1;
      return acc;
    }, {})
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);

  const devices = ["desktop", "mobile", "tablet"].map((d) => ({
    label: d,
    count: events.filter((e) => e.deviceType === d).length,
  }));

  const timezones = Object.entries(
    events.reduce<Record<string, number>>((acc, e) => {
      const tz = e.timezone || "UTC";
      acc[tz] = (acc[tz] || 0) + 1;
      return acc;
    }, {})
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#071F49]">{dict.admin.analytics}</h1>
          <p className="text-sm text-[#6682AA]">
            GA4 Property ID: {process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || "G-Z0FPFCEDTY"}
          </p>
        </div>
        <Badge variant="navy">Firebase + GA4 Active</Badge>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <GlassCard className="space-y-1">
          <div className="flex items-center justify-between text-xs text-[#6682AA]">
            <span>{locale === "ar" ? "مشاهدات الصفحات" : "Pageviews"}</span>
            <Eye className="h-4 w-4 text-[#071F49]" />
          </div>
          <p className="text-3xl font-extrabold text-[#071F49]">{pageviews.length}</p>
        </GlassCard>

        <GlassCard className="space-y-1">
          <div className="flex items-center justify-between text-xs text-[#6682AA]">
            <span>{locale === "ar" ? "تحويلات التواصل" : "Inquiry Conversions"}</span>
            <Send className="h-4 w-4 text-[#071F49]" />
          </div>
          <p className="text-3xl font-extrabold text-[#071F49]">{conversions}</p>
        </GlassCard>

        <GlassCard className="space-y-1">
          <div className="flex items-center justify-between text-xs text-[#6682AA]">
            <span>{locale === "ar" ? "مرات تحميل السيرة" : "CV Downloads"}</span>
            <Download className="h-4 w-4 text-[#071F49]" />
          </div>
          <p className="text-3xl font-extrabold text-[#071F49]">{cvDownloads}</p>
        </GlassCard>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <GlassCard strong className="space-y-3">
          <div className="flex items-center gap-2 text-[#071F49]">
            <BarChart3 className="h-4 w-4" />
            <h2 className="font-bold">
              {locale === "ar" ? "الصفحات الأكثر زيارة" : "Most Viewed Pages"}
            </h2>
          </div>
          <div className="space-y-2">
            {topPaths.map(([path, count]) => (
              <div key={path} className="flex items-center justify-between rounded-xl bg-white px-3.5 py-2 text-sm">
                <span className="font-mono text-xs text-[#071F49]">{path}</span>
                <Badge variant="blue">{count}</Badge>
              </div>
            ))}
          </div>
        </GlassCard>

        <div className="space-y-6">
          <GlassCard className="space-y-3">
            <div className="flex items-center gap-2 text-[#071F49]">
              <MonitorSmartphone className="h-4 w-4" />
              <h2 className="font-bold">{locale === "ar" ? "الأجهزة" : "Devices"}</h2>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              {devices.map((d) => (
                <div key={d.label} className="rounded-xl bg-white p-3">
                  <p className="text-xl font-bold text-[#071F49]">{d.count}</p>
                  <p className="text-xs capitalize text-[#6682AA]">{d.label}</p>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="space-y-3">
            <div className="flex items-center gap-2 text-[#071F49]">
              <Globe className="h-4 w-4" />
              <h2 className="font-bold">
                {locale === "ar" ? "المناطق الزمنية / الجغرافية" : "Visitor Timezones / Regions"}
              </h2>
            </div>
            <div className="space-y-2">
              {timezones.map(([tz, count]) => (
                <div key={tz} className="flex justify-between rounded-xl bg-white px-3.5 py-2 text-xs">
                  <span className="font-semibold text-[#071F49]">{tz}</span>
                  <span>{count}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
