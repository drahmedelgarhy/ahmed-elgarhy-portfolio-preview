"use client";

import React, { useEffect, useState } from "react";
import { ExternalLink, Plus, Save, SearchCode } from "lucide-react";
import { DEFAULT_SITE_SETTINGS } from "@/data/verified-content";
import { useLocale } from "@/i18n/LocaleContext";
import { useAuth } from "@/lib/firebase/auth-context";
import { adminSaveDocument, getPublicSettings } from "@/lib/firebase/firestore-service";
import type { PageSeoConfig, SiteSettings } from "@/types/ecosystem";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { useToast } from "@/components/ui/ToastProvider";

export default function AdminSeoPage() {
  const { locale, dict } = useLocale();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getPublicSettings().then(setSettings).catch(() => undefined);
  }, []);

  const addSeoRow = () => {
    const nextRow: PageSeoConfig = {
      path: "/about",
      title: { ar: "", en: "" },
      description: { ar: "", en: "" },
      keywords: [],
      canonicalUrl: "https://ahmedelgarhy.com/about",
    };
    setSettings((prev) => ({ ...prev, seoPages: [...prev.seoPages, nextRow] }));
  };

  const updateRow = (idx: number, patch: Partial<PageSeoConfig>) => {
    setSettings((prev) => ({
      ...prev,
      seoPages: prev.seoPages.map((row, i) => (i === idx ? { ...row, ...patch } : row)),
    }));
  };

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    try {
      await adminSaveDocument(
        "settings",
        "global",
        settings as unknown as Record<string, unknown>,
        { uid: user.uid, email: user.email || "" },
        "Updated SEO Manager configuration"
      );
      showToast(locale === "ar" ? "تم حفظ إعدادات SEO." : "SEO configuration saved.", "success");
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : "Save failed.", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#071F49]">{dict.admin.seo}</h1>
          <p className="text-sm text-[#6682AA]">
            {locale === "ar"
              ? "إدارة العناوين والوصف والكلمات المفتاحية وروابط Canonical وخريطة الموقع"
              : "Manage per-page SEO metadata, keywords, canonical URLs, Sitemap, and Robots"}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer">
            <Button size="sm" variant="secondary">
              <ExternalLink className="h-3.5 w-3.5" />
              <span>sitemap.xml</span>
            </Button>
          </a>
          <a href="/robots.txt" target="_blank" rel="noopener noreferrer">
            <Button size="sm" variant="secondary">
              <ExternalLink className="h-3.5 w-3.5" />
              <span>robots.txt</span>
            </Button>
          </a>
          <Button size="sm" onClick={addSeoRow}>
            <Plus className="h-4 w-4" />
            <span>{locale === "ar" ? "إضافة صفحة" : "Add Route"}</span>
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {settings.seoPages.map((row, idx) => (
          <GlassCard key={idx} strong className="space-y-3">
            <div className="flex items-center gap-2 text-[#071F49]">
              <SearchCode className="h-4 w-4" />
              <span className="font-bold">Route #{idx + 1}</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                value={row.path}
                onChange={(e) => updateRow(idx, { path: e.target.value })}
                placeholder="Path (e.g. / or /expertise)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-3.5 py-2 text-sm"
              />
              <input
                type="url"
                value={row.canonicalUrl || ""}
                onChange={(e) => updateRow(idx, { canonicalUrl: e.target.value })}
                placeholder="Canonical URL"
                className="rounded-xl border border-[#DCE2EA] bg-white px-3.5 py-2 text-sm"
              />
              <input
                type="text"
                value={row.title.ar}
                onChange={(e) => updateRow(idx, { title: { ...row.title, ar: e.target.value } })}
                placeholder="SEO Title (AR)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-3.5 py-2 text-sm"
              />
              <input
                type="text"
                value={row.title.en}
                onChange={(e) => updateRow(idx, { title: { ...row.title, en: e.target.value } })}
                placeholder="SEO Title (EN)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-3.5 py-2 text-sm"
              />
              <textarea
                rows={2}
                value={row.description.ar}
                onChange={(e) =>
                  updateRow(idx, { description: { ...row.description, ar: e.target.value } })
                }
                placeholder="Meta Description (AR)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-3.5 py-2 text-sm"
              />
              <textarea
                rows={2}
                value={row.description.en}
                onChange={(e) =>
                  updateRow(idx, { description: { ...row.description, en: e.target.value } })
                }
                placeholder="Meta Description (EN)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-3.5 py-2 text-sm"
              />
            </div>
            <input
              type="text"
              value={(row.keywords || []).join(", ")}
              onChange={(e) =>
                updateRow(idx, {
                  keywords: e.target.value.split(",").map((k) => k.trim()).filter(Boolean),
                })
              }
              placeholder="Keywords (comma separated)"
              className="w-full rounded-xl border border-[#DCE2EA] bg-white px-3.5 py-2 text-sm"
            />
          </GlassCard>
        ))}
      </div>

      <Button onClick={handleSave} loading={saving}>
        <Save className="h-4 w-4" />
        <span>{dict.common.save}</span>
      </Button>
    </div>
  );
}
