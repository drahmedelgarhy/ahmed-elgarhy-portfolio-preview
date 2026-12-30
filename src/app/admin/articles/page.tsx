"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ExternalLink, FileText, Pencil, Plus, Save, Search, Trash2 } from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { useAuth } from "@/lib/firebase/auth-context";
import {
  adminCreateDocument,
  adminDeleteDocument,
  adminListCollection,
  adminSaveDocument,
} from "@/lib/firebase/firestore-service";
import type { ArticleCategory, ArticleItem, PublishStatus } from "@/types/ecosystem";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { useToast } from "@/components/ui/ToastProvider";

const CATEGORIES: Array<{ value: ArticleCategory; ar: string; en: string }> = [
  { value: "marketing", ar: "التسويق الرقمي والميديا باينج", en: "Digital Marketing & Media Buying" },
  { value: "real-estate-marketing", ar: "التسويق العقاري", en: "Real Estate Marketing" },
  { value: "technology", ar: "الذكاء الاصطناعي والبرمجة", en: "AI & Technology" },
  { value: "management", ar: "الإدارة والنمو التجاري", en: "Management & Growth" },
];

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}

export default function AdminArticlesPage() {
  const { locale } = useLocale();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [articles, setArticles] = useState<ArticleItem[]>([]);
  const [search, setSearch] = useState("");
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [titleAr, setTitleAr] = useState("");
  const [titleEn, setTitleEn] = useState("");
  const [slug, setSlug] = useState("");
  const [category, setCategory] = useState<ArticleCategory>("technology");
  const [status, setStatus] = useState<PublishStatus>("published");
  const [readingTime, setReadingTime] = useState(5);
  const [coverImage, setCoverImage] = useState("");
  const [tagsText, setTagsText] = useState("");
  const [excerptAr, setExcerptAr] = useState("");
  const [excerptEn, setExcerptEn] = useState("");
  const [contentAr, setContentAr] = useState("");
  const [contentEn, setContentEn] = useState("");

  const reload = async () => {
    const list = await adminListCollection<ArticleItem>("articles", 200);
    setArticles(list);
  };

  useEffect(() => {
    reload().catch(() => undefined);
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setTitleAr("");
    setTitleEn("");
    setSlug("");
    setCategory("technology");
    setStatus("published");
    setReadingTime(5);
    setCoverImage("");
    setTagsText("");
    setExcerptAr("");
    setExcerptEn("");
    setContentAr("");
    setContentEn("");
  };

  const startEdit = (a: ArticleItem) => {
    setEditingId(a.id);
    setTitleAr(a.title?.ar || "");
    setTitleEn(a.title?.en || "");
    setSlug(a.slug || "");
    setCategory(a.category || "technology");
    setStatus(a.status || "published");
    setReadingTime(a.readingTimeMinutes || 5);
    setCoverImage(a.coverImage || "");
    setTagsText((a.tags || []).join(", "));
    setExcerptAr(a.excerpt?.ar || "");
    setExcerptEn(a.excerpt?.en || "");
    setContentAr(a.content?.ar || "");
    setContentEn(a.content?.en || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !titleAr.trim()) return;
    setSaving(true);
    try {
      const actor = { uid: user.uid, email: user.email || "" };
      const finalSlug = slug.trim() || slugify(titleEn || titleAr) || `article-${Date.now()}`;
      const tags = tagsText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);

      const payload: Record<string, unknown> = {
        slug: finalSlug,
        title: { ar: titleAr.trim(), en: titleEn.trim() || titleAr.trim() },
        excerpt: { ar: excerptAr.trim(), en: excerptEn.trim() || excerptAr.trim() },
        content: { ar: contentAr.trim(), en: contentEn.trim() || contentAr.trim() },
        category,
        tags,
        coverImage: coverImage.trim(),
        readingTimeMinutes: Math.max(1, Number(readingTime) || 5),
        status,
        publishedAt: new Date().toISOString().slice(0, 10),
      };

      if (editingId) {
        await adminSaveDocument("articles", editingId, payload, actor, `Updated article ${finalSlug}`);
      } else {
        await adminCreateDocument("articles", payload, actor, `Published article ${finalSlug}`);
      }
      showToast(locale === "ar" ? "تم حفظ المقال بنجاح." : "Article saved successfully.", "success");
      resetForm();
      await reload();
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : "Failed to save article.", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (a: ArticleItem) => {
    if (!user) return;
    await adminDeleteDocument(
      "articles",
      a.id,
      { uid: user.uid, email: user.email || "" },
      `Deleted article ${a.slug}`
    );
    showToast(locale === "ar" ? "تم حذف المقال." : "Article deleted.", "success");
    await reload();
  };

  const q = search.trim().toLowerCase();
  const filtered = articles.filter(
    (a) =>
      !q ||
      (a.title?.ar || "").toLowerCase().includes(q) ||
      (a.title?.en || "").toLowerCase().includes(q) ||
      (a.slug || "").toLowerCase().includes(q)
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#071F49]">
            {locale === "ar" ? "إدارة المقالات والمدونة" : "Articles & Blog Manager"}
          </h1>
          <p className="text-xs text-[#6682AA]">
            {locale === "ar"
              ? `انشر مقالات متوافقة مع SEO على ahmedelgarhy.com/articles (${articles.length} مقال)`
              : `Publish bilingual SEO articles to ahmedelgarhy.com/articles (${articles.length} total)`}
          </p>
        </div>
        {editingId && (
          <Button size="sm" variant="secondary" onClick={resetForm}>
            <Plus className="h-4 w-4" />
            <span>{locale === "ar" ? "مقال جديد" : "New Article"}</span>
          </Button>
        )}
      </div>

      <GlassCard strong>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-[#071F49]">
                {locale === "ar" ? "عنوان المقال (عربي) *" : "Title (Arabic) *"}
              </label>
              <input
                type="text"
                required
                value={titleAr}
                onChange={(e) => setTitleAr(e.target.value)}
                placeholder="مثال: كيف تبني موقعاً مجانياً بالذكاء الاصطناعي"
                className="w-full rounded-xl border border-[#DCE2EA] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#071F49]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-[#071F49]">
                {locale === "ar" ? "عنوان المقال (إنجليزي)" : "Title (English)"}
              </label>
              <input
                type="text"
                dir="ltr"
                value={titleEn}
                onChange={(e) => {
                  setTitleEn(e.target.value);
                  if (!editingId && !slug) setSlug(slugify(e.target.value));
                }}
                placeholder="How to build a free AI website"
                className="w-full rounded-xl border border-[#DCE2EA] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#071F49]"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-4">
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-bold text-[#071F49]">Slug (URL)</label>
              <input
                type="text"
                dir="ltr"
                value={slug}
                onChange={(e) => setSlug(slugify(e.target.value))}
                placeholder="free-ai-website-guide"
                className="w-full rounded-xl border border-[#DCE2EA] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#071F49]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-[#071F49]">
                {locale === "ar" ? "التصنيف" : "Category"}
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ArticleCategory)}
                className="w-full rounded-xl border border-[#DCE2EA] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#071F49]"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.value} value={c.value}>
                    {locale === "ar" ? c.ar : c.en}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-[#071F49]">
                {locale === "ar" ? "الحالة" : "Status"}
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as PublishStatus)}
                className="w-full rounded-xl border border-[#DCE2EA] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#071F49]"
              >
                <option value="published">{locale === "ar" ? "منشور" : "Published"}</option>
                <option value="draft">{locale === "ar" ? "مسودة" : "Draft"}</option>
              </select>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-bold text-[#071F49]">
                {locale === "ar" ? "الوسوم (مفصولة بفاصلة)" : "Tags (comma separated)"}
              </label>
              <input
                type="text"
                value={tagsText}
                onChange={(e) => setTagsText(e.target.value)}
                placeholder="AI, Remotion, Next.js, Marketing"
                className="w-full rounded-xl border border-[#DCE2EA] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#071F49]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-[#071F49]">
                {locale === "ar" ? "وقت القراءة (دقائق)" : "Reading Time (min)"}
              </label>
              <input
                type="number"
                min={1}
                max={60}
                value={readingTime}
                onChange={(e) => setReadingTime(Number(e.target.value))}
                className="w-full rounded-xl border border-[#DCE2EA] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#071F49]"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-[#071F49]">
              {locale === "ar" ? "رابط صورة الغلاف (اختياري)" : "Cover Image URL (optional)"}
            </label>
            <input
              type="url"
              dir="ltr"
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
              placeholder="https://media.ahmedelgarhy.com/..."
              className="w-full rounded-xl border border-[#DCE2EA] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#071F49]"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-[#071F49]">
                {locale === "ar" ? "ملخص قصير (عربي)" : "Excerpt (Arabic)"}
              </label>
              <textarea
                rows={2}
                value={excerptAr}
                onChange={(e) => setExcerptAr(e.target.value)}
                className="w-full rounded-xl border border-[#DCE2EA] bg-white px-3.5 py-2 text-sm outline-none focus:border-[#071F49]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-[#071F49]">
                {locale === "ar" ? "ملخص قصير (إنجليزي)" : "Excerpt (English)"}
              </label>
              <textarea
                rows={2}
                dir="ltr"
                value={excerptEn}
                onChange={(e) => setExcerptEn(e.target.value)}
                className="w-full rounded-xl border border-[#DCE2EA] bg-white px-3.5 py-2 text-sm outline-none focus:border-[#071F49]"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-[#071F49]">
                {locale === "ar" ? "محتوى المقال (عربي) *" : "Content (Arabic) *"}
              </label>
              <textarea
                rows={6}
                required
                value={contentAr}
                onChange={(e) => setContentAr(e.target.value)}
                className="w-full rounded-xl border border-[#DCE2EA] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#071F49]"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-[#071F49]">
                {locale === "ar" ? "محتوى المقال (إنجليزي)" : "Content (English)"}
              </label>
              <textarea
                rows={6}
                dir="ltr"
                value={contentEn}
                onChange={(e) => setContentEn(e.target.value)}
                className="w-full rounded-xl border border-[#DCE2EA] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#071F49]"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2">
            {editingId && (
              <Button type="button" variant="secondary" onClick={resetForm}>
                {locale === "ar" ? "إلغاء التعديل" : "Cancel"}
              </Button>
            )}
            <Button type="submit" loading={saving}>
              <Save className="h-4 w-4" />
              <span>{editingId ? (locale === "ar" ? "تحديث المقال" : "Update Article") : (locale === "ar" ? "نشر المقال" : "Publish Article")}</span>
            </Button>
          </div>
        </form>
      </GlassCard>

      <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#6682AA]" />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={locale === "ar" ? "ابحث في المقالات..." : "Search articles..."}
          className="w-full rounded-xl border border-[#DCE2EA] bg-white py-2.5 ps-10 pe-4 text-sm outline-none focus:border-[#071F49]"
        />
      </div>

      <div className="space-y-3">
        {filtered.length === 0 ? (
          <GlassCard className="py-10 text-center text-sm text-[#6682AA]">
            <FileText className="mx-auto mb-2 h-6 w-6 opacity-50" />
            {locale === "ar" ? "لا توجد مقالات منشورة بعد. اكتب أول مقال بالأعلى." : "No articles published yet."}
          </GlassCard>
        ) : (
          filtered.map((a) => (
            <GlassCard key={a.id} strong className="flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={a.status === "published" ? "success" : "silver"}>{a.status}</Badge>
                  <Badge variant="blue">{a.category}</Badge>
                  <h3 className="font-bold text-[#071F49]">{locale === "ar" ? a.title?.ar : a.title?.en}</h3>
                </div>
                <p className="text-xs text-[#6682AA]">
                  /articles/{a.slug} • {a.readingTimeMinutes || 5} {locale === "ar" ? "دقائق قراءة" : "min read"}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  href={`/articles/${a.slug}`}
                  target="_blank"
                  className="inline-flex items-center gap-1 rounded-xl border border-[#DCE2EA] bg-white px-2.5 py-1.5 text-xs font-bold text-[#071F49] hover:bg-[#F7F8FA]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>{locale === "ar" ? "عرض" : "View"}</span>
                </Link>
                <Button size="sm" variant="secondary" onClick={() => startEdit(a)}>
                  <Pencil className="h-3.5 w-3.5" />
                </Button>
                <button
                  type="button"
                  onClick={() => handleDelete(a)}
                  aria-label="Delete article"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-xl border border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </GlassCard>
          ))
        )}
      </div>
    </div>
  );
}
