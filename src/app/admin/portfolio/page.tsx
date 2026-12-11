"use client";

import React, { useEffect, useState } from "react";
import { Plus, Save, Trash2 } from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { useAuth } from "@/lib/firebase/auth-context";
import {
  adminCreateDocument,
  adminDeleteDocument,
  adminListCollection,
  adminSaveDocument,
} from "@/lib/firebase/firestore-service";
import type { ProjectCategory, ProjectItem, PublishStatus } from "@/types/ecosystem";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FileUploader } from "@/components/ui/FileUploader";
import { GlassCard } from "@/components/ui/GlassCard";
import { useToast } from "@/components/ui/ToastProvider";
import { slugify } from "@/lib/utils";

const CATEGORIES: ProjectCategory[] = [
  "real-estate",
  "marketing-campaigns",
  "media-buying",
  "branding-graphic-design",
  "web-development",
  "mobile-applications",
  "ui-ux",
  "photography",
  "video-production",
  "ai-automation",
];

const emptyForm = (): Omit<ProjectItem, "id"> => ({
  slug: "",
  title: { ar: "", en: "" },
  category: "web-development",
  coverImage: "",
  galleryImages: [],
  videoUrl: "",
  summary: { ar: "", en: "" },
  challenge: { ar: "", en: "" },
  solution: { ar: "", en: "" },
  role: { ar: "", en: "" },
  technologies: [],
  results: { ar: [], en: [] },
  liveUrl: "",
  repoUrl: "",
  languageScope: "both",
  featured: false,
  order: 1,
  status: "draft",
});

