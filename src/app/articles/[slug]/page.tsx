import React from "react";
import { ArticleDetailClient } from "@/components/articles/ArticleDetailClient";

export function generateStaticParams() {
  return [{ slug: "_" }];
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ArticleDetailClient slug={slug} />;
}
