export type CourseAccessTier = "web_free" | "app_free" | "vip_exclusive";

export type CourseCategoryId =
  | "ai-video-motion"
  | "web-ecommerce"
  | "marketing-tracking"
  | "career-leadership";

export interface BilingualText {
  ar: string;
  en: string;
}

export interface CourseToolLink {
  id: string;
  name: string;
  category: BilingualText;
  freePlanNote: BilingualText;
  url: string;
}

export interface CoursePromptItem {
  id: string;
  title: BilingualText;
  targetTool: string;
  usageNote: BilingualText;
  promptText: string;
}

export interface CourseLessonChapter {
  time: string;
  label: BilingualText;
}

export interface CourseLesson {
  id: string;
  slug: string;
  access: CourseAccessTier;
  durationMinutes: number;
  title: BilingualText;
  summary: BilingualText;
  outcome: BilingualText;
  videoUrl?: string;
  episodeLabel: BilingualText;
  chapters: CourseLessonChapter[];
  setupChecklist: BilingualText[];
  tools: CourseToolLink[];
  prompts: CoursePromptItem[];
}

export interface CourseCategory {
  id: CourseCategoryId;
  title: BilingualText;
  subtitle: BilingualText;
  iconSrc: string;
}

export interface CourseFaqItem {
  question: BilingualText;
  answer: BilingualText;
}

export interface CourseDetail {
  slug: string;
  categoryId: CourseCategoryId;
  iconSrc: string;
  relatedServiceSlug: string;
  relatedServiceLabel: BilingualText;
  title: BilingualText;
  shortTitle: BilingualText;
  seoTitle: BilingualText;
  summary: BilingualText;
  metaDescription: BilingualText;
  keywords: string[];
  level: BilingualText;
  totalDurationIso: string;
  totalDurationLabel: BilingualText;
  accessBadge: BilingualText;
  toolsHighlight: string[];
  aeoDirectAnswer: BilingualText;
  geoFacts: Array<{ label: BilingualText; value: BilingualText }>;
  teaches: BilingualText[];
  faqs: CourseFaqItem[];
  lessons: CourseLesson[];
}

export interface CourseSubscriptionPlan {
  id: "app_free" | "vip_ad_free";
  name: BilingualText;
  priceMonthly: BilingualText;
  priceYearly?: BilingualText;
  tagline: BilingualText;
  ctaLabel: BilingualText;
  features: BilingualText[];
  highlighted: boolean;
}

export interface AcademyWidgetCard {
  id: string;
  platform: "iOS WidgetKit · Android Glance";
  title: BilingualText;
  metric: BilingualText;
  detail: BilingualText;
  accentNote: BilingualText;
}

export const FREE_CORE_TOOLS: CourseToolLink[] = [
  {
    id: "vscode",
    name: "Visual Studio Code",
    category: { ar: "محرر الأكواد الأساسي", en: "Core Code Editor" },
    freePlanNote: { ar: "مجاني ومفتوح بالكامل", en: "100% Free Forever" },
    url: "https://code.visualstudio.com/",
  },
  {
    id: "kilo-code",
    name: "Kilo Code / Cline",
    category: { ar: "إضافة الوكيل البرمجي", en: "AI Coding Agent Extension" },
    freePlanNote: {
      ar: "بدون فيزا مع رصيد بداية وربط مفاتيح API",
      en: "No card required; BYO API keys",
    },
    url: "https://cline.bot/",
  },
  {
    id: "openrouter",
    name: "OpenRouter (:free)",
    category: { ar: "بوابة الموديلات المجانية", en: "Free Model Router" },
    freePlanNote: {
      ar: "أكثر من 25 موديل مجاني تتجدد يومياً",
      en: "25+ free models refreshed daily",
    },
    url: "https://openrouter.ai/collections/free-models",
  },
  {
    id: "google-ai-studio",
    name: "Google AI Studio",
    category: { ar: "صوت TTS ومفاتيح Gemini", en: "TTS Voice & Gemini API" },
    freePlanNote: { ar: "كوتة يومية عالية مجاناً", en: "Generous free daily quota" },
    url: "https://aistudio.google.com/",
  },
  {
    id: "trae",
    name: "TRAE IDE",
    category: { ar: "بيئة وكلاء جاهزة", en: "Ready Agent IDE" },
    freePlanNote: {
      ar: "وضع SOLO و5,000 إكمال شهرياً",
      en: "SOLO mode + 5,000 monthly completions",
    },
    url: "https://www.trae.ai/",
  },
  {
    id: "gemini-cli",
    name: "Gemini CLI",
    category: { ar: "وكيل رسمي من جوجل بالطرفية", en: "Official Terminal Agent" },
    freePlanNote: {
      ar: "حدود استخدام يومية واسعة مجاناً",
      en: "Large free daily allowance",
    },
    url: "https://geminicli.com/",
  },
  {
    id: "remotion",
    name: "Remotion",
    category: { ar: "موشن جرافيك بالكود", en: "Code-Driven Motion Graphics" },
    freePlanNote: {
      ar: "بلا علامة مائية وبلا حد يومي للأفراد",
      en: "No watermark, no daily cap for individuals",
    },
    url: "https://www.remotion.dev/",
  },
  {
    id: "davinci",
    name: "DaVinci Resolve Free",
    category: { ar: "مونتاج وتلوين احترافي", en: "Pro Editing & Color" },
    freePlanNote: {
      ar: "نسخة مجانية قوية 4K بلا علامة مائية",
      en: "Free 4K editing without watermarks",
    },
    url: "https://www.blackmagicdesign.com/products/davinciresolve",
  },
  {
    id: "obs",
    name: "OBS Studio",
    category: { ar: "تسجيل الشاشة والصوت", en: "Screen & Audio Capture" },
    freePlanNote: { ar: "مفتوح المصدر ومجاني تماماً", en: "Open-source and free" },
    url: "https://obsproject.com/",
  },
];