export default function AdminPortfolioPage() {
  const { locale, dict, tText } = useLocale();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<ProjectItem, "id">>(emptyForm);
  const [techInput, setTechInput] = useState("");
  const [resultsArInput, setResultsArInput] = useState("");
  const [resultsEnInput, setResultsEnInput] = useState("");
  const [saving, setSaving] = useState(false);

  const reload = async () => {
    const list = await adminListCollection<ProjectItem>("projects", 100);
    setProjects(list.sort((a, b) => a.order - b.order));
  };

  useEffect(() => {
    reload().catch(() => undefined);
  }, []);

  const selectProject = (p: ProjectItem) => {
    setEditingId(p.id);
    setForm({
      slug: p.slug,
      title: p.title,
      category: p.category,
      coverImage: p.coverImage || "",
      galleryImages: p.galleryImages || [],
      videoUrl: p.videoUrl || "",
      summary: p.summary,
      challenge: p.challenge,
      solution: p.solution,
      role: p.role,
      technologies: p.technologies || [],
      results: p.results || { ar: [], en: [] },
      liveUrl: p.liveUrl || "",
      repoUrl: p.repoUrl || "",
      languageScope: p.languageScope || "both",
      featured: Boolean(p.featured),
      order: p.order || 1,
      status: p.status || "draft",
    });
    setTechInput((p.technologies || []).join(", "));
    setResultsArInput((p.results?.ar || []).join("\n"));
    setResultsEnInput((p.results?.en || []).join("\n"));
  };

  const resetNew = () => {
    setEditingId(null);
    setForm(emptyForm());
    setTechInput("");
    setResultsArInput("");
    setResultsEnInput("");
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    try {
      const slug = form.slug.trim() || slugify(form.title.en || form.title.ar || `project-${Date.now()}`);
      const payload: Record<string, unknown> = {
        slug,
        title: form.title,
        category: form.category,
        coverImage: form.coverImage,
        galleryImages: form.galleryImages,
        videoUrl: form.videoUrl || "",
        summary: form.summary,
        challenge: form.challenge,
        solution: form.solution,
        role: form.role,
        technologies: techInput.split(",").map((t) => t.trim()).filter(Boolean),
        results: {
          ar: resultsArInput.split("\n").map((s) => s.trim()).filter(Boolean),
          en: resultsEnInput.split("\n").map((s) => s.trim()).filter(Boolean),
        },
        liveUrl: form.liveUrl || "",
        repoUrl: form.repoUrl || "",
        languageScope: form.languageScope,
        featured: form.featured,
        order: Number(form.order) || 1,
        status: form.status,
      };

      const actor = { uid: user.uid, email: user.email || "" };
      if (editingId) {
        await adminSaveDocument("projects", editingId, payload, actor, `Updated project ${slug}`);
      } else {
        await adminCreateDocument("projects", payload, actor, `Created project ${slug}`);
      }
      showToast(locale === "ar" ? "تم حفظ المشروع." : "Project saved.", "success");
      resetNew();
      await reload();
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : "Failed to save project.", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (p: ProjectItem) => {
    if (!user) return;
    await adminDeleteDocument("projects", p.id, { uid: user.uid, email: user.email || "" }, `Deleted project ${p.slug}`);
    showToast(locale === "ar" ? "تم حذف المشروع." : "Project deleted.", "info");
    await reload();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold text-[#071F49]">{dict.admin.portfolio}</h1>
        <Button size="sm" variant="secondary" onClick={resetNew}>
          <Plus className="h-4 w-4" />
          <span>{locale === "ar" ? "مشروع جديد" : "New Project"}</span>
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <GlassCard className="space-y-3 lg:col-span-4">
          <h2 className="text-base font-bold text-[#071F49]">
            {locale === "ar" ? `المشروعات (${projects.length})` : `Projects (${projects.length})`}
          </h2>
          {projects.length === 0 ? (
            <p className="text-xs text-[#6682AA]">{dict.home.portfolioEmptyBody}</p>
          ) : (
            <div className="space-y-2">
              {projects.map((p) => (
                <div
                  key={p.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-[#DCE2EA] bg-white p-3"
                >
                  <button
                    type="button"
                    onClick={() => selectProject(p)}
                    className="min-w-0 flex-1 text-start cursor-pointer"
                  >
                    <p className="truncate text-sm font-bold text-[#071F49]">{tText(p.title)}</p>
                    <div className="mt-1 flex gap-1.5">
                      <Badge variant={p.status === "published" ? "success" : "warning"}>
                        {p.status}
                      </Badge>
                      <Badge variant="silver">#{p.order}</Badge>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(p)}
                    className="text-red-600 hover:text-red-800 cursor-pointer p-1"
                    aria-label="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </GlassCard>

        <GlassCard strong className="lg:col-span-8 p-6">
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                required
                value={form.title.ar}
                onChange={(e) => setForm({ ...form, title: { ...form.title, ar: e.target.value } })}
                placeholder="اسم المشروع (عربي)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#071F49]"
              />
              <input
                type="text"
                required
                value={form.title.en}
                onChange={(e) => setForm({ ...form, title: { ...form.title, en: e.target.value } })}
                placeholder="Project Title (English)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#071F49]"
              />
              <input
                type="text"
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                placeholder="Slug (e.g. real-estate-platform)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#071F49]"
              />
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value as ProjectCategory })}
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#071F49]"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {dict.projectCategories[c]}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <FileUploader
                folder="portfolio"
                accept="image/*"
                label={locale === "ar" ? "رفع صورة الغلاف" : "Upload Cover Image"}
                onUploaded={(att) => setForm({ ...form, coverImage: att.downloadUrl })}
              />
              <FileUploader
                folder="portfolio"
                accept="image/*,video/*"
                label={locale === "ar" ? "إضافة صورة للمعرض أو فيديو" : "Add Gallery Image / Video"}
                onUploaded={(att) =>
                  att.mimeType.startsWith("video/")
                    ? setForm({ ...form, videoUrl: att.downloadUrl })
                    : setForm({ ...form, galleryImages: [...form.galleryImages, att.downloadUrl] })
                }
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <textarea
                rows={2}
                value={form.summary.ar}
                onChange={(e) => setForm({ ...form, summary: { ...form.summary, ar: e.target.value } })}
                placeholder="الوصف المختصر (عربي)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#071F49]"
              />
              <textarea
                rows={2}
                value={form.summary.en}
                onChange={(e) => setForm({ ...form, summary: { ...form.summary, en: e.target.value } })}
                placeholder="Summary (English)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#071F49]"
              />
              <textarea
                rows={2}
                value={form.challenge.ar}
                onChange={(e) => setForm({ ...form, challenge: { ...form.challenge, ar: e.target.value } })}
                placeholder="التحدي والمشكلة (عربي)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#071F49]"
              />
              <textarea
                rows={2}
                value={form.challenge.en}
                onChange={(e) => setForm({ ...form, challenge: { ...form.challenge, en: e.target.value } })}
                placeholder="Challenge (English)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#071F49]"
              />
              <textarea
                rows={2}
                value={form.solution.ar}
                onChange={(e) => setForm({ ...form, solution: { ...form.solution, ar: e.target.value } })}
                placeholder="الحل والتنفيذ (عربي)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#071F49]"
              />
              <textarea
                rows={2}
                value={form.solution.en}
                onChange={(e) => setForm({ ...form, solution: { ...form.solution, en: e.target.value } })}
                placeholder="Solution (English)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#071F49]"
              />
              <input
                type="text"
                value={form.role.ar}
                onChange={(e) => setForm({ ...form, role: { ...form.role, ar: e.target.value } })}
                placeholder="دوري في المشروع (عربي)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#071F49]"
              />
              <input
                type="text"
                value={form.role.en}
                onChange={(e) => setForm({ ...form, role: { ...form.role, en: e.target.value } })}
                placeholder="My Role (English)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#071F49]"
              />
            </div>

            <input
              type="text"
              value={techInput}
              onChange={(e) => setTechInput(e.target.value)}
              placeholder="Technologies (comma separated: Next.js, Firebase, TypeScript)"
              className="w-full rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#071F49]"
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <textarea
                rows={2}
                value={resultsArInput}
                onChange={(e) => setResultsArInput(e.target.value)}
                placeholder="النتائج الفعلية (سطر لكل نتيجة)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#071F49]"
              />
              <textarea
                rows={2}
                value={resultsEnInput}
                onChange={(e) => setResultsEnInput(e.target.value)}
                placeholder="Actual Results (one per line)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#071F49]"
              />
              <input
                type="url"
                value={form.liveUrl}
                onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
                placeholder="Live Project URL (https://...)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#071F49]"
              />
              <input
                type="url"
                value={form.repoUrl}
                onChange={(e) => setForm({ ...form, repoUrl: e.target.value })}
                placeholder="Repository URL (https://...)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#071F49]"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <input
                type="number"
                min={1}
                value={form.order}
                onChange={(e) => setForm({ ...form, order: Number(e.target.value) || 1 })}
                placeholder="Display Order"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#071F49]"
              />
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value as PublishStatus })}
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#071F49]"
              >
                <option value="draft">{dict.common.draft}</option>
                <option value="published">{dict.common.published}</option>
              </select>
              <label className="flex items-center gap-2 rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm font-semibold text-[#071F49] cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                  className="h-4 w-4 accent-[#071F49]"
                />
                <span>{locale === "ar" ? "مشروع مميز" : "Featured"}</span>
              </label>
            </div>

            <Button type="submit" loading={saving}>
              <Save className="h-4 w-4" />
              <span>{dict.common.save}</span>
            </Button>
          </form>
        </GlassCard>
      </div>
    </div>
  );
}
