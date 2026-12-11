"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { BookOpen, Clock } from "lucide-react";
import { useLocale } from "@/i18n/LocaleContext";
import { getPublishedArticles } from "@/lib/firebase/firestore-service";
import type { ArticleItem } from "@/types/ecosystem";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { GlassCard } from "@/components/ui/GlassCard";
import { formatFirestoreDate } from "@/lib/utils";

export function ArticleDetailClient({ slug }: { slug: string }) {
  const { locale, dict, tText } = useLocale();
  const [article, setArticle] = useState<ArticleItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPublishedArticles()
      .then((list) => setArticle(list.find((a) => a.slug === slug) || null))
      .catch(() => undefined)
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16">
        <div className="h-64 animate-pulse rounded-3xl bg-white/80" />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <EmptyState
          icon={<BookOpen className="h-6 w-6" />}
          title={locale === "ar" ? "المقال غير متوفر" : "Article Not Found"}
          description={dict.home.articlesEmptyBody}
          action={
            <Link href="/articles">
              <Button>{dict.nav.articles}</Button>
            </Link>
          }
        />
      </div>
    );
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: tText(article.title),
    description: tText(article.excerpt),
    author: {
      "@type": "Person",
      name: "Ahmed Elgarhy",
    },
    datePublished: article.publishedAt || "",
    image: article.coverImage || "https://ahmedelgarhy.com/images/ahmed-portrait-executive.jpg",
  };

  return (
    <article className="mx-auto max-w-4xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <Link
        href="/articles"
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#6682AA] hover:text-[#071F49]"
      >
        <span>{dict.common.back}</span>
        <span>/ {dict.nav.articles}</span>
      </Link>

      <GlassCard strong className="space-y-6 p-6 sm:p-10">
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant="blue">
            {dict.articleCategories[article.category] || article.category}
          </Badge>
          <span className="inline-flex items-center gap-1 text-xs text-[#6682AA]">
            <Clock className="h-3.5 w-3.5" />
            {article.readingTimeMinutes || 4} {locale === "ar" ? "دقائق" : "min read"}
          </span>
          <span className="text-xs text-[#6682AA]">
            {formatFirestoreDate(article.publishedAt || article.createdAt, locale)}
          </span>
        </div>

        <h1 className="text-2xl font-extrabold leading-snug text-[#071F49] sm:text-4xl">
          {tText(article.title)}
        </h1>

        <p className="text-base font-medium leading-relaxed text-[#0A2858]/85">
          {tText(article.excerpt)}
        </p>

        {article.coverImage && (
          <img
            src={article.coverImage}
            alt={tText(article.title)}
            className="w-full max-h-[460px] rounded-2xl object-cover"
          />
        )}

        <div className="prose max-w-none whitespace-pre-line border-t border-[#DCE2EA] pt-6 text-base leading-8 text-[#17243A]">
          {tText(article.content)}
        </div>

        {article.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 border-t border-[#DCE2EA] pt-4">
            {article.tags.map((tag) => (
              <Badge key={tag} variant="silver">
                #{tag}
              </Badge>
            ))}
          </div>
        )}
      </GlassCard>
    </article>
  );
}
