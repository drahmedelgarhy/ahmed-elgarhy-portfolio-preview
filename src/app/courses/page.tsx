import React from "react";
import type { Metadata } from "next";
import { CoursesCatalogClient } from "@/components/courses/CoursesCatalogClient";
import { CATALOG_AEO_FAQS, COURSES_CATALOG } from "@/data/courses";

const coursesHubUrl = "https://ahmedelgarhy.com/courses";

export const metadata: Metadata = {
  title:
    "كورسات أحمد الجارحي — الذكاء الاصطناعي المجاني، البرمجة، المتاجر، التطبيقات والميديا باينج",
  description:
    "دليل كورسات أحمد الجارحي العملية في مصر والخليج: 4 أقسام و22 كورساً بروابط مستقلة مهيأة لمحركات البحث ومحركات الإجابة (SEO, GEO, AEO) تشمل الفيديو والموشن جرافيك الاحترافي، التصميم الجرافيكي وUI/UX، يوتيوب بدون وجه، Reels، المواقع والمتاجر، Micro-SaaS، الألعاب والتطبيقات، التسويق الإلكتروني الشامل، إعلانات ميتا وجوجل ويوتيوب وتيك توك وسناب شات، التسويق العقاري، SEO وGEO وAEO، التتبع Pixel وCAPI وGA4، السيرة الذاتية، الإنتاجية والمبيعات.",
  keywords: [
    "كورسات أحمد الجارحي",
    "كورس ذكاء اصطناعي مجاني",
    "كورس تسويق الكتروني شامل",
    "كورس اعلانات ميتا وجوجل وتيك توك",
    "كورس ميديا باينج",
    "كورس تصميم جرافيك و UI UX",
    "كورس موشن جرافيك بالذكاء الاصطناعي",
  ],
  alternates: { canonical: coursesHubUrl },
  openGraph: {
    type: "website",
    locale: "ar_EG",
    alternateLocale: ["ar_SA", "ar_AE", "ar_QA", "ar_KW", "en_US"],
    url: coursesHubUrl,
    title: "كورسات أحمد الجارحي — أقسام الكورسات العملية 2026",
    description:
      "22 كورساً متخصصاً عبر 4 أقسام: الذكاء الاصطناعي المجاني والفيديو والموشن والتصميم، المواقع والمتاجر والتطبيقات وSaaS، التسويق الإلكتروني وإعلانات ميتا وجوجل وتيك توك وسناب شات والعقارات، والأتمتة والكارير والمبيعات.",
    images: [
      {
        url: "/brand/ae-infinity.png",
        width: 512,
        height: 512,
        alt: "أكاديمية كورسات أحمد الجارحي",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "كورسات أحمد الجارحي — أقسام الكورسات العملية 2026",
    description:
      "اختر تخصصك واستعرض كل كورس في صفحته المستقلة المهيأة لمحركات البحث وAI Overviews.",
    images: ["/brand/ae-infinity.png"],
  },
};

export default function CoursesHubPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${coursesHubUrl}#collection`,
        name: "أكاديمية كورسات أحمد الجارحي",
        url: coursesHubUrl,
        description: metadata.description,
        inLanguage: ["ar", "en"],
        isPartOf: { "@id": "https://ahmedelgarhy.com/#website" },
        author: { "@id": "https://ahmedelgarhy.com/#person" },
      },
      {
        "@type": "ItemList",
        "@id": `${coursesHubUrl}#courses-list`,
        name: "قائمة كورسات أحمد الجارحي",
        numberOfItems: COURSES_CATALOG.length,
        itemListElement: COURSES_CATALOG.map((course, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "Course",
            name: course.title.ar,
            alternateName: course.title.en,
            description: course.metaDescription.ar,
            url: `${coursesHubUrl}/${course.slug}`,
            provider: {
              "@type": "Person",
              "@id": "https://ahmedelgarhy.com/#person",
              name: "Ahmed Elgarhy",
            },
          },
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${coursesHubUrl}#faq`,
        mainEntity: CATALOG_AEO_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question.ar,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer.ar,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${coursesHubUrl}#breadcrumbs`,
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
            item: coursesHubUrl,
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
      <CoursesCatalogClient />
    </>
  );
}
