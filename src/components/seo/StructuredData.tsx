import React from "react";
import { SEO_SERVICES } from "@/data/seo-services";
import { FLAGSHIP_PROJECTS } from "@/data/flagship-projects";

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
        name: "أحمد الجارحي | Ahmed Elgarhy",
        inLanguage: ["ar", "en"],
        publisher: { "@id": "https://ahmedelgarhy.com/#person" },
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
          "https://www.facebook.com/dr.ahmed.elgarhy",
          "https://www.instagram.com/dr.ahmed.elgarhy",
          "https://www.youtube.com/@ahmedelgarhy",
          "https://t.me/ahmedelgarhyone",
          "https://www.snapchat.com/add/mr.elgarhy",
          "https://wa.me/mr.elgarhy",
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
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
    />
  );
}
