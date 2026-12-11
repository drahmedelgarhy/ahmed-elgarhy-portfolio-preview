import React from "react";

export function PersonStructuredData() {
  const personSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://ahmedelgarhy.com/#person",
        name: "Ahmed Elgarhy",
        alternateName: "أحمد الجارحي",
        url: "https://ahmedelgarhy.com",
        image: "https://ahmedelgarhy.com/images/ahmed-portrait-standing.jpg",
        jobTitle: "Marketing Director, Full-Stack Software Engineer, UI/UX Designer & Certified Trainer",
        description:
          "Strategic Marketing Leader, Business Development Executive, Full-Stack Engineer, UI/UX Designer, Certified Life Coach & TOT Trainer with 15 years of multidisciplinary experience.",
        knowsAbout: [
          "Marketing Management",
          "Digital Marketing",
          "Real Estate Marketing",
          "Media Buying",
          "Business Development",
          "Team Leadership",
          "Software Development",
          "Next.js",
          "TypeScript",
          "Firebase",
          "UI/UX Design",
          "Graphic Design",
          "Photography",
          "Video Production",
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
        name: "Ahmed Elgarhy — Digital Ecosystem & Advisory",
        url: "https://ahmedelgarhy.com",
        logo: "https://ahmedelgarhy.com/brand/ae-infinity.png",
        founder: {
          "@id": "https://ahmedelgarhy.com/#person",
        },
        serviceType: [
          "Marketing Management",
          "Real Estate Marketing",
          "Media Buying",
          "Software Development",
          "UI/UX & Brand Design",
          "Corporate Training & Coaching",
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
