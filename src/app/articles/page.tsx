"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { BookOpen, Clock, Search } from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { useAuth } from "@/lib/firebase/auth-context";
import { getPublishedArticles } from "@/lib/firebase/firestore-service";
import type { ArticleCategory, ArticleItem } from "@/types/ecosystem";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn, formatFirestoreDate } from "@/lib/utils";

const CATEGORIES: ("all" | ArticleCategory)[] = [
  "all",
  "marketing",
  "real-estate-marketing",
  "management",
  "technology",
  "programming",
  "design",
  "entrepreneurship",
];

export default function ArticlesPage() {
  const { locale, dict, tText } = useLocale();
  const { isAdmin } = useAuth();
  const [articles, setArticles] = useState<ArticleItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<"all" | ArticleCategory>("all");
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    getPublishedArticles()
      .then(setArticles)
      .catch(() => undefined)
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return articles.filter((a) => {
      if (selectedCategory !== "all" && a.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        a.title.ar.toLowerCase().includes(q) ||
        a.title.en.toLowerCase().includes(q) ||
        a.excerpt.ar.toLowerCase().includes(q) ||
        a.excerpt.en.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [articles, selectedCategory, searchText]);

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeader
          as="h1"
          eyebrow={dict.home.articlesEyebrow}
          title={dict.nav.articles}
          subtitle={
            locale === "ar"
              ? "مقالات متخصصة في التسويق، التسويق العقاري، الإدارة، التكنولوجيا، البرمجة، التصميم، وريادة الأعمال."
              : "Practical briefings on Marketing, Real Estate Growth, Management, Technology, Programming, Design, and Entrepreneurship."
          }
        />
        {isAdmin && (
          <Link href="/admin/cms">
            <Button size="sm">{locale === "ar" ? "كتابة مقال جديد" : "Publish Article"}</Button>
          </Link>
        )}
      </div>

      <GlassCard padding="sm" className="space-y-4">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 start-3.5 h-4 w-4 -translate-y-1/2 text-[#6682AA]" />
          <input
            type="search"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder={dict.common.search}
            className="w-full rounded-xl border border-[#DCE2EA] bg-white py-2.5 ps-10 pe-4 text-sm outline-none focus:border-[#071F49]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "min-h-9 rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer",
                selectedCategory === cat
                  ? "border-[#071F49] bg-[#071F49] text-white"
                  : "border-[#DCE2EA] bg-white/80 text-[#17243A] hover:border-[#6682AA]"
              )}
            >
              {dict.articleCategories[cat]}
            </button>
          ))}
        </div>
      </GlassCard>

      {loading ? (
        <div className="grid gap-6 md:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-64 animate-pulse rounded-2xl bg-white/75" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<BookOpen className="h-6 w-6" />}
          title={dict.home.articlesTitle}
          description={dict.home.articlesEmptyBody}
        />
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <Link key={article.id} href={`/articles/${article.slug}`}>
              <GlassCard interactive padding="none" className="flex h-full flex-col overflow-hidden">
                {article.coverImage && (
                  <img
                    src={article.coverImage}
                    alt={tText(article.title)}
                    className="aspect-video w-full object-cover"
                  />
                )}
                <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                  <div className="space-y-2.5">
                    <Badge variant="blue">
                      {dict.articleCategories[article.category] || article.category}
                    </Badge>
                    <h2 className="text-lg font-bold text-[#071F49]">{tText(article.title)}</h2>
                    <p className="text-sm text-[#17243A]/75 line-clamp-3">
                      {tText(article.excerpt)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#DCE2EA] pt-3 text-xs text-[#6682AA]">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {article.readingTimeMinutes || 4}{" "}
                      {locale === "ar" ? "دقائق" : "min read"}
                    </span>
                    <span>{formatFirestoreDate(article.publishedAt || article.createdAt, locale)}</span>
                  </div>
                </div>
              </GlassCard>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
