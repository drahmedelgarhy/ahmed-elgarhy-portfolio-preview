import React from "react";
import { ProjectDetailClient } from "@/components/portfolio/ProjectDetailClient";

export function generateStaticParams() {
  return [{ slug: "_" }];
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ProjectDetailClient slug={slug} />;
}
