"use client";

import React, { useEffect, useState } from "react";
import { Download, FileText, Save, Trash2 } from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { useAuth } from "@/lib/firebase/auth-context";
import {
  listClientAttachments,
  subscribeClientOpportunities,
} from "@/lib/firebase/firestore-service";
import type { AttachmentRecord, Locale, OpportunityItem } from "@/types/ecosystem";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FileUploader } from "@/components/ui/FileUploader";
import { GlassCard } from "@/components/ui/GlassCard";
import { useToast } from "@/components/ui/ToastProvider";

export default function PortalProfilePage() {
  const { locale, setLocale, dict } = useLocale();
  const { user, profile, updateOwnProfile, resendVerificationEmail } = useAuth();
  const { showToast } = useToast();

  const [displayName, setDisplayName] = useState(profile?.displayName || user?.displayName || "");
  const [phone, setPhone] = useState(profile?.phone || "");
  const [company, setCompany] = useState(profile?.company || "");
  const [jobTitle, setJobTitle] = useState(profile?.jobTitle || "");
  const [preferredLocale, setPreferredLocale] = useState<Locale>(profile?.preferredLocale || locale);
  const [attachments, setAttachments] = useState<AttachmentRecord[]>([]);
  const [opportunities, setOpportunities] = useState<OpportunityItem[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!profile) return;
    setDisplayName(profile.displayName || "");
    setPhone(profile.phone || "");
    setCompany(profile.company || "");
    setJobTitle(profile.jobTitle || "");
    setPreferredLocale(profile.preferredLocale || locale);
  }, [profile, locale]);

  useEffect(() => {
    if (!user) return;
    listClientAttachments(user.uid).then(setAttachments).catch(() => undefined);
    return subscribeClientOpportunities(user.uid, setOpportunities);
  }, [user]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateOwnProfile({ displayName, phone, company, jobTitle, preferredLocale });
      setLocale(preferredLocale);
      showToast(locale === "ar" ? "تم تحديث بيانات الحساب." : "Profile updated.", "success");
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : "Update failed.", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleExportData = () => {
    const data = {
      exportedAt: new Date().toISOString(),
      profile,
      opportunitiesCount: opportunities.length,
      opportunities,
      attachments,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ahmedelgarhy-portal-data-${user?.uid || "account"}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleRequestDeletion = async () => {
    try {
      await updateOwnProfile({ deletionRequested: true });
      showToast(
        locale === "ar"
          ? "تم تسجيل طلب حذف الحساب وسيتم مراجعته من الإدارة."
          : "Account deletion request recorded for processing.",
        "info"
      );
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : "Failed to submit request.", "error");
    }
  };

  return (
    <div className="space-y-6 pb-20 lg:pb-6">
      <div>
        <h1 className="text-2xl font-extrabold text-[#071F49]">{dict.portal.profile}</h1>
        <p className="text-sm text-[#6682AA]">{user?.email}</p>
      </div>

      <GlassCard strong className="p-6">
        <form onSubmit={handleSave} className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-bold text-[#071F49]">
              {dict.auth.fullName}
            </label>
            <input
              type="text"
              required
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#071F49]"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-[#071F49]">{dict.auth.phone}</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#071F49]"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-[#071F49]">
              {dict.auth.company}
            </label>
            <input
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="w-full rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#071F49]"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-[#071F49]">
              {locale === "ar" ? "المسمى الوظيفي" : "Job Title"}
            </label>
            <input
              type="text"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              className="w-full rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#071F49]"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-[#071F49]">
              {locale === "ar" ? "اللغة المفضلة" : "Preferred Language"}
            </label>
            <select
              value={preferredLocale}
              onChange={(e) => setPreferredLocale(e.target.value as Locale)}
              className="w-full rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#071F49]"
            >
              <option value="ar">العربية</option>
              <option value="en">English</option>
            </select>
          </div>

          <div className="flex items-end">
            <Button type="submit" loading={saving}>
              <Save className="h-4 w-4" />
              <span>{dict.common.save}</span>
            </Button>
          </div>
        </form>
      </GlassCard>

      <GlassCard className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-[#071F49]">
            {locale === "ar" ? "ملفاتي المرفوعة" : "My Uploaded Files"}
          </h2>
          <div className="w-full sm:w-64">
            <FileUploader
              folder="client-uploads"
              visibility="private"
              label={dict.common.uploadFile}
              onUploaded={(att) => setAttachments((prev) => [att, ...prev])}
            />
          </div>
        </div>

        {attachments.length === 0 ? (
          <p className="text-sm text-[#6682AA]">
            {locale === "ar" ? "لا توجد ملفات مرفوعة بعد." : "No uploaded files yet."}
          </p>
        ) : (
          <div className="space-y-2">
            {attachments.map((file) => (
              <div
                key={file.id}
                className="flex items-center justify-between rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              >
                <span className="flex items-center gap-2 truncate font-medium text-[#071F49]">
                  <FileText className="h-4 w-4 shrink-0 text-[#6682AA]" />
                  <span className="truncate">{file.name}</span>
                </span>
                <a
                  href={file.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#071F49] underline shrink-0"
                >
                  {dict.common.download}
                </a>
              </div>
            ))}
          </div>
        )}
      </GlassCard>

      <GlassCard className="space-y-4">
        <h2 className="text-lg font-bold text-[#071F49]">
          {locale === "ar" ? "إدارة الخصوصية والبيانات" : "Privacy & Data Controls"}
        </h2>
        <div className="flex flex-wrap gap-3">
          {!user?.emailVerified && (
            <Button
              variant="secondary"
              size="sm"
              onClick={() =>
                resendVerificationEmail()
                  .then(() => showToast("Verification sent.", "success"))
                  .catch((e) => showToast(String(e), "error"))
              }
            >
              {dict.auth.resendVerify}
            </Button>
          )}
          <Button variant="secondary" size="sm" onClick={handleExportData}>
            <Download className="h-4 w-4" />
            <span>{locale === "ar" ? "تصدير بياناتي (JSON)" : "Export My Data (JSON)"}</span>
          </Button>
          {profile?.deletionRequested ? (
            <Badge variant="warning">
              {locale === "ar"
                ? "تم تقديم طلب حذف الحساب"
                : "Account Deletion Request Submitted"}
            </Badge>
          ) : (
            <Button variant="danger" size="sm" onClick={handleRequestDeletion}>
              <Trash2 className="h-4 w-4" />
              <span>{locale === "ar" ? "طلب حذف الحساب" : "Request Account Deletion"}</span>
            </Button>
          )}
        </div>
      </GlassCard>
    </div>
  );
}
