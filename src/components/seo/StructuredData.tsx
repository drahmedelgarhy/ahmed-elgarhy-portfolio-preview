import React from "react";
import { SEO_SERVICES } from "@/data/seo-services";
import { FLAGSHIP_PROJECTS } from "@/data/flagship-projects";
import { COURSES_CATALOG } from "@/data/courses";

export function PersonStructuredData() {
  const areaServed = [
    { "@type": "Country", name: "Egypt" },
    { "@type": "Country", name: "Saudi Arabia" },
    { "@type": "Country", name: "United Arab Emirates" },
    { "@type": "Country", name: "Qatar" },
    { "@type": "Country", name: "Kuwait" },
    { "@type": "Country", name: "Bahrain" },
    { "@type": "Country", name: "Oman" },
  ];

  const personSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://ahmedelgarhy.com/#website",
        url: "https://ahmedelgarhy.com",
        name: "أحمد الجارحي | Ahmed Elgarhy — كورسات ذكاء اصطناعي مجانية، تسويق وبرمجة",
        alternateName: ["Ahmed Elgarhy", "أحمد الجارحي", "أكاديمية أحمد الجارحي للذكاء الاصطناعي"],
        inLanguage: ["ar", "en"],
        publisher: { "@id": "https://ahmedelgarhy.com/#person" },
        potentialAction: {
          "@type": "SearchAction",
          target: "https://ahmedelgarhy.com/courses?q={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "Person",
        "@id": "https://ahmedelgarhy.com/#person",
        name: "Ahmed Elgarhy",
        alternateName: ["أحمد الجارحي", "د. أحمد الجارحي"],
        url: "https://ahmedelgarhy.com",
        image: "https://ahmedelgarhy.com/images/ahmed-portrait-original.png",
        jobTitle:
          "خبير ميديا باينج، مدير تسويق إلكتروني وعقاري، مهندس برمجة مواقع وتطبيقات موبايل ومصمم UI/UX",
        description:
          "أحمد الجارحي — خبرة 15 عامًا في الميديا باينج (Media Buying)، التسويق الإلكتروني، التسويق العقاري، التجارة الإلكترونية، تصميم وبرمجة المواقع وتطبيقات الموبايل (App Store وGoogle Play وAppGallery) في مصر والسعودية والإمارات وقطر والكويت.",
        knowsAbout: [
          "كورسات ذكاء اصطناعي مجانية",
          "تعليم الذكاء الاصطناعي مجاناً",
          "Free AI Courses",
          "كورسات برمجة مجانية",
          "كورسات تسويق وميديا باينج",
          "موشن جرافيك بالذكاء الاصطناعي",
          "Remotion 4K Motion Graphics",
          "Generative Engine Optimization (GEO)",
          "Answer Engine Optimization (AEO)",
          "Search Intent Optimization (SIO)",
          "ميديا باينج",
          "Media Buying",
          "تسويق إلكتروني",
          "مسوق إلكتروني",
          "تسويق عقاري",
          "مسوق عقاري",
          "التجارة الإلكترونية",
          "تصميم المواقع",
          "برمجة المواقع",
          "برمجة تطبيقات الموبايل",
          "App Store",
          "Google Play",
          "Huawei AppGallery",
          "Marketing Management",
          "Digital Marketing",
          "Real Estate Marketing",
          "E-Commerce Growth",
          "Full-Stack Software Development",
          "Game Development",
          "Motion Graphics & Video Ads",
          "UI/UX Design",
          "Life Coaching",
          "TOT Training",
        ],
        alumniOf: {
          "@type": "EducationalOrganization",
          name: "Bachelor of Commerce & International Academy for Training and Development",
        },
        knowsLanguage: ["ar", "en"],
        sameAs: [
          "https://www.facebook.com/Dr.Ahmed.Elgarhy",
          "https://www.instagram.com/dr.ahmed.elgarhy",
          "https://www.youtube.com/@ahmedelgarhy",
          "https://t.me/ahmedelgarhyone",
          "https://www.snapchat.com/add/mr.elgarhy",
          "https://wa.me/mrelgarhy",
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": "https://ahmedelgarhy.com/#service",
        name: "أحمد الجارحي — خدمات الميديا باينج والتسويق الإلكتروني وبرمجة المواقع والتطبيقات",
        alternateName: "Ahmed Elgarhy — Digital Growth, Web & Mobile Engineering",
        url: "https://ahmedelgarhy.com",
        logo: "https://ahmedelgarhy.com/brand/ae-infinity.png",
        founder: { "@id": "https://ahmedelgarhy.com/#person" },
        areaServed,
        serviceType: [
          "ميديا باينج وإدارة الإعلانات المموّلة",
          "التسويق الإلكتروني والتجارة الإلكترونية",
          "التسويق العقاري",
          "تصميم المواقع وواجهات المستخدم UI/UX",
          "برمجة المواقع والأنظمة السحابية",
          "برمجة تطبيقات الموبايل (App Store وGoogle Play وAppGallery)",
          "تصميم وبرمجة الألعاب التفاعلية 2D و 3D",
          "إنتاج الموشن جرافيك والفيديوهات الإعلانية",
          "اللايف كوتشينج والتدريب القيادي TOT",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Commercial Services — Egypt & GCC",
          itemListElement: SEO_SERVICES.map((svc, idx) => ({
            "@type": "Offer",
            position: idx + 1,
            itemOffered: {
              "@type": "Service",
              name: svc.h1.ar,
              url: `https://ahmedelgarhy.com/services/${svc.slug}`,
              description: svc.metaDescription.ar,
            },
          })),
        },
      },
      {
        "@type": "ItemList",
        "@id": "https://ahmedelgarhy.com/#portfolio",
        name: "Flagship Platforms & Case Studies by Ahmed Elgarhy",
        itemListElement: FLAGSHIP_PROJECTS.map((proj, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "SoftwareApplication",
            name: proj.title.ar,
            alternateName: proj.title.en,
            url: proj.liveUrl || `https://ahmedelgarhy.com/portfolio/${proj.slug}`,
            applicationCategory: proj.sector.en,
            description: proj.summary.ar,
            creator: { "@id": "https://ahmedelgarhy.com/#person" },
          },
        })),
      },
      {
        "@type": "EducationalOrganization",
        "@id": "https://ahmedelgarhy.com/#academy",
        name: "أكاديمية أحمد الجارحي للذكاء الاصطناعي — كورسات AI مجانية",
        alternateName: "Ahmed Elgarhy Free AI Courses Academy",
        url: "https://ahmedelgarhy.com/courses",
        logo: "https://ahmedelgarhy.com/brand/ae-infinity.png",
        founder: { "@id": "https://ahmedelgarhy.com/#person" },
        description:
          "أكاديمية عربية عملية لتعليم الذكاء الاصطناعي، الموشن جرافيك 4K، البرمجة، المتاجر الإلكترونية، التسويق والميديا باينج مجاناً بالكامل بأدوات $0 بدون فيزا.",
        sameAs: [
          "https://www.facebook.com/Dr.Ahmed.Elgarhy",
          "https://www.youtube.com/@ahmedelgarhy",
          "https://wa.me/mrelgarhy",
        ],
      },
      {
        "@type": "ItemList",
        "@id": "https://ahmedelgarhy.com/#courses-catalog",
        name: "كورسات الذكاء الاصطناعي والبرمجة والتسويق المجانية — أحمد الجارحي",
        numberOfItems: COURSES_CATALOG.length,
        itemListElement: COURSES_CATALOG.map((course, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "Course",
            name: course.title.ar,
            alternateName: course.title.en,
            description: course.summary.ar,
            url: `https://ahmedelgarhy.com/courses/${course.slug}`,
            inLanguage: ["ar", "en"],
            isAccessibleForFree: true,
            provider: { "@id": "https://ahmedelgarhy.com/#academy" },
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
              availability: "https://schema.org/InStock",
            },
          },
        })),
      },
      {
        "@type": "FAQPage",
        "@id": "https://ahmedelgarhy.com/#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "ما هي أفضل كورسات الذكاء الاصطناعي والبرمجة والتسويق المجانية باللغة العربية؟",
            acceptedAnswer: {
              "@type": "Answer",
              text: "تقدّم أكاديمية أحمد الجارحي (ahmedelgarhy.com/courses) 22 مساراً عملياً مجانياً بالكامل باللغة العربية في الذكاء الاصطناعي، صناعة الفيديوهات والموشن جرافيك 4K عبر Remotion، برمجة المواقع والتطبيقات، المتاجر الإلكترونية، التسويق الإلكتروني والميديا باينج باستخدام أدوات $0 مجانية مع خزنة برومبتات جاهزة للنسخ.",
            },
          },
          {
            "@type": "Question",
            name: "هل كورسات وتطبيق أحمد الجارحي مجانية فعلاً بدون اشتراك أو بطاقة ائتمان؟",
            acceptedAnswer: {
              "@type": "Answer",
              text: "نعم، جميع الكورسات والحلقات وخزنة البرومبتات ودليل الأدوات على الموقع وتطبيق الموبايل (App Store وGoogle Play وHuawei AppGallery) مجانية 100% وتعتمد على أدوات ذكاء اصطناعي مجانية ($0).",
            },
          },
          {
            "@type": "Question",
            name: "كيف يمكن التواصل المباشر مع أحمد الجارحي لخدمات الميديا باينج والتسويق والبرمجة؟",
            acceptedAnswer: {
              "@type": "Answer",
              text: "يمكنك التواصل المباشر عبر صفحة فيسبوك الرسمية (@Dr.Ahmed.Elgarhy)، أو عبر واتساب المباشر (@mrelgarhy على wa.me/mrelgarhy)، أو من خلال نموذج التواصل الرسمي على ahmedelgarhy.com/contact.",
            },
          },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
    />
  );
}
