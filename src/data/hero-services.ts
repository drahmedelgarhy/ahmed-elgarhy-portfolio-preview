import { withBasePath } from "@/lib/base-path";

export type HeroServiceId =
  | "software"
  | "design"
  | "media-buying"
  | "marketing"
  | "coaching"
  | "ai";

export interface UpgradedHeroService {
  id: HeroServiceId;
  iconSrc: string;
  shortLabel: { ar: string; en: string };
  hoverTeaser: { ar: string; en: string };
  tag: { ar: string; en: string };
  title: { ar: string; en: string };
  subtitle: { ar: string; en: string };
  metricBadge: { ar: string; en: string };
  ctaLabel: { ar: string; en: string };
  ctaHref: string;
  detailsHref: string;
  orbitDesktop: { side: "left" | "right"; insetX: string; top: string; delay: number };
  orbitMobile: { side: "left" | "right"; row: 0 | 1 | 2 };
}

export const UPGRADED_HERO_SERVICES: UpgradedHeroService[] = [
  {
    id: "software",
    iconSrc: withBasePath("/brand/hero-icons/software.png"),
    shortLabel: { ar: "برمجة المواقع", en: "Web & Systems" },
    hoverTeaser: {
      ar: "اضغط لتجربة الموقع ولوحة التحكم الحية",
      en: "Click for Live Site & Admin Panel",
    },
    tag: { ar: "Full-Stack • Next.js & Cloud", en: "Full-Stack • Next.js & Cloud" },
    title: {
      ar: "برمجة المواقع والأنظمة والتطبيقات",
      en: "Web, SaaS & Software Engineering",
    },
    subtitle: {
      ar: "تنقّل الآن بين واجهة موقع حي ولوحة تحكم تنفيذية حقيقية ومؤشرات الأداء",
      en: "Switch live between a working website, executive admin panel, and speed telemetry",
    },
    metricBadge: { ar: "99/100 أداء وسرعة", en: "99/100 Speed Score" },
    ctaLabel: { ar: "اطلب برمجة موقعك الآن", en: "Build Your Platform" },
    ctaHref: "/contact?type=service&subject=برمجة+وتطوير+موقع+أو+منصة",
    detailsHref: "/expertise/software-development",
    orbitDesktop: { side: "left", insetX: "2%", top: "13%", delay: 0 },
    orbitMobile: { side: "left", row: 0 },
  },
  {
    id: "design",
    iconSrc: withBasePath("/brand/hero-icons/design.png"),
    shortLabel: { ar: "تصميم UI/UX", en: "UI/UX Design" },
    hoverTeaser: {
      ar: "اضغط لتجربة استوديو التصميم التفاعلي",
      en: "Click for Live UI/UX Design Studio",
    },
    tag: { ar: "UI/UX • هويات بصرية 3D", en: "UI/UX • Brand Systems" },
    title: {
      ar: "تصميم المواقع وتجربة المستخدم والهوية",
      en: "Web Design, UI/UX & Brand Identity",
    },
    subtitle: {
      ar: "جرّب تغيير الألوان والأنماط والمقاسات مباشرة وشاهد ارتفاع معدل التحويل",
      en: "Switch themes, radii, devices, and Figma guides live in real time",
    },
    metricBadge: { ar: "+64% رفع التحويل", en: "+64% UX Conversion" },
    ctaLabel: { ar: "اطلب تصميم واجهتك", en: "Design Your Product" },
    ctaHref: "/contact?type=service&subject=تصميم+موقع+و+UI/UX",
    detailsHref: "/expertise/ui-ux-design",
    orbitDesktop: { side: "right", insetX: "2%", top: "12%", delay: 0.6 },
    orbitMobile: { side: "right", row: 0 },
  },
  {
    id: "media-buying",
    iconSrc: withBasePath("/brand/hero-icons/media-buying.png"),
    shortLabel: { ar: "الميديا باينج", en: "Media Buying" },
    hoverTeaser: {
      ar: "اضغط لتجربة حاسبة العائد وحملات الإعلانات",
      en: "Click for Live ROAS & Ad Optimizer",
    },
    tag: { ar: "Meta • Google • TikTok Ads", en: "Meta • Google • TikTok Ads" },
    title: {
      ar: "الميديا باينج وإدارة الإعلانات المموّلة",
      en: "Performance Media Buying & ROAS",
    },
    subtitle: {
      ar: "حرّك ميزانية الإعلان واختر المنصة لمشاهدة العائد المتوقع ونتائج الحملات",
      en: "Adjust ad spend & platforms to simulate live ROAS, leads, and A/B scaling",
    },
    metricBadge: { ar: "ROAS حتى 5.3x", en: "Up to 5.3x ROAS" },
    ctaLabel: { ar: "أطلق حملتك المربحة", en: "Scale Your Ads" },
    ctaHref: "/contact?type=service&subject=إدارة+حملات+ميديا+باينج",
    detailsHref: "/expertise/media-buying",
    orbitDesktop: { side: "left", insetX: "0%", top: "44%", delay: 1.2 },
    orbitMobile: { side: "left", row: 1 },
  },
  {
    id: "marketing",
    iconSrc: withBasePath("/brand/hero-icons/marketing.png"),
    shortLabel: { ar: "التسويق الإلكتروني", en: "Digital Growth" },
    hoverTeaser: {
      ar: "اضغط لعرض لوحة الأرقام والحملات التسويقية",
      en: "Click for Live Growth & Campaigns Board",
    },
    tag: { ar: "خبرة +15 عامًا • عقارات وشركات", en: "15+ Years • Real Estate & B2B" },
    title: {
      ar: "التسويق الإلكتروني ونمو الأعمال",
      en: "Digital Marketing & Business Growth",
    },
    subtitle: {
      ar: "استعرض أرقام الحملات الحية ومنحنى النمو ومسار التحويل حسب قطاع مشروعك",
      en: "Explore live campaign telemetry, growth curves, and conversion funnels by sector",
    },
    metricBadge: { ar: "+184% نمو مبيعات", en: "+184% Revenue Lift" },
    ctaLabel: { ar: "احجز استشارة نمو", en: "Book Growth Strategy" },
    ctaHref: "/contact?type=consultation&subject=استشارة+تسويق+إلكتروني+ونمو",
    detailsHref: "/expertise/digital-marketing",
    orbitDesktop: { side: "right", insetX: "0%", top: "43%", delay: 1.8 },
    orbitMobile: { side: "right", row: 1 },
  },
  {
    id: "coaching",
    iconSrc: withBasePath("/brand/hero-icons/coaching.png"),
    shortLabel: { ar: "لايف كوتشينج", en: "Life Coaching" },
    hoverTeaser: {
      ar: "اضغط لعرض رادار الوضوح القيادي وخريطة التحول",
      en: "Click for Executive Clarity Radar",
    },
    tag: { ar: "Certified Life Coach & TOT", en: "Certified Life Coach & TOT" },
    title: {
      ar: "اللايف كوتشينج والتدريب القيادي المعتمد",
      en: "Executive Life Coaching & TOT Training",
    },
    subtitle: {
      ar: "شاهد التحول الفعلي قبل وبعد 90 يومًا من الكوتشينج القيادي وتأهيل الفرق",
      en: "Compare executive clarity & leadership metrics before and after 90 days",
    },
    metricBadge: { ar: "معتمد Coach & TOT", en: "Certified Coach & TOT" },
    ctaLabel: { ar: "احجز جلسة كوتشينج", en: "Book Coaching Session" },
    ctaHref: "/contact?type=training&subject=حجز+جلسة+لايف+كوتشينج+أو+تدريب",
    detailsHref: "/training",
    orbitDesktop: { side: "left", insetX: "4%", top: "74%", delay: 2.4 },
    orbitMobile: { side: "left", row: 2 },
  },
  {
    id: "ai",
    iconSrc: withBasePath("/brand/hero-icons/ai.png"),
    shortLabel: { ar: "الذكاء الاصطناعي", en: "AI & Automation" },
    hoverTeaser: {
      ar: "اضغط لتجربة وكيل الذكاء الاصطناعي والـ CRM",
      en: "Click for Live AI Agent Simulator",
    },
    tag: { ar: "AI Agents • أتمتة الشركات", en: "AI Agents • Smart Workflows" },
    title: {
      ar: "حلول الذكاء الاصطناعي وأتمتة الأعمال",
      en: "AI Systems & Business Automation",
    },
    subtitle: {
      ar: "شاهد وكيل AI يتحدث مع العميل، يؤهله، ويسجله في الـ CRM تلقائيًا في 0.8 ثانية",
      en: "Watch an AI Agent qualify a lead, update CRM, and book a meeting in 0.8s",
    },
    metricBadge: { ar: "رد فوري 0.8s • 24/7", en: "0.8s Reply • 24/7 Ops" },
    ctaLabel: { ar: "أتمتة مشروعك الآن", en: "Automate Your Business" },
    ctaHref: "/contact?type=service&subject=حلول+الذكاء+الاصطناعي+والأتمتة",
    detailsHref: "/expertise/software-development",
    orbitDesktop: { side: "right", insetX: "4%", top: "73%", delay: 3.0 },
    orbitMobile: { side: "right", row: 2 },
  },
];
