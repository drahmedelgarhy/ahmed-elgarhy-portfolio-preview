import type { Metadata } from "next";
import { ClinicDemoClient } from "@/components/demo/ClinicDemoClient";

export const metadata: Metadata = {
  title: "عيادة نخبة للأسنان والتجميل | نموذج تطبيقي حي — كورس برمجة المواقع بالذكاء الاصطناعي",
  description:
    "نموذج موقع عيادة أسنان وتجميل احترافي بنظام حجز مواعيد فوري وتصميم متجاوب للوضع الداكن والفاتح — تم بناؤه خطوة بخطوة في كورس برمجة المواقع بالذكاء الاصطناعي المجاني لأحمد الجارحي.",
  alternates: { canonical: "https://ahmedelgarhy.com/demo/clinic" },
};

const CLINIC_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: "عيادة نخبة للأسنان والتجميل — Nukhba Dental & Aesthetic Clinic",
  url: "https://ahmedelgarhy.com/demo/clinic",
  description:
    "مركز متكامل لزراعة الأسنان، ابتسامة هوليود الرقمية 3D، التقويم الشفاف، وتجميل البشرة بأحدث الأجهزة العالمية وحجز فوري أونلاين.",
  medicalSpecialty: ["Dentistry", "CosmeticDentistry", "Dermatology"],
  priceRange: "$$",
  openingHours: "Sa-Th 10:00-22:00",
};

export default function ClinicDemoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(CLINIC_JSON_LD) }}
      />
      <ClinicDemoClient />
    </>
  );
}
