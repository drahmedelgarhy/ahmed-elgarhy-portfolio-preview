import type { Metadata, Viewport } from "next";
import { Alexandria, Cairo, Inter } from "next/font/google";
import { EcosystemProviders } from "@/components/providers/EcosystemProviders";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { PersonStructuredData } from "@/components/seo/StructuredData";
import { withBasePath } from "@/lib/base-path";
import "./globals.css";

const alexandria = Alexandria({
  subsets: ["arabic", "latin"],
  weight: ["700", "800", "900"],
  variable: "--font-arabic-display",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-cairo",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#071F49",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://ahmedelgarhy.com"),
  title: {
    default:
      "أحمد الجارحي | خبير ميديا باينج، تسويق إلكتروني وعقاري، تصميم وبرمجة المواقع والتطبيقات",
    template: "%s | أحمد الجارحي — Ahmed Elgarhy",
  },
  description:
    "أحمد الجارحي — خبرة 15 عامًا في الميديا باينج (Media Buying)، التسويق الإلكتروني والتجارة الإلكترونية، التسويق العقاري، تصميم وبرمجة المواقع وتطبيقات الموبايل (App Store وGoogle Play وAppGallery) في مصر والسعودية والإمارات وقطر والكويت.",
  keywords: [
    "أحمد الجارحي",
    "Ahmed Elgarhy",
    "ميديا باينج",
    "خبير ميديا باينج",
    "تسويق الكتروني",
    "مسوق الكتروني",
    "تسويق عقاري",
    "مسوق عقاري",
    "التجارة الالكترونية",
    "تصميم المواقع",
    "برمجة المواقع",
    "برمجة تطبيقات",
    "برمجة تطبيق App Store و Google Play و AppGallery",
    "ميديا باينج مصر والسعودية والإمارات وقطر والكويت",
    "Media Buying",
    "Full-Stack Engineer",
    "UI/UX Designer",
    "Certified Life Coach",
    "Certified TOT Trainer",
  ],
  authors: [{ name: "Ahmed Elgarhy", url: "https://ahmedelgarhy.com" }],
  alternates: {
    canonical: "https://ahmedelgarhy.com",
  },
  openGraph: {
    type: "website",
    locale: "ar_EG",
    alternateLocale: ["ar_SA", "ar_AE", "ar_QA", "ar_KW", "en_US"],
    url: "https://ahmedelgarhy.com",
    siteName: "Ahmed Elgarhy | أحمد الجارحي",
    title:
      "أحمد الجارحي | خبير ميديا باينج، تسويق إلكتروني وعقاري، تصميم وبرمجة المواقع والتطبيقات",
    description:
      "خدمات الميديا باينج، التسويق الإلكتروني والتجارة الإلكترونية، التسويق العقاري، وتصميم وبرمجة المواقع وتطبيقات App Store وGoogle Play وAppGallery في مصر والسعودية والإمارات وقطر والكويت.",
    images: [
      {
        url: withBasePath("/images/ahmed-portrait-executive.jpg"),
        width: 1024,
        height: 682,
        alt: "Ahmed Elgarhy — خبير ميديا باينج وتسويق إلكتروني وبرمجة مواقع وتطبيقات",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "أحمد الجارحي | ميديا باينج، تسويق إلكتروني، برمجة المواقع والتطبيقات",
    description:
      "خبرة 15 عامًا في الميديا باينج، التسويق العقاري والتجارة الإلكترونية، وتصميم وبرمجة المواقع وتطبيقات App Store وGoogle Play وAppGallery في مصر والخليج.",
    images: [withBasePath("/images/ahmed-portrait-executive.jpg")],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Ahmed Elgarhy",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      data-scroll-behavior="smooth"
      className={`${alexandria.variable} ${cairo.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col pearl-grid-bg text-[#17243A] selection:bg-[#071F49] selection:text-white">
        <PersonStructuredData />
        <EcosystemProviders>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <MobileBottomNav />
        </EcosystemProviders>
      </body>
    </html>
  );
}
