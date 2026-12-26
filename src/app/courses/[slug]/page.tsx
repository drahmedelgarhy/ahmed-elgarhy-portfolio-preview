import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  COURSES_CATALOG,
  getCategoryById,
  getCourseBySlug,
  getRelatedCourses,
} from "@/data/courses";
import { CourseDetailClient } from "@/components/courses/CourseDetailClient";

export function generateStaticParams() {
  return COURSES_CATALOG.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) return {};

  const canonicalUrl = `https://ahmedelgarhy.com/courses/${course.slug}`;

  return {
    title: course.seoTitle.ar,
    description: course.metaDescription.ar,
    keywords: course.keywords,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: "article",
      locale: "ar_EG",
      alternateLocale: ["ar_SA", "ar_AE", "ar_QA", "ar_KW", "en_US"],
      url: canonicalUrl,
      title: course.seoTitle.ar,
      description: course.metaDescription.ar,
      images: [
        {
          url: course.iconSrc,
          width: 512,
          height: 512,
          alt: course.title.ar,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: course.seoTitle.ar,
      description: course.metaDescription.ar,
      images: [course.iconSrc],
    },
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) notFound();

  const category = getCategoryById(course.categoryId);
  const relatedCourses = getRelatedCourses(course.slug, 3);
  const pageUrl = `https://ahmedelgarhy.com/courses/${course.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        "@id": `${pageUrl}#course`,
        name: course.title.ar,
        alternateName: course.title.en,
        description: course.metaDescription.ar,
        abstract: course.aeoDirectAnswer.ar,
        url: pageUrl,
        inLanguage: ["ar", "en"],
        educationalLevel: course.level.en,
        timeRequired: course.totalDurationIso,
        isAccessibleForFree: true,
        teaches: course.teaches.map((t) => t.ar),
        provider: {
          "@type": "Person",
          "@id": "https://ahmedelgarhy.com/#person",
          name: "Ahmed Elgarhy",
          url: "https://ahmedelgarhy.com",
        },
        about: category ? category.title.ar : undefined,
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: "online",
          courseWorkload: course.totalDurationIso,
          instructor: { "@id": "https://ahmedelgarhy.com/#person" },
        },
        offers: [
          {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
            category: "Free App Edition",
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            price: "0.99",
            priceCurrency: "USD",
            category: "VIP Ad-Free Monthly Pass",
            availability: "https://schema.org/InStock",
          },
        ],
        areaServed: [
          { "@type": "Country", name: "Egypt" },
          { "@type": "Country", name: "Saudi Arabia" },
          { "@type": "Country", name: "United Arab Emirates" },
          { "@type": "Country", name: "Qatar" },
          { "@type": "Country", name: "Kuwait" },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: course.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question.ar,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer.ar,
          },
        })),
      },
      {
        "@type": "ItemList",
        "@id": `${pageUrl}#lessons`,
        name: `${course.shortTitle.ar} — المنهج`,
        numberOfItems: course.lessons.length,
        itemListElement: course.lessons.map((lesson, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: lesson.title.ar,
          url: `${pageUrl}#${lesson.slug}`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumbs`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "الرئيسية",
            item: "https://ahmedelgarhy.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "الكورسات",
            item: "https://ahmedelgarhy.com/courses",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: course.shortTitle.ar,
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CourseDetailClient course={course} relatedCourses={relatedCourses} />
    </>
  );
}
