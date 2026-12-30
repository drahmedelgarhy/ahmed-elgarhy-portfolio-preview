"use client";

import React, { useEffect, useState } from "react";
import { Bell, CheckCircle2, Megaphone, Send } from "lucide-react";
import { doc, getDoc } from "firebase/firestore";
import { useLocale } from "@/i18n/LocaleContext";
import { useAuth } from "@/lib/firebase/auth-context";
import { getFirebaseServices, hasFirebaseConfig } from "@/lib/firebase/client";
import { adminSaveDocument } from "@/lib/firebase/firestore-service";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { useToast } from "@/components/ui/ToastProvider";

interface BroadcastData {
  active: boolean;
  titleAr: string;
  titleEn: string;
  bodyAr: string;
  bodyEn: string;
  ctaPath: string;
  updatedAtIso?: string;
}

const DEFAULT_BROADCAST: BroadcastData = {
  active: true,
  titleAr: "أهلاً بك في تطبيق أحمد الجارحي",
  titleEn: "Welcome to Ahmed Elgarhy App",
  bodyAr: "الحلقة الأولى والثانية من كورس صناعة الفيديو والموشن جرافيك بالذكاء الاصطناعي متاحتان مجاناً الآن.",
  bodyEn: "Episodes 1 & 2 of the Free AI Video & Motion Graphics course are now available for free.",
  ctaPath: "/courses/free-ai-video-motion",
};

export default function AdminAnnouncementsPage() {
  const { locale } = useLocale();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [data, setData] = useState<BroadcastData>(DEFAULT_BROADCAST);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!hasFirebaseConfig()) return;
    const { db } = getFirebaseServices();
    getDoc(doc(db, "settings", "app_broadcast"))
      .then((snap) => {
        if (snap.exists()) {
          setData({ ...DEFAULT_BROADCAST, ...(snap.data() as Partial<BroadcastData>) });
        }
      })
      .catch(() => undefined);
  }, []);

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    try {
      const payload: BroadcastData = {
        ...data,
        updatedAtIso: new Date().toISOString(),
      };
      await adminSaveDocument(
        "settings",
        "app_broadcast",
        payload as unknown as Record<string, unknown>,
        { uid: user.uid, email: user.email || "" },
        `Published app announcement: ${data.titleAr}`
      );
      setData(payload);
      showToast(
        locale === "ar"
          ? "تم نشر الإشعار السحابي للتطبيق بنجاح."
          : "Live app announcement published successfully.",
        "success"
      );
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : "Failed to publish.", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#071F49]">
            {locale === "ar" ? "إشعارات وبث التطبيق" : "App Broadcast & Announcements"}
          </h1>
          <p className="text-xs text-[#6682AA]">
            {locale === "ar"
              ? "انشر إشعاراً فورياً يظهر لجميع مستخدمي تطبيق iOS وAndroid داخل مركز الإشعارات بدون الحاجة لتحديث المتجر."
              : "Publish instant in-app announcements for all iOS & Android users without an app store update."}
          </p>
        </div>
        <Badge variant={data.active ? "success" : "silver"}>
          <Megaphone className="me-1 h-3.5 w-3.5" />
          {data.active ? (locale === "ar" ? "مفعّل حالياً" : "Live") : (locale === "ar" ? "متوقف" : "Paused")}
        </Badge>
      </div>

      <GlassCard strong>
        <form onSubmit={handlePublish} className="space-y-4">
          <label className="flex items-center gap-2.5 text-sm font-bold text-[#071F49] cursor-pointer">
            <input
              type="checkbox"
              checked={data.active}
              onChange={(e) => setData((p) => ({ ...p, active: e.target.checked }))}
              className="h-4 w-4 accent-[#071F49]"
            />
            <span>{locale === "ar" ? "تفعيل عرض هذا الإشعار لمستخدمي التطبيق" : "Display this announcement live inside the app"}</span>
          </label>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-[#071F49]">
                {locale === "ar" ? "عنوان الإشعار (عربي)" : "Announcement Title (Arabic)"}
              </label>
              <input
                type="text"
                required
                value={data.titleAr}
                onChange={(e) => setData((p) => ({ ...p, titleAr: e.target.value }))}
                className="w-full rounded-xl border border-[#DCE2EA] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#071F49]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-[#071F49]">
                {locale === "ar" ? "عنوان الإشعار (إنجليزي)" : "Announcement Title (English)"}
              </label>
              <input
                type="text"
                dir="ltr"
                value={data.titleEn}
                onChange={(e) => setData((p) => ({ ...p, titleEn: e.target.value }))}
                className="w-full rounded-xl border border-[#DCE2EA] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#071F49]"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-[#071F49]">
                {locale === "ar" ? "نص الإشعار (عربي)" : "Message Body (Arabic)"}
              </label>
              <textarea
                rows={3}
                required
                value={data.bodyAr}
                onChange={(e) => setData((p) => ({ ...p, bodyAr: e.target.value }))}
                className="w-full rounded-xl border border-[#DCE2EA] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#071F49]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-[#071F49]">
                {locale === "ar" ? "نص الإشعار (إنجليزي)" : "Message Body (English)"}
              </label>
              <textarea
                rows={3}
                dir="ltr"
                value={data.bodyEn}
                onChange={(e) => setData((p) => ({ ...p, bodyEn: e.target.value }))}
                className="w-full rounded-xl border border-[#DCE2EA] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#071F49]"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE2EA] pt-4">
            <div className="flex items-center gap-2 text-xs text-[#6682AA]">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              <span>
                {data.updatedAtIso
                  ? `${locale === "ar" ? "آخر تحديث:" : "Last published:"} ${new Date(data.updatedAtIso).toLocaleString(locale === "ar" ? "ar-EG" : "en-US")}`
                  : locale === "ar"
                    ? "لم يُنشر إشعار مخصص بعد"
                    : "Using default announcement"}
              </span>
            </div>
            <Button type="submit" loading={saving}>
              <Send className="h-4 w-4" />
              <span>{locale === "ar" ? "نشر الإشعار للتطبيق الآن" : "Publish Live Announcement"}</span>
            </Button>
          </div>
        </form>
      </GlassCard>

      {/* Live Preview Card */}
      <GlassCard className="space-y-2">
        <p className="flex items-center gap-2 text-xs font-bold text-[#6682AA]">
          <Bell className="h-3.5 w-3.5 text-[#071F49]" />
          <span>{locale === "ar" ? "معاينة كيف يظهر داخل التطبيق:" : "In-App Preview:"}</span>
        </p>
        <div className="rounded-2xl border border-[#DCE4F0] bg-[#F7F9FC] p-4 space-y-1">
          <p className="text-sm font-bold text-[#071F49]">{locale === "ar" ? data.titleAr : data.titleEn}</p>
          <p className="text-xs text-[#4A6284]">{locale === "ar" ? data.bodyAr : data.bodyEn}</p>
        </div>
      </GlassCard>
    </div>
  );
}
