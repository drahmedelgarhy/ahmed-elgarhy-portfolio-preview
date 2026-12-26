import type { BilingualText, ProjectItem } from "@/types/ecosystem";

export interface FlagshipHighlight {
  label: BilingualText;
  value: BilingualText;
}

export interface FlagshipProject extends ProjectItem {
  domainLabel: string;
  sector: BilingualText;
  platformBadges: string[];
  relatedServiceSlugs: string[];
  impactHighlights: FlagshipHighlight[];
  whatsappPrefill: string;
}

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: "flagship-aqrak",
    slug: "aqrak-com",
    domainLabel: "aqrak.com",
    title: {
      ar: "عقارك — منصة التسويق والوساطة العقارية",
      en: "Aqrak — Real Estate Marketplace & Lead Engine",
    },
    sector: {
      ar: "التسويق العقاري والمنصات الرقمية",
      en: "Real Estate & PropTech Platform",
    },
    category: "real-estate",
    coverImage: "",
    galleryImages: [],
    summary: {
      ar: "منصة عقارية متكاملة لربط المشترين بالمطورين والوسطاء المعتمدين عبر خرائط تفاعلية، دليل كمبوندات مفصّل، وقمع تحويل مباشر يرفع جودة طلبات الشراء العقاري.",
      en: "Full-scale Egyptian real estate marketplace connecting buyers with verified developers and brokers via interactive maps, compound directories, and direct lead-qualification funnels.",
    },
    challenge: {
      ar: "سوق العقارات يعاني من تشتّت الإعلانات وارتفاع تكلفة العميل غير المؤهل، مع بطء تجربة البحث عن الكمبوندات والوحدات حسب الموقع والميزانية.",
      en: "The real estate market suffers from fragmented listings, high unqualified CPL, and slow property discovery across compounds, locations, and budgets.",
    },
    solution: {
      ar: "هندسة منصة عقارية سريعة تدعم الفلترة الجغرافية الدقيقة ودليل الكمبوندات، مع بنية SEO عقارية متقدمة وربط قنوات التواصل المباشر ومسارات التتبع التحويلي.",
      en: "Engineered a fast PropTech marketplace with geographic filtering, structured compound pages, deep real estate SEO architecture, and direct broker conversion channels.",
    },
    role: {
      ar: "التخطيط الاستراتيجي، تجربة المستخدم UI/UX، هندسة الـ SEO العقاري، وبناء منظومة الاستحواذ الرقمي.",
      en: "Product Architecture, UI/UX Strategy, Real Estate SEO Engineering & Digital Acquisition Architecture.",
    },
    technologies: ["Next.js", "TypeScript", "Interactive Maps", "Real Estate SEO", "Lead Funnels"],
    platformBadges: ["Web Platform", "PropTech SEO", "Lead Generation"],
    results: {
      ar: [
        "تجربة تصفح عقاري سريعة بالخرائط الجغرافية ودليل الكمبوندات المتكامل",
        "بنية صفحات مهيأة للظهور في الكلمات البحثية العقارية عالية نية الشراء",
        "ربط مباشر وفوري بين الباحث عن العقار والمطوّر أو الوسيط المعتمد",
      ],
      en: [
        "Fast property discovery powered by interactive geographic maps and compound guides",
        "Search-optimized listing pages targeting high-intent real estate buyer queries",
        "Direct friction-free handoff between property seekers and verified developers",
      ],
    },
    impactHighlights: [
      {
        label: { ar: "نطاق المنصة", en: "Core Focus" },
        value: { ar: "سوق العقارات المصري", en: "Egyptian PropTech" },
      },
      {
        label: { ar: "تجربة البحث", en: "Discovery" },
        value: { ar: "خرائط + دليل كمبوندات", en: "Maps + Compounds" },
      },
      {
        label: { ar: "التحويل", en: "Conversion" },
        value: { ar: "تواصل مباشر مع المطورين", en: "Direct Broker Handoff" },
      },
    ],
    relatedServiceSlugs: [
      "real-estate-marketing",
      "web-development",
      "web-design",
      "media-buying",
      "digital-marketing",
    ],
    liveUrl: "https://aqrak.com",
    languageScope: "both",
    featured: true,
    order: 1,
    status: "published",
    whatsappPrefill:
      "مرحبًا أستاذ أحمد، اطلعت على مشروع عقارك (aqrak.com) وأرغب في تنفيذ منصة أو حملة عقارية مشابهة",
  },
  {
    id: "flagship-nalx",
    slug: "nalx-app",
    domainLabel: "nalx.app",
    title: {
      ar: "نالكس — منصة وتطبيق الإعلانات المبوّبة والسوق المفتوح",
      en: "Nalx — Zero-Commission Marketplace & Classifieds App",
    },
    sector: {
      ar: "تطبيقات الموبايل والتجارة الإلكترونية",
      en: "Mobile Marketplace & Classifieds",
    },
    category: "mobile-applications",
    coverImage: "",
    galleryImages: [],
    summary: {
      ar: "منصة وتطبيق سوق إعلانات مبوّبة مجاني في مصر يتيح بيع وشراء السيارات والعقارات والإلكترونيات والبحث عن الوظائف بعمولة بيع 0% وتجربة نشر سريعة.",
      en: "Free Egyptian classifieds marketplace web & mobile platform enabling buying and selling of cars, real estate, electronics, and job listings with zero sales commission.",
    },
    challenge: {
      ar: "ارتفاع العمولات وصعوبة النشر في المنصات التقليدية يقلل من تفاعل البائعين والمشترين، خاصة على أجهزة الموبايل المتوسطة.",
      en: "High commission fees and complex posting flows discourage sellers and buyers, particularly on mid-range mobile devices.",
    },
    solution: {
      ar: "تصميم وبرمجة تجربة سوق مبوّب خفيفة وسريعة بنظام نشر إعلانات متعدد الأقسام وعمولة 0% مع واجهة واضحة تدعم الويب وتطبيقات الجوال.",
      en: "Designed and engineered a lightweight multi-category marketplace supporting seamless ad posting, zero-commission transactions, and responsive mobile-first UX.",
    },
    role: {
      ar: "هندسة المنتج، تصميم واجهات الموبايل والويب، وتطوير منظومة الإطلاق والنمو.",
      en: "Product Engineering, Mobile & Web UI/UX Architecture, and Launch Growth Strategy.",
    },
    technologies: ["Mobile Apps", "Web Platform", "Classifieds Engine", "UI/UX", "Growth Funnels"],
    platformBadges: ["Web & Mobile App", "Marketplace", "0% Commission"],
    results: {
      ar: [
        "نموذج سوق مفتوح بعمولة بيع 0% يرفع جاذبية النشر للبائعين",
        "تغطية أقسام متعددة: السيارات، العقارات، الإلكترونيات، والوظائف",
        "تدفق نشر إعلان سريع ومبسّط من الهاتف خلال دقائق",
      ],
      en: [
        "Zero sales commission marketplace model maximizing seller adoption",
        "Multi-vertical coverage across cars, real estate, electronics, and jobs",
        "Streamlined mobile-first ad publishing workflow built for speed",
      ],
    },
    impactHighlights: [
      {
        label: { ar: "نموذج العمل", en: "Business Model" },
        value: { ar: "عمولة بيع 0%", en: "0% Sales Commission" },
      },
      {
        label: { ar: "الأقسام", en: "Verticals" },
        value: { ar: "سيارات · عقارات · وظائف", en: "Cars · Real Estate · Jobs" },
      },
      {
        label: { ar: "الوصول", en: "Availability" },
        value: { ar: "ويب وتطبيق موبايل", en: "Web & Mobile App" },
      },
    ],
    relatedServiceSlugs: [
      "mobile-apps",
      "ecommerce",
      "web-development",
      "web-design",
      "media-buying",
      "digital-marketing",
    ],
    liveUrl: "https://nalx.app",
    languageScope: "both",
    featured: true,
    order: 2,
    status: "published",
    whatsappPrefill:
      "مرحبًا أستاذ أحمد، اطلعت على تطبيق ومنصة نالكس (nalx.app) وأرغب في بناء تطبيق أو متجر إلكتروني مشابه",
  },
  {
    id: "flagship-goldprice",
    slug: "goldprice-day",
    domainLabel: "goldprice.day",
    title: {
      ar: "جولد برايس — منصة متابعة أسعار الذهب والعملات لحظياً",
      en: "GoldPrice.day — Real-Time Gold, Silver & FX Tracker",
    },
    sector: {
      ar: "منصات البيانات المالية اللحظية والـ SEO",
      en: "Real-Time FinTech Data & High-Traffic SEO",
    },
    category: "web-development",
    coverImage: "",
    galleryImages: [],
    summary: {
      ar: "منصة رقمية سريعة لمتابعة أسعار الذهب العالمية والمحلية لحظة بلحظة بمختلف الأعيرة (24، 22، 21، 18، 14) وأسعار الفضة وصرف العملات عبر عدة أسواق عربية وعالمية.",
      en: "High-speed financial tracking platform delivering live global and local gold rates across 24K–14K karats, silver prices, and currency exchange tables across Egypt and global markets.",
    },
    challenge: {
      ar: "الباحثون عن أسعار الذهب والعملات يحتاجون تحديثاً لحظياً خالياً من التشتيت والبطء مع تنظيم جداول دقيق يتصدر نتائج محركات البحث.",
      en: "Users checking gold and FX prices demand instant, clutter-free updates alongside structured data tables engineered to rank in competitive search results.",
    },
    solution: {
      ar: "بناء بنية ويب فائقة السرعة لتحديث وعرض الأعيرة والعملات بوضوح بصري عالٍ، مع تحسين تقني عميق لمحركات البحث (Technical SEO) وسرعة Core Web Vitals.",
      en: "Built an ultra-fast web architecture presenting live karats and FX rates with crisp hierarchy, deep technical SEO structure, and optimized Core Web Vitals.",
    },
    role: {
      ar: "البرمجة وتصميم الواجهة عالية القراءة وتحسين محركات البحث Technical SEO.",
      en: "Full-Stack Web Engineering, High-Clarity Data UI & Technical SEO.",
    },
    technologies: ["Live Pricing Feeds", "Technical SEO", "Core Web Vitals", "Responsive UI", "Analytics"],
    platformBadges: ["FinTech Web", "Live Feeds", "Technical SEO"],
    results: {
      ar: [
        "عرض منظم ودقيق لكافة الأعيرة (24، 22، 21، 18، 14) والفضة والعملات",
        "هيكل صفحات سريع الاستجابة يخدم الزوار اليوميين الباحثين عن التحديث الفوري",
        "تجربة قراءة نظيفة تقلل معدل الارتداد وتدعم الاستقرار على الهاتف والديسك توب",
      ],
      en: [
        "Structured real-time presentation of 24K, 22K, 21K, 18K, 14K gold, silver & FX",
        "Fast-loading architecture tailored for high-frequency daily price lookups",
        "Clean data-first layout engineered for mobile and desktop readability",
      ],
    },
    impactHighlights: [
      {
        label: { ar: "التغطية", en: "Coverage" },
        value: { ar: "أعيرة 24–14 + فضة + عملات", en: "24K–14K + Silver + FX" },
      },
      {
        label: { ar: "التحديث", en: "Data Cadence" },
        value: { ar: "متابعة لحظية مستمرة", en: "Real-Time Live Feed" },
      },
      {
        label: { ar: "التركيز الهندسي", en: "Engineering" },
        value: { ar: "أداء فائق + Technical SEO", en: "Speed + Technical SEO" },
      },
    ],
    relatedServiceSlugs: ["web-development", "web-design", "digital-marketing", "media-buying"],
    liveUrl: "https://goldprice.day",
    languageScope: "both",
    featured: true,
    order: 3,
    status: "published",
    whatsappPrefill:
      "مرحبًا أستاذ أحمد، اطلعت على منصة goldprice.day وأرغب في برمجة موقع سريع ومهيأ للـ SEO",
  },
  {
    id: "flagship-elmuslim",
    slug: "elmuslim-app",
    domainLabel: "elmuslim.app",
    title: {
      ar: "المسلم — منصة وتطبيق إسلامي شامل خالٍ من الإعلانات",
      en: "ElMuslim — Ad-Free Comprehensive Islamic Platform & App",
    },
    sector: {
      ar: "تطبيقات الهواتف وتجربة المستخدم UI/UX",
      en: "Mobile Engineering & Spiritual Utility UX",
    },
    category: "mobile-applications",
    coverImage: "",
    galleryImages: [],
    summary: {
      ar: "منصة وتطبيق إسلامي شامل يوفّر المصحف الشريف بالرسم العثماني، الأحاديث الموثقة، الأذكار اليومية، مواقيت الصلاة واتجاه القبلة، وقصص الأنبياء للأطفال في بيئة خالية تماماً من الإعلانات والتتبع التجاري.",
      en: "Comprehensive ad-free Islamic platform and mobile application delivering the Uthmani Quran, verified Hadiths, daily Adhkar, prayer times, Qibla compass, and children's prophetic stories with zero commercial trackers.",
    },
    challenge: {
      ar: "معظم التطبيقات الدينية تعاني من كثافة الإعلانات المزعجة وتشتت القوائم وضعف خط القراءة، مما يفسد تجربة المستخدم اليومية.",
      en: "Most utility apps clutter daily reading and worship experiences with intrusive ads, heavy trackers, and inconsistent typography.",
    },
    solution: {
      ar: "تصميم وتطوير تجربة هادئة وموثوقة بالرسم العثماني الدقيق ومحتوى موثق ومنظم للأطفال والكبار مع التزام كامل بخلو التجربة من الإعلانات.",
      en: "Engineered a calm, distraction-free mobile and web experience featuring crisp Uthmani typography, verified content libraries, and a strict ad-free promise.",
    },
    role: {
      ar: "تصميم تجربة المستخدم UI/UX، هندسة التطبيق والويب، وضبط جودة المحتوى العربي.",
      en: "UI/UX Architecture, Mobile & Web Engineering, and Arabic Typography Craft.",
    },
    technologies: ["Mobile App", "Web App", "Uthmani Script", "Ad-Free Architecture", "UI/UX"],
    platformBadges: ["Mobile & Web", "100% Ad-Free", "Arabic UX"],
    results: {
      ar: [
        "بيئة استخدام نقية خالية من الإعلانات وأدوات التتبع التجارية بنسبة 100%",
        "جمع المصحف بالرسم العثماني والأحاديث والأذكار ومواقيت الصلاة والقبلة في واجهة واحدة",
        "قسم مخصص لقَصص الأنبياء للأطفال بتصميم واضح ومناسب للأسرة",
      ],
      en: [
        "100% ad-free and tracker-free user experience focused on calm usability",
        "Unified Uthmani Quran, verified Hadiths, Adhkar, prayer times, and Qibla compass",
        "Family-friendly children's prophetic stories integrated cleanly",
      ],
    },
    impactHighlights: [
      {
        label: { ar: "تجربة الاستخدام", en: "Experience" },
        value: { ar: "خالٍ من الإعلانات 100%", en: "100% Ad-Free" },
      },
      {
        label: { ar: "المحتوى", en: "Core Modules" },
        value: { ar: "قرآن · أحاديث · أذكار · قبلة", en: "Quran · Hadith · Adhkar · Qibla" },
      },
      {
        label: { ar: "الخصوصية", en: "Privacy" },
        value: { ar: "بدون تتبع تجاري", en: "Zero Ad Trackers" },
      },
    ],
    relatedServiceSlugs: ["mobile-apps", "web-design", "web-development"],
    liveUrl: "https://elmuslim.app",
    languageScope: "both",
    featured: true,
    order: 4,
    status: "published",
    whatsappPrefill:
      "مرحبًا أستاذ أحمد، اطلعت على تطبيق المسلم (elmuslim.app) وأرغب في تصميم وبرمجة تطبيق موبايل احترافي",
  },
];

export function mergeWithFlagshipProjects(firestoreProjects: ProjectItem[]): ProjectItem[] {
  const bySlug = new Map<string, ProjectItem>();
  for (const item of firestoreProjects) {
    bySlug.set(item.slug, item);
  }
  const merged = [...firestoreProjects];
  for (const flagship of FLAGSHIP_PROJECTS) {
    if (!bySlug.has(flagship.slug)) {
      merged.push(flagship);
    }
  }
  return merged.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
}

export function getFlagshipBySlug(slug: string): FlagshipProject | undefined {
  return FLAGSHIP_PROJECTS.find((p) => p.slug === slug);
}

export function getFlagshipByService(serviceSlug: string): FlagshipProject[] {
  const matched = FLAGSHIP_PROJECTS.filter((p) =>
    p.relatedServiceSlugs.includes(serviceSlug)
  );
  return matched.length > 0 ? matched : FLAGSHIP_PROJECTS.slice(0, 2);
}
