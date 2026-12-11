"use client";

import React, { useEffect, useState } from "react";
import { Save } from "lucide-react";
import { DEFAULT_SITE_SETTINGS } from "@/data/verified-content";
import { useLocale } from "@/i18n/LocaleContext";
import { useAuth } from "@/lib/firebase/auth-context";
import { adminSaveDocument, getPublicSettings } from "@/lib/firebase/firestore-service";
import type { Locale, SiteSettings } from "@/types/ecosystem";
import { Button } from "@/components/ui/Button";
import { FileUploader } from "@/components/ui/FileUploader";
import { GlassCard } from "@/components/ui/GlassCard";
import { useToast } from "@/components/ui/ToastProvider";

export default function AdminSettingsPage() {
  const { locale, dict } = useLocale();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getPublicSettings().then(setSettings).catch(() => undefined);
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    try {
      const socialClean: SiteSettings["socialLinks"] = {};
      for (const k of [
        "linkedin",
        "github",
        "x",
        "instagram",
        "facebook",
        "youtube",
        "snapchat",
        "telegram",
        "behance",
      ] as const) {
        const val = settings.socialLinks?.[k];
        if (val && val.trim()) socialClean[k] = val.trim();
      }

      const payload: Record<string, unknown> = {
        id: "global",
        siteName: settings.siteName,
        domain: settings.domain,
        defaultLocale: settings.defaultLocale,
        logoUrl: settings.logoUrl,
        primaryColor: settings.primaryColor,
        secondaryColor: settings.secondaryColor,
        accentColor: settings.accentColor,
        contactEmail: (settings.contactEmail || "").trim(),
        contactPhone: (settings.contactPhone || "").trim(),
        whatsappUrl: (settings.whatsappUrl || "").trim(),
        location: settings.location || { ar: "", en: "" },
        socialLinks: socialClean,
        gaMeasurementId: (settings.gaMeasurementId || "").trim(),
        homeSections: settings.homeSections,
        seoPages: settings.seoPages,
      };

      await adminSaveDocument(
        "settings",
        "global",
        payload,
        { uid: user.uid, email: user.email || "" },
        "Updated global website settings"
      );
      showToast(locale === "ar" ? "تم حفظ إعدادات الموقع." : "Website settings saved.", "success");
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : "Failed to save settings.", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-[#071F49]">{dict.admin.settings}</h1>

      <form onSubmit={handleSave} className="space-y-6">
        <GlassCard strong className="space-y-4">
          <h2 className="text-lg font-bold text-[#071F49]">
            {locale === "ar" ? "الهوية والألوان واللغات" : "Brand, Colors & Domain"}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              type="text"
              value={settings.siteName.ar}
              onChange={(e) =>
                setSettings({ ...settings, siteName: { ...settings.siteName, ar: e.target.value } })
              }
              placeholder="اسم الموقع (عربي)"
              className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
            />
            <input
              type="text"
              value={settings.siteName.en}
              onChange={(e) =>
                setSettings({ ...settings, siteName: { ...settings.siteName, en: e.target.value } })
              }
              placeholder="Site Name (EN)"
              className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
            />
            <input
              type="url"
              value={settings.domain}
              onChange={(e) => setSettings({ ...settings, domain: e.target.value })}
              placeholder="https://ahmedelgarhy.com"
              className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
            />
            <select
              value={settings.defaultLocale}
              onChange={(e) => setSettings({ ...settings, defaultLocale: e.target.value as Locale })}
              className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
            >
              <option value="ar">العربية (افتراضي)</option>
              <option value="en">English</option>
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <input
              type="text"
              value={settings.primaryColor}
              onChange={(e) => setSettings({ ...settings, primaryColor: e.target.value })}
              placeholder="Primary (#071F49)"
              className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
            />
            <input
              type="text"
              value={settings.secondaryColor}
              onChange={(e) => setSettings({ ...settings, secondaryColor: e.target.value })}
              placeholder="Secondary (#0A2858)"
              className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
            />
            <input
              type="text"
              value={settings.accentColor}
              onChange={(e) => setSettings({ ...settings, accentColor: e.target.value })}
              placeholder="Accent (#6682AA)"
              className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
            />
          </div>

          <FileUploader
            folder="logos"
            accept="image/*"
            label={locale === "ar" ? "تحديث الشعار الرسمي" : "Upload Brand Logo Asset"}
            onUploaded={(att) => setSettings({ ...settings, logoUrl: att.downloadUrl })}
          />
        </GlassCard>

        <GlassCard strong className="space-y-4">
          <h2 className="text-lg font-bold text-[#071F49]">
            {locale === "ar" ? "بيانات التواصل والروابط الاجتماعية" : "Contact & Social Links"}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              type="email"
              value={settings.contactEmail || ""}
              onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
              placeholder="Official Contact Email"
              className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
            />
            <input
              type="tel"
              value={settings.contactPhone || ""}
              onChange={(e) => setSettings({ ...settings, contactPhone: e.target.value })}
              placeholder="Official Phone"
              className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
            />
            <input
              type="url"
              value={settings.whatsappUrl || ""}
              onChange={(e) => setSettings({ ...settings, whatsappUrl: e.target.value })}
              placeholder="WhatsApp URL (https://wa.me/...)"
              className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
            />
            <input
              type="text"
              value={settings.gaMeasurementId || ""}
              onChange={(e) => setSettings({ ...settings, gaMeasurementId: e.target.value })}
              placeholder="GA4 Measurement ID (G-XXXXXXXX)"
              className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
            />
            {(
              [
                "linkedin",
                "github",
                "x",
                "instagram",
                "facebook",
                "youtube",
                "snapchat",
                "telegram",
                "behance",
              ] as const
            ).map(
              (network) => (
                <input
                  key={network}
                  type="url"
                  value={settings.socialLinks?.[network] || ""}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      socialLinks: { ...settings.socialLinks, [network]: e.target.value },
                    })
                  }
                  placeholder={`${network} URL`}
                  className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
                />
              )
            )}
          </div>
        </GlassCard>

        <GlassCard className="space-y-3">
          <h2 className="text-lg font-bold text-[#071F49]">
            {locale === "ar" ? "أقسام الصفحة الرئيسية" : "Home Sections Visibility"}
          </h2>
          <div className="flex flex-wrap gap-4 text-sm">
            {(
              [
                ["showStats", "Statistics"],
                ["showFeaturedProjects", "Featured Projects"],
                ["showTestimonials", "Testimonials"],
                ["showArticles", "Latest Articles"],
              ] as const
            ).map(([key, label]) => (
              <label key={key} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.homeSections[key]}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      homeSections: { ...settings.homeSections, [key]: e.target.checked },
                    })
                  }
                  className="h-4 w-4 accent-[#071F49]"
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </GlassCard>

        <Button type="submit" loading={saving}>
          <Save className="h-4 w-4" />
          <span>{dict.common.save}</span>
        </Button>
      </form>
    </div>
  );
}
