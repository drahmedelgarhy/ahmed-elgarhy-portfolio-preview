"use client";

import React, { useEffect, useState } from "react";
import { Download, ExternalLink, Eye, FileBadge2, Save, Sparkles } from "lucide-react";
import { DEFAULT_OWNER_PROFILE } from "@/data/verified-content";
import { useLocale } from "@/i18n/LocaleContext";
import { useAuth } from "@/lib/firebase/auth-context";
import { adminSaveDocument, getPublicProfile } from "@/lib/firebase/firestore-service";
import type { OwnerProfile } from "@/types/ecosystem";
import { Button } from "@/components/ui/Button";
import { FileUploader } from "@/components/ui/FileUploader";
import { GlassCard } from "@/components/ui/GlassCard";
import { useToast } from "@/components/ui/ToastProvider";
import { useCvEngine } from "@/components/cv/CvEngineProvider";

export default function AdminCvPage() {
  const { locale, dict } = useLocale();
  const { user } = useAuth();
  const { showToast } = useToast();
  const { downloadCvNow, openCvPreview, isGeneratingCv } = useCvEngine();

  const [profile, setProfile] = useState<OwnerProfile>(DEFAULT_OWNER_PROFILE);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getPublicProfile().then(setProfile).catch(() => undefined);
  }, []);

  const saveCv = async (next: OwnerProfile = profile) => {
    if (!user) return;
    setSaving(true);
    try {
      const { id: _id, ...payload } = next;
      await adminSaveDocument(
        "profiles",
        "owner",
        { id: "owner", ...payload },
        { uid: user.uid, email: user.email || "" },
        "Updated Arabic & English CV files/visibility"
      );
      showToast(locale === "ar" ? "تم حفظ إعدادات السيرة الذاتية." : "CV settings saved.", "success");
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : "Save failed.", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#071F49]">{dict.admin.cv}</h1>
        <p className="text-sm text-[#6682AA]">
          {locale === "ar"
            ? "نظام توليد السيرة الذاتية التلقائي من أحدث بيانات الموقع، مع دعم الأرشيف الاحتياطي لملفات PDF"
            : "Live dynamic CV engine pulling verified site records, alongside optional manual PDF archive controls"}
        </p>
      </div>

      {/* Live Dynamic CV Engine Quick Actions */}
      <GlassCard strong className="border-[#1250C2]/25 bg-gradient-to-br from-white to-[#F2F6FE] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1250C2]">
              <Sparkles className="h-4 w-4" />
              <span>{locale === "ar" ? "محرك السيرة الذاتية النشط" : "Active Dynamic CV Engine"}</span>
            </div>
            <h2 className="text-lg font-extrabold text-[#071F49]">
              {locale === "ar"
                ? "توليد ومعاينة النسختين العربية والإنجليزية مباشرة من قاعدة البيانات"
                : "Generate & Preview Live Arabic (RTL) & English (LTR) Executive PDFs"}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant="secondary" onClick={() => void openCvPreview("ar")}>
              <Eye className="h-4 w-4" />
              <span>{locale === "ar" ? "معاينة التفاعلية" : "Open Preview"}</span>
            </Button>
            <Button size="sm" loading={isGeneratingCv} onClick={() => void downloadCvNow("ar")}>
              <Download className="h-4 w-4" />
              <span>تحميل العربية (PDF)</span>
            </Button>
            <Button size="sm" loading={isGeneratingCv} onClick={() => void downloadCvNow("en")}>
              <Download className="h-4 w-4" />
              <span>Download English (PDF)</span>
            </Button>
          </div>
        </div>
      </GlassCard>

      <div className="grid gap-6 md:grid-cols-2">
        <GlassCard strong className="space-y-4">
          <div className="flex items-center gap-2 text-[#071F49]">
            <FileBadge2 className="h-5 w-5" />
            <h2 className="text-lg font-bold">السيرة الذاتية العربية (Arabic CV PDF)</h2>
          </div>

          <FileUploader
            folder="cv"
            accept=".pdf"
            label="رفع ملف السيرة الذاتية العربية (PDF)"
            onUploaded={(att) => {
              const updated = { ...profile, cvUrlAr: att.downloadUrl, cvPublishedAr: true };
              setProfile(updated);
              saveCv(updated);
            }}
          />

          <label className="flex items-center gap-2 text-sm font-semibold text-[#071F49] cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(profile.cvPublishedAr)}
              onChange={(e) => setProfile({ ...profile, cvPublishedAr: e.target.checked })}
              className="h-4 w-4 accent-[#071F49]"
            />
            <span>{locale === "ar" ? "تفعيل التحميل للجمهور" : "Enable public download"}</span>
          </label>

          {profile.cvUrlAr && (
            <a
              href={profile.cvUrlAr}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#071F49] underline"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>{locale === "ar" ? "معاينة النسخة العربية" : "Preview Arabic CV"}</span>
            </a>
          )}
        </GlassCard>

        <GlassCard strong className="space-y-4">
          <div className="flex items-center gap-2 text-[#071F49]">
            <FileBadge2 className="h-5 w-5" />
            <h2 className="text-lg font-bold">English CV (PDF)</h2>
          </div>

          <FileUploader
            folder="cv"
            accept=".pdf"
            label="Upload English CV (PDF)"
            onUploaded={(att) => {
              const updated = { ...profile, cvUrlEn: att.downloadUrl, cvPublishedEn: true };
              setProfile(updated);
              saveCv(updated);
            }}
          />

          <label className="flex items-center gap-2 text-sm font-semibold text-[#071F49] cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(profile.cvPublishedEn)}
              onChange={(e) => setProfile({ ...profile, cvPublishedEn: e.target.checked })}
              className="h-4 w-4 accent-[#071F49]"
            />
            <span>{locale === "ar" ? "تفعيل التحميل للجمهور" : "Enable public download"}</span>
          </label>

          {profile.cvUrlEn && (
            <a
              href={profile.cvUrlEn}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#071F49] underline"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>{locale === "ar" ? "معاينة النسخة الإنجليزية" : "Preview English CV"}</span>
            </a>
          )}
        </GlassCard>
      </div>

      <Button onClick={() => saveCv()} loading={saving}>
        <Save className="h-4 w-4" />
        <span>{dict.common.save}</span>
      </Button>
    </div>
  );
}
