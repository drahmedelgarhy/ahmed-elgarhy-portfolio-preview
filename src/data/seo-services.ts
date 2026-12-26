export interface ServiceFaq {
  question: { ar: string; en: string };
  answer: { ar: string; en: string };
}

export interface ServicePackageTier {
  id: string;
  name: { ar: string; en: string };
  subtitle: { ar: string; en: string };
  priceLabel?: { ar: string; en: string };
  deliveryTime?: { ar: string; en: string };
  hostingHighlight?: { ar: string; en: string };
  recommended?: boolean;
  features: { ar: string[]; en: string[] };
  ctaLabel: { ar: string; en: string };
}

export interface ServiceWorkflowStep {
  title: { ar: string; en: string };
  description: { ar: string; en: string };
}

export interface SeoServicePageData {
  slug: string;
  iconSrc: string;
  relatedExpertiseSlug: string;
  metaTitle: { ar: string; en: string };
  metaDescription: { ar: string; en: string };
  keywords: string[];
  eyebrow: { ar: string; en: string };
  h1: { ar: string; en: string };
  leadAnswer: { ar: string; en: string };
  regionalNote: { ar: string; en: string };
  painPoints: { ar: string[]; en: string[] };
  deliverables: { ar: string[]; en: string[] };
  packages: ServicePackageTier[];
  workflowSteps: ServiceWorkflowStep[];
  relatedProjectSlugs: string[];
  platformsOrTools: string[];
  faqs: ServiceFaq[];
  whatsappPrefill: string;
}

export const TARGET_ARAB_MARKETS = [
  { ar: "مصر", en: "Egypt", code: "EG" },
  { ar: "المملكة العربية السعودية", en: "Saudi Arabia", code: "SA" },
  { ar: "الإمارات العربية المتحدة", en: "United Arab Emirates", code: "AE" },
  { ar: "قطر", en: "Qatar", code: "QA" },
  { ar: "الكويت", en: "Kuwait", code: "KW" },
  { ar: "البحرين وعُمان والعالم العربي", en: "Bahrain, Oman & MENA", code: "MENA" },
];

export const SEO_SERVICES: SeoServicePageData[] = [
  {
    slug: "media-buying",
    iconSrc: "/brand/hero-icons/media-buying.png",
    relatedExpertiseSlug: "media-buying",
    metaTitle: {
      ar: "خبير ميديا باينج (Media Buying) في مصر والسعودية والإمارات وقطر والكويت",
      en: "Expert Media Buying Specialist — Egypt, Saudi Arabia, UAE, Qatar & Kuwait",
    },
    metaDescription: {
      ar: "أحمد الجارحي — خبير ميديا باينج وإدارة الإعلانات المموّلة (Meta و Google و TikTok و Snapchat) بخبرة 15 عامًا لمضاعفة العائد ROAS وخفض تكلفة العميل في مصر والسعودية والإمارات وقطر والكويت.",
      en: "Ahmed Elgarhy — Performance Media Buying across Meta, Google Ads, TikTok, and Snapchat for Egypt, KSA, UAE, Qatar, and Kuwait with 15+ years of executive ROI leadership.",
    },
    keywords: [
      "ميديا باينج",
      "خبير ميديا باينج",
      "ميديا باير محترف",
      "أفضل ميديا باير في مصر",
      "ميديا باينج السعودية",
      "ميديا باينج الإمارات",
      "ميديا باينج قطر والكويت",
      "إدارة إعلانات ممولة",
      "Media Buying Egypt GCC",
    ],
    eyebrow: {
      ar: "ميديا باينج وإدارة الإعلانات المموّلة",
      en: "Performance Media Buying",
    },
    h1: {
      ar: "خبير ميديا باينج (Media Buying) لإدارة الإعلانات المموّلة ومضاعفة العائد في مصر والخليج",
      en: "Executive Media Buying & Paid Acquisition Across Egypt, KSA, UAE, Qatar & Kuwait",
    },
    leadAnswer: {
      ar: "الميديا باينج الاحترافي ليس مجرد إطلاق إعلانات مموّلة، بل هندسة متكاملة لرحلة العميل تبدأ بتحليل السوق وهيكلة الحساب الإعلاني وربط التتبع الدقيق (Pixel و Conversion API و GA4) وتنتهي برفع العائد على الإنفاق الإعلاني (ROAS) وخفض تكلفة الاستحواذ. بخبرة تنفيذية تتجاوز 15 عامًا، يدير أحمد الجارحي ميزانيات الميديا باينج للشركات والمتاجر والمطورين العقاريين في مصر والسعودية والإمارات وقطر والكويت عبر Meta و Google و TikTok و Snapchat و YouTube.",
      en: "Professional Media Buying goes beyond running paid ads—it combines market intelligence, server-side attribution (Pixel, CAPI, GA4), funnel architecture, and disciplined creative testing to scale ROAS. With 15+ years of executive leadership, Ahmed Elgarhy manages performance media buying across Egypt, Saudi Arabia, UAE, Qatar, and Kuwait.",
    },
    regionalNote: {
      ar: "إدارة حملات ميديا باينج مخصصة لسلوك المستهلك والقدرة الشرائية في القاهرة والرياض وجدة ودبي وأبوظبي والدوحة والكويت.",
      en: "Tailored media buying economics calibrated for Cairo, Riyadh, Jeddah, Dubai, Abu Dhabi, Doha, and Kuwait City.",
    },
    painPoints: {
      ar: [
        "إنفاق ميزانيات إعلانية متصاعدة مع تراجع جودة العملاء أو ارتفاع تكلفة الاستحواذ",
        "ضياع قراءات التحويل بسبب غياب ربط Pixel و Conversion API و GA4 بشكل سليم",
        "إطلاق إعلانات بزوايا بيعية مكررة دون اختبارات A/B منهجية أو إعادة استهداف ذكية",
      ],
      en: [
        "Rising ad budgets paired with falling lead quality and unsustainable CPA",
        "Broken conversion attribution from misconfigured Pixel, CAPI, and GA4 tags",
        "Creative fatigue caused by launching generic ads without structured A/B testing",
      ],
    },
    deliverables: {
      ar: [
        "بناء وهيكلة الحملات الإعلانية الكاملة على Meta و Google Search و TikTok و Snapchat",
        "إعداد التتبع السحابي الدقيق (Server-Side CAPI و Pixel و Google Tag Manager و GA4)",
        "تصميم مسارات التحويل (Funnels) وإعادة الاستهداف الذكي (Retargeting)",
        "اختبارات A/B مستمرة للرسائل البيعية والزوايا الإبداعية لوقف هدر الميزانية",
        "تقارير أسبوعية شفافة تقيس تكلفة العميل المؤهل (CPL/CPA) والعائد الصافي (ROAS)",
      ],
      en: [
        "Full-funnel Meta, Google Search, TikTok & Snapchat campaign architecture",
        "Server-side tracking setup (Conversion API, Pixel, GTM & GA4)",
        "Multi-stage retargeting funnels & high-converting landing page alignment",
        "Continuous creative & offer A/B experimentation to eliminate wasted spend",
        "Transparent weekly executive reporting focused on CPL, CPA, and net ROAS",
      ],
    },
    packages: [
      {
        id: "mb-launch",
        name: { ar: "باقة الانطلاق والتحقق", en: "Launch & Validation" },
        subtitle: {
          ar: "تأسيس الحسابات والتتبع وإطلاق أول منظومة حملات مربحة",
          en: "Tracking setup & first profitable campaign engine",
        },
        features: {
          ar: [
            "ضبط Meta Pixel و GA4 و GTM وتأكيد الأحداث",
            "إدارة منصة إعلانية رئيسية (Meta أو Google أو TikTok)",
            "هيكلة قمع استحواذ وإعادة استهداف مباشر",
            "تقرير أداء نصف شهري مع توصيات التحسين",
          ],
          en: [
            "Full Pixel, GA4 & GTM conversion setup",
            "Primary ad platform management (Meta, Google, or TikTok)",
            "Core acquisition & retargeting funnel build",
            "Bi-weekly performance review & optimization roadmap",
          ],
        },
        ctaLabel: { ar: "اطلب باقة الانطلاق", en: "Request Launch Package" },
      },
      {
        id: "mb-growth",
        name: { ar: "باقة النمو ومضاعفة العائد", en: "Scale & ROAS Growth" },
        subtitle: {
          ar: "إدارة شاملة متعددة القنوات لتوسيع المبيعات في مصر والخليج",
          en: "Multi-channel scaling across Egypt & GCC markets",
        },
        recommended: true,
        features: {
          ar: [
            "إدارة متكاملة على Meta + Google Ads + TikTok / Snapchat",
            "ربط Server-Side CAPI وتتبع التحويلات الدقيق",
            "توجيه مستمر للزوايا الإبداعية وصفحات الهبوط البيعية",
            "تقارير أسبوعية واضحة لمؤشرات CPL / CPA / ROAS",
          ],
          en: [
            "Multi-channel management across Meta, Google, TikTok & Snapchat",
            "Server-side CAPI & deduplicated attribution tracking",
            "Continuous creative angle testing & landing page alignment",
            "Weekly executive CPL, CPA & ROAS optimization reports",
          ],
        },
        ctaLabel: { ar: "اختر باقة النمو", en: "Choose Growth Package" },
      },
      {
        id: "mb-enterprise",
        name: { ar: "حلول الشركات والميزانيات الكبرى", en: "Enterprise & High-Budget" },
        subtitle: {
          ar: "إدارة استراتيجية للمطورين العقاريين والعلامات متعددة الأسواق",
          en: "Executive leadership for developers & multi-country brands",
        },
        features: {
          ar: [
            "حملات عابرة للحدود (مصر، السعودية، الإمارات، قطر، الكويت)",
            "ربط التتبع المباشر مع نظام CRM وفريق المبيعات",
            "إشراف مباشر على إنتاج الفيديوهات وصفحات الهبوط",
            "اجتماع استراتيجي أسبوعي مع الإدارة العليا",
          ],
          en: [
            "Cross-border acquisition across Egypt, KSA, UAE, Qatar & Kuwait",
            "Deep CRM attribution & offline conversion feedback loops",
            "Creative production & dedicated landing page governance",
            "Weekly executive leadership reviews",
          ],
        },
        ctaLabel: { ar: "اطلب عرض سعر مخصّص", en: "Request Custom Quote" },
      },
    ],
    workflowSteps: [
      {
        title: { ar: "تدقيق التتبع والسوق", en: "Tracking & Market Audit" },
        description: {
          ar: "مراجعة الحسابات السابقة، وضبط Pixel و CAPI و GA4، وتحديد الفجوات التسعيرية والجمهور المستهدف.",
          en: "Audit prior ad accounts, configure Pixel/CAPI/GA4, and map buyer segments.",
        },
      },
      {
        title: { ar: "هندسة القمع والرسائل", en: "Funnel & Offer Architecture" },
        description: {
          ar: "تجهيز صفحات الهبوط البيعية وربط الزوايا الإبداعية بكل مرحلة من وعي العميل.",
          en: "Align landing pages, conversion offers, and stage-specific creative angles.",
        },
      },
      {
        title: { ar: "الإطلاق والاختبار المنهجي", en: "Launch & Disciplined Testing" },
        description: {
          ar: "تشغيل الحملات بهيكلة اختبارات نظيفة لعزل الإعلانات الرابحة وإيقاف الهدر مبكراً.",
          en: "Deploy structured creative & audience tests to isolate winners early.",
        },
      },
      {
        title: { ar: "التوسع الذكي ورفع ROAS", en: "Controlled ROAS Scaling" },
        description: {
          ar: "ضخ الميزانيات نحو الشرائح والأسواق الأعلى ربحية مع مراقبة أسبوعية للتكلفة الصافية.",
          en: "Scale winning budgets profitably while governing net CPA and ROAS.",
        },
      },
    ],
    relatedProjectSlugs: ["aqrak-com", "nalx-app", "goldprice-day"],
    platformsOrTools: [
      "Meta Ads Manager",
      "Google Ads",
      "TikTok Ads",
      "Snapchat Ads",
      "YouTube Ads",
      "GA4 & CAPI",
    ],
    faqs: [
      {
        question: {
          ar: "ما الفرق بين الميديا باينج الاحترافي وإطلاق إعلان مموّل تقليدي؟",
          en: "What separates executive media buying from standard ad boosting?",
        },
        answer: {
          ar: "الإعلان التقليدي يعتمد على التوقعات، بينما الميديا باينج الاحترافي يربط الميزانية الإعلانية بقمع مبيعات مقاس، وتتبع دقيق عبر السيرفر، وتقسيم جماهير ذكي واختبارات مستمرة تضمن أن كل دولار أو ريال يُنفق يعود بمبيعات حقيقية قابلة للتوسع.",
          en: "Standard boosting spends blindly; executive media buying connects ad budgets to conversion funnels, server-side tracking, audience segmentation, and iterative testing so every dollar spent scales profitable sales.",
        },
      },
      {
        question: {
          ar: "هل تدير حملات ميديا باينج لشركات في السعودية والإمارات وقطر والكويت ومصر؟",
          en: "Do you manage media buying for businesses in KSA, UAE, Qatar, Kuwait, and Egypt?",
        },
        answer: {
          ar: "نعم، نخطط وندير حملات ميديا باينج مخصصة لكل سوق عربي مع اختيار المنصة الأنسب لكل دولة (مثل Snapchat و TikTok و Google في الخليج، و Meta و Google في مصر والإمارات) وبعملة وتوقيت وثقافة كل سوق.",
          en: "Yes—campaigns are engineered for each regional market's dominant channels, currency economics, buyer intent, and cultural positioning across Egypt and the GCC.",
        },
      },
    ],
    whatsappPrefill: "مرحبًا أستاذ أحمد، أرغب في الاستفسار عن خدمة الميديا باينج وإدارة الإعلانات المموّلة",
  },
  {
    slug: "digital-marketing",
    iconSrc: "/brand/hero-icons/marketing.png",
    relatedExpertiseSlug: "digital-marketing",
    metaTitle: {
      ar: "التسويق الإلكتروني وخدمات مسوق إلكتروني محترف في مصر والسعودية والإمارات وقطر والكويت",
      en: "Digital Marketing Strategist & Executive Marketer — Egypt & GCC",
    },
    metaDescription: {
      ar: "أحمد الجارحي — مسوق إلكتروني ومدير تسويق بخبرة 15 عامًا لبناء استراتيجيات التسويق الإلكتروني، السيو، وإدارة القنوات الرقمية ومضاعفة مبيعات الشركات في مصر والخليج.",
      en: "Ahmed Elgarhy — 15+ years leading full-scale digital marketing, SEO, positioning, and revenue growth for companies across Egypt, KSA, UAE, Qatar, and Kuwait.",
    },
    keywords: [
      "تسويق الكتروني",
      "مسوق الكتروني",
      "أفضل مسوق الكتروني",
      "خبير تسويق الكتروني",
      "شركة تسويق الكتروني",
      "التسويق الإلكتروني في السعودية ومصر والإمارات",
      "مدير تسويق إلكتروني",
    ],
    eyebrow: {
      ar: "التسويق الإلكتروني ونمو الشركات",
      en: "Digital Marketing Leadership",
    },
    h1: {
      ar: "مسوق إلكتروني وخبير تسويق إلكتروني لبناء منظومة مبيعات مستدامة في مصر والخليج",
      en: "Strategic Digital Marketing & Revenue Growth Across Egypt & the Gulf",
    },
    leadAnswer: {
      ar: "نجاح التسويق الإلكتروني للشركات في مصر والسعودية والإمارات وقطر والكويت يبدأ ببناء تموضع واضح في السوق ورسالة بيعية قوية، ثم ربط المحتوى ومحركات البحث (SEO) والإعلانات المدفوعة ونظام الـ CRM في منظومة واحدة. كمدير تسويق ومسوق إلكتروني بخبرة 15 عامًا، يقود أحمد الجارحي التحول التسويقي للشركات من مجرد انتشار رقمي إلى عقود ومبيعات متكررة.",
      en: "High-impact digital marketing across Egypt and the GCC aligns clear brand positioning, SEO authority, paid acquisition, and CRM conversion into a single revenue engine backed by 15+ years of executive marketing management.",
    },
    regionalNote: {
      ar: "استراتيجيات تسويق إلكتروني متوافقة مع أسواق مصر، السعودية، الإمارات، قطر، والكويت.",
      en: "Custom digital marketing blueprints tailored for Egypt, Saudi Arabia, UAE, Qatar, and Kuwait.",
    },
    painPoints: {
      ar: [
        "غياب خطة تسويقية موحّدة تجعل المحتوى والإعلانات والسيو يعملون في جزر منعزلة",
        "اعتماد المبيعات كلياً على الإعلانات الممولة دون بناء حضور بحثي مستدام في Google",
        "ضعف تحويل الزوار إلى عملاء فعليين بسبب تشتت الرسالة التسويقية",
      ],
      en: [
        "Disconnected content, SEO, and paid ads with no unified revenue strategy",
        "Over-reliance on paid traffic with zero compounding organic Google visibility",
        "Weak value proposition causing high bounce rates and missed conversions",
      ],
    },
    deliverables: {
      ar: [
        "تحليل شامل للسوق والمنافسين وبناء خطة التسويق الإلكتروني السنوية والربع سنوية",
        "تطوير الرسالة البيعية والتموضع التنافسي للعلامة التجارية",
        "تحسين محركات البحث (SEO) لتصدّر الكلمات التجارية في جوجل بالأسواق العربية",
        "قيادة وتوجيه فرق التسويق والمحتوى والتصميم وربطها بمستهدفات المبيعات",
        "ربط القنوات الرقمية بنظام CRM ولوحات قياس أداء تنفيذية",
      ],
      en: [
        "Comprehensive market & competitor intelligence with annual/quarterly growth blueprints",
        "Brand positioning, value proposition, and conversion messaging architecture",
        "Technical & editorial SEO built to capture #1 Arabic commercial intent",
        "Leadership and governance for internal marketing, creative, and media teams",
        "End-to-end CRM pipeline alignment and executive revenue dashboards",
      ],
    },
    packages: [
      {
        id: "dm-audit",
        name: { ar: "باقة التأسيس والخطة الاستراتيجية", en: "Strategy & SEO Blueprint" },
        subtitle: {
          ar: "بناء خارطة الطريق التسويقية وضبط التموضع ومحركات البحث",
          en: "Positioning blueprint, SEO foundation & tracking",
        },
        features: {
          ar: [
            "تحليل السوق والمنافسين في دولتك المستهدفة",
            "خطة محتوى وسيو تجارية تستهدف كلمات الشراء",
            "ضبط أدوات التتبع GA4 و Search Console و GTM",
            "تحديد قمع المبيعات ومؤشرات الأداء KPIs",
          ],
          en: [
            "Market & competitor intelligence across target countries",
            "Commercial SEO & content roadmap",
            "GA4, Search Console & GTM analytics baseline",
            "Funnel blueprint and executive KPI tree",
          ],
        },
        ctaLabel: { ar: "اطلب خطة التسويق", en: "Request Strategy Plan" },
      },
      {
        id: "dm-growth",
        name: { ar: "باقة إدارة النمو المتكاملة", en: "Full Growth Management" },
        subtitle: {
          ar: "ربط السيو بالميديا باينج والمحتوى لتدفق عملاء مستمر",
          en: "Unified SEO, paid media, content & conversion engine",
        },
        recommended: true,
        features: {
          ar: [
            "تنفيذ وإدارة منظومة SEO + إعلانات ممولة مترابطة",
            "تحسين صفحات الموقع لرفع معدل تحويل الزوار",
            "إعداد تقارير تحليلات شهرية وأسبوعية للقرارات",
            "تنسيق الرسائل البيعية عبر منصات التواصل والواتساب",
          ],
          en: [
            "Integrated SEO authority + paid acquisition management",
            "Conversion rate optimization across core service pages",
            "Weekly & monthly executive analytics reporting",
            "Unified brand messaging across social & WhatsApp",
          ],
        },
        ctaLabel: { ar: "ابدأ منظومة النمو", en: "Start Growth System" },
      },
      {
        id: "dm-fractional",
        name: { ar: "قيادة تسويقية تنفيذية (Fractional CMO)", en: "Executive Marketing Leadership" },
        subtitle: {
          ar: "إشراف مباشر على فريق التسويق والمبيعات والتوسع الإقليمي",
          en: "Hands-on CMO leadership for teams & regional expansion",
        },
        features: {
          ar: [
            "قيادة وتدريب فريق التسويق والمحتوى والتصميم الداخلي",
            "بناء شراكات النمو وربط التسويق بإغلاق المبيعات",
            "تخطيط إطلاق المنتجات والخدمات الجديدة في الخليج ومصر",
            "متابعة تنفيذية مستمرة مع الإدارة العليا",
          ],
          en: [
            "Direct coaching & governance for internal marketing teams",
            "Revenue alignment between marketing and sales pipelines",
            "Go-to-market leadership for GCC & Egypt launches",
            "Ongoing executive advisory & board reporting",
          ],
        },
        ctaLabel: { ar: "اطلب قيادة تسويقية", en: "Request Executive Leadership" },
      },
    ],
    workflowSteps: [
      {
        title: { ar: "تحليل الفجوة والتموضع", en: "Positioning & Gap Analysis" },
        description: {
          ar: "دراسة نقاط القوة والمنافسين وصياغة عرض قيمة يميز علامتك أمام العميل المستهدف.",
          en: "Benchmark competitors and sharpen your market differentiation.",
        },
      },
      {
        title: { ar: "تجهيز البنية والقياس", en: "Infrastructure & Tracking" },
        description: {
          ar: "ربط الموقع بالتحليلات ومحركات البحث وإعداد مسارات التقاط العملاء المؤهلين.",
          en: "Instrument SEO schemas, GA4, GTM, and lead capture pathways.",
        },
      },
      {
        title: { ar: "تفعيل القنوات المتزامن", en: "Synchronized Channel Execution" },
        description: {
          ar: "تشغيل الإعلانات المدفوعة بالتكامل مع المحتوى والسيو لتخفيض تكلفة العميل مع الوقت.",
          en: "Coordinate paid acquisition, content, and SEO to compound ROI.",
        },
      },
      {
        title: { ar: "القياس والتوسع المستمر", en: "Iteration & Scale" },
        description: {
          ar: "تحسين مستمر لرحلة العميل وإعادة توزيع الجهود نحو القنوات الأعلى مبيعاً.",
          en: "Refine conversion stages and double down on top revenue channels.",
        },
      },
    ],
    relatedProjectSlugs: ["aqrak-com", "goldprice-day", "nalx-app"],
    platformsOrTools: ["Google Search Console", "GA4", "Meta Business", "Google Ads", "CRM Systems", "SEO Suites"],
    faqs: [
      {
        question: {
          ar: "متى تحتاج شركتي إلى مدير تسويق ومسوق إلكتروني تنفيذي؟",
          en: "When does a business need an executive digital marketing strategist?",
        },
        answer: {
          ar: "عندما تنفق الشركة على الإعلانات أو المحتوى دون عائد واضح، أو عند التوسع في سوق جديد مثل السعودية أو الإمارات أو مصر وتحتاج منظومة متكاملة تربط التسويق بالمبيعات وتضاعف جودة العملاء.",
          en: "Whenever marketing spend fails to translate into predictable sales, or when scaling into Egypt, KSA, UAE, Qatar, or Kuwait with a unified revenue architecture.",
        },
      },
    ],
    whatsappPrefill: "مرحبًا أستاذ أحمد، أرغب في استشارة حول خدمات التسويق الإلكتروني لمشروعي",
  },
  {
    slug: "real-estate-marketing",
    iconSrc: "/brand/expertise-icons/real-estate.png",
    relatedExpertiseSlug: "real-estate-marketing",
    metaTitle: {
      ar: "التسويق العقاري — مسوق عقاري محترف للمطورين والشركات في مصر والسعودية والإمارات وقطر والكويت",
      en: "Real Estate Marketing Specialist — Egypt, Saudi Arabia, UAE, Qatar & Kuwait",
    },
    metaDescription: {
      ar: "أحمد الجارحي — مسوق عقاري وخبير تسويق عقاري للمطورين العقاريين وشركات البروكريدج لجذب المشترين والمستثمرين العقاريين المؤهلين في مصر والسعودية والإمارات وقطر والكويت.",
      en: "Ahmed Elgarhy — Specialized real estate marketing for developers and brokerages across Egypt, KSA, UAE, Qatar, and Kuwait focused on high-net-worth buyer acquisition.",
    },
    keywords: [
      "تسويق عقاري",
      "مسوق عقاري",
      "خبير تسويق عقاري",
      "تسويق عقاري في مصر",
      "تسويق عقاري السعودية",
      "تسويق عقاري دبي والإمارات",
      "تسويق عقاري قطر والكويت",
      "إعلانات عقارات",
    ],
    eyebrow: {
      ar: "التسويق العقاري وجذب المستثمرين",
      en: "Real Estate Marketing",
    },
    h1: {
      ar: "التسويق العقاري — مسوق عقاري محترف لإطلاق المشروعات وجذب المستثمرين في مصر والخليج",
      en: "Real Estate Marketing & High-Intent Investor Acquisition Across Egypt & GCC",
    },
    leadAnswer: {
      ar: "التسويق العقاري الناجح لا يقاس بعدد الأرقام المسجّلة بل بجودة العميل والملاءة المالية والقدرة على الشراء. يقدّم أحمد الجارحي خبرة مباشرة كمسوق عقاري ومدير تسويق للمطورين العقاريين وشركات الوساطة في مصر والسعودية والإمارات وقطر والكويت، لبناء حملات إطلاق المشروعات السكنية والتجارية والإدارية، وتطوير صفحات الهبوط العقارية وربطها بنظم الـ CRM وفرق المبيعات.",
      en: "High-performing real estate marketing is measured by buyer purchasing power and closed contracts—not raw clicks. Ahmed Elgarhy delivers end-to-end launch campaigns, investor targeting, property landing pages, and CRM sales routing across Egypt, KSA, UAE, Qatar, and Kuwait.",
    },
    regionalNote: {
      ar: "استهداف دقيق للمستثمرين والمشترين في القاهرة الجديدة والعاصمة الإدارية والساحل والرياض وجدة ودبي والدوحة والكويت.",
      en: "Precision buyer targeting for New Cairo, Riyadh, Jeddah, Dubai, Doha, and Kuwait property markets.",
    },
    painPoints: {
      ar: [
        "امتلاء الـ CRM ببيانات أرقام غير جادة تستنزف وقت فريق المبيعات العقارية",
        "الاعتماد على نماذج فيسبوك الفورية السطحية دون تأهيل الميزانية أو نوع الوحدة",
        "ضعف استهداف المستثمرين في الخليج والمغتربين أصحاب القدرة الشرائية العالية",
      ],
      en: [
        "Sales teams overwhelmed by unqualified leads with mismatched budgets",
        "Overusing frictionless instant forms that lack buyer intent filtering",
        "Missing high-net-worth GCC & diaspora investor segments",
      ],
    },
    deliverables: {
      ar: [
        "بناء استراتيجية إطلاق المشروعات العقارية السكنية والتجارية والإدارية والساحلية",
        "حملات ميديا باينج عقارية مستهدفة للمستثمرين داخل مصر والخليج والمصريين بالخارج",
        "تصميم وبرمجة صفحات هبوط عقارية فائقة السرعة ومهيأة لتصفية العملاء الجادين",
        "ربط فوري بين الحملات الإعلانية ونظام الـ CRM والواتساب لسرعة استجابة فريق المبيعات",
        "تحليل تكلفة المعاينة والتعاقد وتحسين عائد الميزانية التسويقية أسبوعيًا",
      ],
      en: [
        "Go-to-market launch strategies for residential, commercial, and coastal developments",
        "Cross-border investor acquisition campaigns targeting Egypt, GCC, and diaspora buyers",
        "High-speed property landing pages engineered to pre-qualify serious buyers",
        "Instant CRM and WhatsApp lead routing for rapid brokerage sales follow-up",
        "Weekly cost-per-viewing and cost-per-closing optimization dashboards",
      ],
    },
    packages: [
      {
        id: "re-project",
        name: { ar: "باقة إطلاق مشروع / بروكريدج", en: "Brokerage & Project Launch" },
        subtitle: {
          ar: "صفحة هبوط عقارية + حملات استهداف عملاء جادين",
          en: "Dedicated property landing page + qualified buyer ads",
        },
        features: {
          ar: [
            "تصميم صفحة هبوط عقارية مخصصة للمشروع أو الكمبوند",
            "إعداد Pixel و GA4 وتأهيل نموذج الحجز بالميزانية",
            "إدارة حملات Meta و Google Search العقارية",
            "توجيه مباشر لطلبات العملاء على الواتساب أو الإيميل",
          ],
          en: [
            "Dedicated project / compound conversion landing page",
            "Budget-qualified lead form + Pixel & GA4 tracking",
            "Meta & Google Search real estate campaign management",
            "Direct WhatsApp & email lead handoff",
          ],
        },
        ctaLabel: { ar: "اطلب باقة الإطلاق العقاري", en: "Request Launch Package" },
      },
      {
        id: "re-investor",
        name: { ar: "باقة استقطاب المستثمرين (مصر والخليج)", en: "GCC & Investor Acquisition" },
        subtitle: {
          ar: "منظومة كاملة للمطورين وشركات التسويق العقاري الكبرى",
          en: "Full cross-border pipeline for developers & top brokerages",
        },
        recommended: true,
        features: {
          ar: [
            "استهداف متزامن لمصر والخليج والمصريين بالخارج",
            "ربط مباشر بنظام الـ CRM وتتبع المعاينات والإغلاق",
            "حملات Google + Meta + TikTok + Snapchat متكاملة",
            "تطوير الرسائل البيعية للوحدات السكنية والتجارية والإدارية",
          ],
          en: [
            "Multi-country investor targeting across Egypt & GCC",
            "CRM pipeline integration & viewing-to-close tracking",
            "Omnichannel Meta, Google, TikTok & Snapchat campaigns",
            "Residential, commercial & coastal copywriting",
          ],
        },
        ctaLabel: { ar: "اختر باقة المستثمرين", en: "Choose Investor Package" },
      },
      {
        id: "re-portal",
        name: { ar: "بناء منصة عقارية + منظومة سيو", en: "PropTech Platform & SEO" },
        subtitle: {
          ar: "تطوير موقع عقاري متكامل على غرار منصة عقارك (aqrak.com)",
          en: "Full custom real estate portal & SEO architecture",
        },
        features: {
          ar: [
            "تطوير موقع أو منصة عقارية بالخرائط ودليل الكمبوندات",
            "هندسة سيو عقاري لتصدر أسماء الكمبوندات والمناطق",
            "ربط لوحة تحكم الوحدات وإدارة الوسطاء",
            "تدريب فريق المبيعات والتسويق العقاري على إغلاق الصفقات",
          ],
          en: [
            "Custom property portal with interactive maps & compound guides",
            "Real estate SEO ranking for compounds and districts",
            "Property inventory dashboard & broker routing",
            "Sales & marketing team enablement",
          ],
        },
        ctaLabel: { ar: "اطلب بناء منصة عقارية", en: "Request PropTech Build" },
      },
    ],
    workflowSteps: [
      {
        title: { ar: "تحليل المشروع والملاءة", en: "Inventory & Buyer Profiling" },
        description: {
          ar: "دراسة خطط السداد والميزة التنافسية للمشروع وتحديد شرائح المشترين الأنسب.",
          en: "Analyze unit pricing, payment plans, and ideal investor segments.",
        },
      },
      {
        title: { ar: "بناء صفحة الهبوط المؤهِّلة", en: "Qualification Landing Page" },
        description: {
          ar: "إعداد واجهة مشروع تعرض المزايا وتفلتر العملاء حسب الميزانية والغرض قبل التحويل.",
          en: "Deploy fast landing pages that pre-qualify budget and intent.",
        },
      },
      {
        title: { ar: "إطلاق حملات البحث والاجتماعي", en: "Search & Investor Media" },
        description: {
          ar: "دمج نية البحث العالية على Google مع حملات الاستهداف الدقيق في مصر والخليج.",
          en: "Combine high-intent Google Search with investor-grade social media.",
        },
      },
      {
        title: { ar: "قياس المعاينات والإغلاق", en: "Viewing & Closing Feedback" },
        description: {
          ar: "مراجعة جودة الليدز مع فريق السيلز أسبوعياً لتحسين الاستهداف نحو العقود الفعلية.",
          en: "Sync with sales teams weekly to optimize toward closed deals.",
        },
      },
    ],
    relatedProjectSlugs: ["aqrak-com", "nalx-app"],
    platformsOrTools: ["Meta Lead & Web Ads", "Google Search Ads", "Property Landing Pages", "CRM Routing", "WhatsApp API"],
    faqs: [
      {
        question: {
          ar: "كيف نرفع جودة الليدز العقارية ونقلل المكالمات غير الجادة؟",
          en: "How do we improve real estate lead quality and reduce unqualified inquiries?",
        },
        answer: {
          ar: "عبر استبدال نماذج التسجيل العشوائية بصفحات هبوط عقارية مخصصة تعرض تفاصيل المشروع والأسعار الاسترشادية وأسئلة تأهيل ذكية، مع استهداف دقيق على بحث جوجل وشرائح المستثمرين ذوي الملاءة العالية.",
          en: "By replacing generic instant forms with dedicated property landing pages displaying clear project positioning, qualification filters, and high-intent Google Search plus investor-tier social targeting.",
        },
      },
    ],
    whatsappPrefill: "مرحبًا أستاذ أحمد، أحتاج خطة تسويق عقاري لمشروعنا العقاري",
  },
  {
    slug: "ecommerce",
    iconSrc: "/brand/expertise-icons/business-growth.png",
    relatedExpertiseSlug: "digital-marketing",
    metaTitle: {
      ar: "تصميم وبرمجة متاجر إلكترونية جاهزة للإعلانات خلال 48 ساعة في مصر والخليج",
      en: "Turnkey E-Commerce Stores Built in 48–72 Hours — Egypt & GCC",
    },
    metaDescription: {
      ar: "امتلك متجرك الإلكتروني الجاهز للإعلانات خلال 48–72 ساعة بـ 15 منتجاً جاهزاً، عمولة 0% على المبيعات، ربط Meta Pixel و CAPI و GA4 و GTM، وبوابات الدفع في مصر والخليج مع استضافة سحابية ودومين .com بـ $99.99 سنوياً.",
      en: "Launch your ads-ready e-commerce store in 48–72 hours with 15 products uploaded, 0% sales commission, full Meta Pixel + CAPI + GA4 + GTM tracking, Egypt & GCC payments, and managed .com + cloud hosting for $99.99/yr.",
    },
    keywords: [
      "تصميم متجر الكتروني",
      "برمجة متجر الكتروني",
      "انشاء متجر الكتروني جاهز",
      "التجارة الالكترونية",
      "التجارة الإلكترونية",
      "تسويق متاجر الكترونية",
      "متجر الكتروني بدون عمولة",
    ],
    eyebrow: {
      ar: "المتاجر الإلكترونية الجاهزة خلال 48 ساعة",
      en: "Turnkey Ready-to-Sell E-Commerce Stores",
    },
    h1: {
      ar: "امتلك متجرك الإلكتروني الجاهز للإعلانات خلال 48–72 ساعة — بدون عمولة على المبيعات",
      en: "Launch Your Ads-Ready Online Store in 48–72 Hours — Zero Sales Commission",
    },
    leadAnswer: {
      ar: "بدلاً من حرق ميزانية إعلاناتك في الرسائل الخاصة أو الانتظار أسابيع لاستلام متجر فارغ لا يتتبّع التحويلات، يبني لك أحمد الجارحي متجراً إلكترونياً متكاملاً وممتلئاً بأول 15 منتجاً جاهزاً خلال 48–72 ساعة بملكية كاملة وعمولة 0% على المبيعات. يشمل الربط الكامل لبوابات الدفع والشحن في مصر والخليج (Paymob، Kashier، مدى، Apple Pay، Tabby، Tamara، Tap) مع منظومة تتبّع احترافية (Meta Pixel + Conversions API + GA4 + GTM) وعرض الدومين .com والاستضافة السحابية المدعومة بـ Cloudflare CDN بـ $99.99 سنوياً (مجاناً للسنة الأولى في باقتي النمو والمنظومة الشاملة).",
      en: "Stop losing ad spend to manual DM selling or empty templates with broken attribution. Ahmed Elgarhy delivers a fast, mobile-first store populated with your first 15 ready-to-sell products in 48–72 hours with 0% sales commission. Integrated with Egypt & GCC gateways (Paymob, Kashier, Mada, Apple Pay, Tabby, Tamara, Tap), full Meta Pixel + CAPI + GA4 + GTM tracking, and managed .com + Cloudflare CDN hosting at $99.99/yr (Year 1 FREE in Growth & Ecosystem tiers).",
    },
    regionalNote: {
      ar: "عمولة 0% على المبيعات · دعم الدفع عند الاستلام + بوابات مصر والخليج (Paymob، Kashier، مدى، Apple Pay، تمارا، تابي، Tap) · دومين .com + استضافة سحابية مهيأة لحتى 100,000+ زيارة شهرية بـ $99.99/سنة.",
      en: "0% sales commission · COD + Paymob, Kashier, Mada, Apple Pay, Tamara, Tabby & Tap · .com Domain + Cloudflare CDN hosting engineered for 100,000+ monthly visits at $99.99/yr.",
    },
    painPoints: {
      ar: [
        "ضياع 60% من المشترين بسبب البيع اليدوي في رسائل إنستغرام وواتساب أو بطء المتاجر التقليدية",
        "استلام متجر «أعمى» بدون ربط Meta Pixel و CAPI و GA4 مما يضاعف تكلفة الطلب في الإعلانات",
        "استنزاف الأرباح في اشتراكات شهرية باهظة أو عمولات مستمرة على كل طلب وربط ناقص لبوابات الدفع",
      ],
      en: [
        "Losing buyers to manual DM replies and sluggish mobile pages",
        "Broken Meta Pixel, CAPI & GA4 attribution doubling your ad cost per order",
        "Recurring platform fees and sales commissions eating into profit margins",
      ],
    },
    deliverables: {
      ar: [
        "تجهيز ورفع أول 15 منتجاً جاهزاً (تحسين الصور، كتابة الوصف البيعي، الألوان والمقاسات والأقسام) لتبدأ الإعلانات فوراً",
        "لوحة تحكم سهلة من الجوال لإضافة عدد لا محدود من المنتجات وإدارة الطلبات والمخزون بنفسك",
        "الربط مع الدفع عند الاستلام + بوابات الدفع والتقسيط في مصر والخليج (Paymob، Kashier، مدى، Apple Pay، Tabby، Tamara، Tap)",
        "ربط التتبّع الكامل للإعلانات (Meta Pixel + Server-Side CAPI + GA4 Enhanced E-Commerce + GTM) بدون أخطاء",
        "تهيئة دومين .com رسمي + استضافة سحابية مدعومة بـ Cloudflare CDN وSSL مهيأة لذروة الحملات بـ $99.99/سنة",
      ],
      en: [
        "First 15 ready-to-sell products uploaded (resized imagery, sales copy, variants & categories) ready for immediate ads",
        "Mobile-friendly admin dashboard to add unlimited products and manage orders independently",
        "COD + Egypt & GCC payment and BNPL gateways (Paymob, Kashier, Mada, Apple Pay, Tabby, Tamara, Tap)",
        "Verified Meta Pixel + Server-Side CAPI + GA4 Enhanced E-Commerce + GTM attribution",
        ".com Domain + Cloudflare CDN cloud hosting + SSL engineered for ad traffic peaks at $99.99/yr",
      ],
    },
    packages: [
      {
        id: "ec-launch",
        name: { ar: "باقة الانطلاق السريع", en: "Rapid Launch Store" },
        subtitle: {
          ar: "مثالية لتجار السوشيال ميديا للانتقال من الرسائل لمتجر رسمي خلال يومين",
          en: "Built for social sellers moving from manual DMs to a fast live store",
        },
        priceLabel: { ar: "$199 لمرة واحدة", en: "$199 One-Time" },
        deliveryTime: { ar: "التسليم خلال 48 ساعة", en: "Delivered in 48 Hours" },
        hostingHighlight: {
          ar: "إضافة اختيارية: دومين .com + استضافة سحابية سريعة بـ $99.99/سنوياً",
          en: "Optional add-on: .com Domain + Managed Cloud Hosting at $99.99/yr",
        },
        features: {
          ar: [
            "تصميم متجر متجاوب عربي/إنجليزي (Mobile-First) مخصص بهويتك وألوان براندك",
            "رفع وتنسيق أول 15 منتجاً جاهزاً (صور + أسعار + مقاسات/ألوان + وصف)",
            "الدفع عند الاستلام (COD) + إتمام الطلب المباشر عبر واتساب + لوحة تحكم لعدد لا محدود من المنتجات",
            "ربط Meta Pixel الأساسي واختبار أحداث ViewContent و AddToCart و Purchase",
            "ملكية كاملة للمتجر وعمولة 0% على المبيعات للأبد",
          ],
          en: [
            "Mobile-first bilingual RTL/LTR store tailored to your brand identity",
            "Upload & format your first 15 ready-to-sell products with variants",
            "Cash on Delivery (COD) + WhatsApp checkout + admin panel for unlimited products",
            "Base Meta Pixel installation & ViewContent/AddToCart/Purchase testing",
            "Full ownership with 0% sales commission forever",
          ],
        },
        ctaLabel: { ar: "احجز باقة الانطلاق ($199)", en: "Book Launch Tier ($199)" },
      },
      {
        id: "ec-growth",
        name: { ar: "باقة النمو والربح", en: "Growth & Ads-Ready Store" },
        subtitle: {
          ar: "الأكثر طلباً — شاملة الدومين والاستضافة السنة الأولى مجاناً + التتبع وبوابات الدفع",
          en: "Most Popular — Year 1 Domain & Hosting FREE + Payments & Full Tracking",
        },
        priceLabel: { ar: "$399 لمرة واحدة", en: "$399 One-Time" },
        deliveryTime: { ar: "التسليم خلال 3 أيام", en: "Delivered in 3 Days" },
        hostingHighlight: {
          ar: "شامل دومين .com + استضافة سحابية للسنة الأولى مجاناً (بقيمة $99.99)",
          en: "Includes Year 1 .com Domain + Cloud Hosting FREE ($99.99 Value)",
        },
        recommended: true,
        features: {
          ar: [
            "كل مزايا باقة الانطلاق مع تحسين كامل لصفحات المنتجات وسرعة التحويل (CRO)",
            "دومين .com رسمي + استضافة سحابية Cloudflare CDN + شهادة SSL + نسخ احتياطي للسنة الأولى مجاناً (ثم $99.99/سنة)",
            "ربط بوابات الدفع والتقسيط والشحن (مدى، Apple Pay، Tabby، Tamara، Paymob، Kashier، Tap)",
            "ربط التتبّع الكامل: Meta Pixel + Server-Side CAPI + GA4 Enhanced E-Commerce + GTM",
            "تهيئة SEO تقنية + 3 بنرات إعلانية احترافية جاهزة لحملات الإطلاق",
          ],
          en: [
            "Everything in Launch + high-converting product pages & checkout CRO",
            "Year 1 .com Domain + Cloudflare CDN Hosting + SSL + backups FREE ($99.99/yr from Year 2)",
            "Full payment, BNPL & shipping sync (Mada, Apple Pay, Tabby, Tamara, Paymob, Kashier, Tap)",
            "Verified Meta Pixel + Server-Side CAPI + GA4 Enhanced E-Commerce + GTM",
            "Technical SEO baseline + 3 launch promotional banners ready for ads",
          ],
        },
        ctaLabel: { ar: "احجز باقة النمو ($399)", en: "Book Growth Tier ($399)" },
      },
      {
        id: "ec-ecosystem",
        name: { ar: "باقة المنظومة الشاملة + AI", en: "Full Commerce Ecosystem + AI" },
        subtitle: {
          ar: "متجر + تطبيق جوال PWA + موظف مبيعات AI + 3 فيديوهات إعلانية جاهزة للتشغيل",
          en: "Store + PWA App + 24/7 AI Sales Assistant + 3 Ad Creatives",
        },
        priceLabel: { ar: "$749 لمرة واحدة", en: "$749 One-Time" },
        deliveryTime: { ar: "التسليم خلال 5 أيام", en: "Delivered in 5 Days" },
        hostingHighlight: {
          ar: "شامل دومين .com + استضافة سحابية للسنة الأولى مجاناً (بقيمة $99.99)",
          en: "Includes Year 1 .com Domain + Cloud Hosting FREE ($99.99 Value)",
        },
        features: {
          ar: [
            "كل مزايا باقة النمو + رفع وتنسيق حتى 35 منتجاً جاهزاً بالكتالوج الكامل",
            "تطبيق متجر قابل للتثبيت على الجوال (PWA) جاهز للتجربة السريعة والشراء المتكرر",
            "مساعد مبيعات بالذكاء الاصطناعي (AI Assistant) للرد على استفسارات المنتجات والأسعار 24/7",
            "3 فيديوهات إعلانية قصيرة جاهزة لحملات Meta و TikTok و Snapchat + خارطة إطلاق الميديا باينج",
            "دومين .com + استضافة سحابية للسنة الأولى مجاناً (التجديد السنوي $99.99)",
          ],
          en: [
            "Everything in Growth + upload up to 35 ready-to-sell products",
            "Installable mobile shopping app experience (PWA) built for repeat orders",
            "24/7 AI Sales Assistant handling product, sizing & delivery questions automatically",
            "3 short ad creatives ready for Meta, TikTok & Snapchat + paid launch roadmap",
            "Year 1 .com Domain + Managed Cloud Hosting FREE ($99.99/yr renewal)",
          ],
        },
        ctaLabel: { ar: "اطلب المنظومة الشاملة ($749)", en: "Request Full Ecosystem ($749)" },
      },
    ],
    workflowSteps: [
      {
        title: { ar: "استلام الهوية والمنتجات", en: "Brief & 15-Product Onboarding" },
        description: {
          ar: "ترسل لنا الشعار، الألوان، الدومين المفضّل، وصور وأسعار أول 15 منتجاً عبر نموذج مبسط.",
          en: "Share your brand identity, preferred domain, and details for your first 15 products.",
        },
      },
      {
        title: { ar: "التخصيص ورفع المنتجات والدفع", en: "Build, Catalog & Gateways" },
        description: {
          ar: "تخصيص الواجهة ورفع المنتجات وضبط الدفع عند الاستلام وبوابات الدفع والشحن في مصر والخليج.",
          en: "Customize the storefront, upload products, and connect COD, payments, and couriers.",
        },
      },
      {
        title: { ar: "ربط التتبّع والاختبار الكامل", en: "Pixel, CAPI, GA4 & QA" },
        description: {
          ar: "ربط Meta Pixel و CAPI و GA4 و GTM وتجربة مسار الشراء بالكامل على الموبايل قبل الإطلاق.",
          en: "Verify every funnel event across Pixel, CAPI, and GA4 on real mobile checkouts.",
        },
      },
      {
        title: { ar: "التسليم وفيديو التدريب", en: "Handover & Training Video" },
        description: {
          ar: "استلام المتجر جاهزاً على دومينك مع فيديو شرح 5 دقائق لإدارة الطلبات وإضافة منتجات بلا حدود.",
          en: "Go live on your domain with a concise walkthrough video for managing orders and products.",
        },
      },
    ],
    relatedProjectSlugs: ["nalx-app", "aqrak-com"],
    platformsOrTools: [
      "Next.js Commerce",
      "Cloudflare CDN & SSL",
      "Meta Pixel + CAPI",
      "GA4 + GTM",
      "Paymob & Kashier",
      "Mada, Apple Pay, Tabby & Tamara",
    ],
    faqs: [
      {
        question: {
          ar: "ماذا تقصدون بـ «15 منتجاً جاهزاً»؟ وهل يمكنني إضافة منتجات أكثر لاحقاً؟",
          en: "What does '15 ready-to-sell products' mean, and can I add more later?",
        },
        answer: {
          ar: "نحن لا نسلمك متجراً فارغاً؛ تقوم بإرسال صور وأسعار أول 15 منتجاً لديك، ونحن نقوم بتحسين الصور وكتابة وصف بيعي منظم وضبط المقاسات والألوان والأقسام لتبدأ إعلاناتك فور الاستلام. وبعدها يمكنك إضافة عدد لا محدود من المنتجات بنفسك بسهولة من لوحة التحكم عبر الموبايل.",
          en: "Instead of handing over an empty shell, we optimize imagery, write structured copy, and configure variants for your first 15 products so you can launch ads on day one. Afterward, you can add unlimited products yourself anytime from the mobile dashboard.",
        },
      },
      {
        question: {
          ar: "هل توجد عمولة على المبيعات؟ وما تفاصيل عرض الـ $99.99 سنوياً للدومين والاستضافة؟",
          en: "Are there sales commissions? What is included in the $99.99/yr domain & hosting offer?",
        },
        answer: {
          ar: "عمولة المبيعات 0% للأبد. ولراحتك التامة، نوفر باقة تشغيل سنوية بـ $99.99/سنة ($8.33 شهرياً فقط) تشمل تسجيل/ربط الدومين الرسمي .com + استضافة سحابية مدعومة بـ Cloudflare CDN وSSL ونسخ احتياطي دوري مهيأة لتحمل ذروة الحملات الإعلانية (حتى 100,000+ زيارة شهرية) — وتكون مجانية للسنة الأولى ضمن باقتي النمو والمنظومة الشاملة.",
          en: "You keep 100% of every sale (0% commission). Our optional $99.99/year ($8.33/mo) managed infrastructure bundle covers your .com domain, Cloudflare CDN cloud hosting, SSL, and periodic backups engineered for ad campaign peaks (100,000+ monthly visits)—and Year 1 is included FREE in Growth & Ecosystem tiers.",
        },
      },
      {
        question: {
          ar: "ما بوابات الدفع والشحن المدعومة في مصر والسعودية والإمارات؟",
          en: "Which payment and shipping gateways are supported across Egypt & GCC?",
        },
        answer: {
          ar: "يدعم المتجر الدفع عند الاستلام (COD) والطلب السريع عبر واتساب مباشرة في كل الباقات، وفي باقتي النمو والمنظومة الشاملة نربط بوابات الدفع والتقسيط الرسمية مثل Paymob و Kashier و Fawry في مصر، و مدى و Apple Pay و Tabby و Tamara و Tap و Stripe في السعودية والإمارات وقطر والكويت.",
          en: "All tiers include Cash on Delivery (COD) and direct WhatsApp ordering. Growth and Ecosystem tiers add official gateways: Paymob, Kashier & Fawry in Egypt, plus Mada, Apple Pay, Tabby, Tamara, Tap & Stripe across KSA, UAE, Qatar, and Kuwait.",
        },
      },
      {
        question: {
          ar: "كيف يتم الدفع وكم يستغرق تسليم المتجر الفعلي؟",
          en: "How do timeline and milestone payments work?",
        },
        answer: {
          ar: "باقة الانطلاق تُسلّم خلال 48 ساعة، وباقة النمو خلال 3 أيام عمل من استلام الهوية والمنتجات. نظام الدفع 50% عربون بدء التنفيذ و50% عند المعاينة النهائية والتأكد من عمل كل شيء قبل الربط على دومينك الرسمي.",
          en: "Rapid Launch delivers in 48 hours and Growth delivers in 3 business days once your logo and initial products arrive. Payment is split cleanly: 50% deposit to start and 50% upon live preview approval before final domain launch.",
        },
      },
    ],
    whatsappPrefill: "مرحبًا أستاذ أحمد، أريد حجز متجر إلكتروني جاهز للإعلانات خلال 48 ساعة",
  },
  {
    slug: "web-design",
    iconSrc: "/brand/hero-icons/design.png",
    relatedExpertiseSlug: "ui-ux-design",
    metaTitle: {
      ar: "تصميم المواقع الإلكترونية وواجهات المستخدم UI/UX في مصر والسعودية والإمارات وقطر والكويت",
      en: "Luxury Web Design & UI/UX Architecture — Egypt, KSA, UAE, Qatar & Kuwait",
    },
    metaDescription: {
      ar: "تصميم مواقع إلكترونية فاخرة وواجهات مستخدم UI/UX على Figma بأعلى معايير الهوية البصرية وسرعة التحويل للشركات والمشروعات في مصر والسعودية والإمارات وقطر والكويت.",
      en: "Bespoke corporate web design, Figma UI/UX design systems, and high-converting landing pages engineered by Ahmed Elgarhy for Egypt and GCC leaders.",
    },
    keywords: [
      "تصميم المواقع",
      "تصميم موقع الكتروني",
      "مصمم مواقع",
      "تصميم مواقع في السعودية ومصر والإمارات",
      "تصميم واجهات المستخدم UI UX",
      "تصميم صفحة هبوط",
    ],
    eyebrow: {
      ar: "تصميم المواقع وتجربة المستخدم UI/UX",
      en: "Executive Web & UI/UX Design",
    },
    h1: {
      ar: "تصميم المواقع الإلكترونية وواجهات المستخدم (UI/UX) بهوية فاخرة تضاعف التحويل",
      en: "Bespoke Web Design & Conversion-Engineered UI/UX Across Egypt & GCC",
    },
    leadAnswer: {
      ar: "تصميم الموقع الإلكتروني هو الانطباع الأول الذي يحسم قرار المستثمر أو العميل خلال أول 3 ثوانٍ. يجمع أحمد الجارحي بين علم النفس التسويقي وتصميم واجهات المستخدم (UI/UX) على Figma ليبتكر مواقع شركات، بورتفوليو تنفيذية، وصفحات هبوط فاخرة متجاوبة بالكامل مع العربية (RTL) والإنجليزية (LTR) في مصر والسعودية والإمارات وقطر والكويت.",
      en: "A website earns or loses executive trust within 3 seconds. Ahmed Elgarhy combines behavioral marketing psychology with Figma UI/UX systems to craft bilingual RTL/LTR corporate websites and landing pages that elevate authority and lift conversion rates.",
    },
    regionalNote: {
      ar: "تصاميم عربية (RTL) وإنجليزية (LTR) متقنة تليق بالشركات والمؤسسات في مصر والسعودية والإمارات وقطر والكويت.",
      en: "Native Arabic RTL and English LTR typographic precision crafted for Egypt and Gulf enterprises.",
    },
    painPoints: {
      ar: [
        "تصاميم قوالب مكررة لا تعكس قيمة الشركة أو ثقلها أمام عملاء الخليج والشركات الكبرى",
        "تشوّه النصوص والاتجاهات عند التبديل بين العربية RTL والإنجليزية LTR على الهاتف",
        "جمال بصري منفصل عن سيكولوجية البيع مما يضعف طلبات التواصل الفعلية",
      ],
      en: [
        "Generic templates that fail to convey executive credibility to enterprise clients",
        "Broken layouts and typography mismatches between Arabic RTL and English LTR",
        "Aesthetic interfaces lacking clear visual hierarchy and conversion triggers",
      ],
    },
    deliverables: {
      ar: [
        "تصميم مواقع الشركات والمؤسسات والملفات التنفيذية بهوية حصرية غير مكررة",
        "بناء أنظمة التصميم الكاملة (Design Systems) والنماذج التفاعلية على Figma",
        "تصميم صفحات الهبوط (Landing Pages) الموجهة لرفع نسبة طلبات العملاء والمبيعات",
        "تصميم واجهات تطبيقات الموبايل (iOS & Android UI/UX) بتجربة استخدام سلسة",
        "مراجعة وإعادة تصميم المواقع القائمة لرفع الثقة وسرعة التصفح على الجوال",
      ],
      en: [
        "Bespoke corporate, portfolio, and brand flagship web designs",
        "Complete modular Figma Design Systems and clickable prototypes",
        "Conversion-focused landing pages built for paid media traffic",
        "Native-feeling iOS & Android mobile app UI/UX architecture",
        "UX audits and executive redesigns for existing digital products",
      ],
    },
    packages: [
      {
        id: "wd-landing",
        name: { ar: "باقة تصميم صفحة هبوط بيعية", en: "Sales Landing Page Design" },
        subtitle: {
          ar: "تصميم UI/UX عالي التحويل لحملات الإعلانات وإطلاق الخدمات",
          en: "Conversion-engineered landing page for paid campaigns",
        },
        features: {
          ar: [
            "هيكلة المحتوى التسويقي وتوزيع مناطق التحويل CTA",
            "تصميم متجاوب للديسك توب والموبايل على Figma",
            "مراعاة التباين اللوني وسرعة القراءة العربية RTL",
            "تسليم ملفات منظمة وجاهزة للبرمجة مباشرة",
          ],
          en: [
            "Persuasive wireframe & conversion CTA placement",
            "Desktop + Mobile responsive Figma design",
            "High-contrast Arabic RTL & LTR typography",
            "Developer-ready component specifications",
          ],
        },
        ctaLabel: { ar: "اطلب تصميم صفحة هبوط", en: "Request Landing Design" },
      },
      {
        id: "wd-corporate",
        name: { ar: "باقة تصميم موقع شركة / منصة متكاملة", en: "Full Corporate / Platform UI/UX" },
        subtitle: {
          ar: "نظام تصميم كامل وواجهات متعددة الصفحات بهوية بصرية فاخرة",
          en: "Complete multi-page Design System & clickable prototype",
        },
        recommended: true,
        features: {
          ar: [
            "بحث تجربة المستخدم وهيكلة خريطة الموقع Information Architecture",
            "نظام تصميم Design System متكامل الألوان والخطوط والمكوّنات",
            "تصميم ثنائي اللغة (عربي + إنجليزي) لكافة الصفحات الرئيسية",
            "نموذج تفاعلي Figma Prototype للمعاينة قبل البرمجة",
          ],
          en: [
            "UX research & full Information Architecture",
            "Reusable Figma Design System (tokens, typography, states)",
            "Bilingual Arabic & English screens for all core flows",
            "Interactive clickable Figma prototype",
          ],
        },
        ctaLabel: { ar: "اختر باقة الموقع الكامل", en: "Choose Full UI/UX Package" },
      },
      {
        id: "wd-product",
        name: { ar: "تصميم تطبيقات ومنصات SaaS", en: "Mobile App & SaaS Product UX" },
        subtitle: {
          ar: "تصميم واجهات تطبيقات الهواتف ولوحات التحكم المعقدة",
          en: "End-to-end iOS/Android & SaaS dashboard UI/UX",
        },
        features: {
          ar: [
            "خرائط تدفق المستخدم User Flows لكل شاشة وحالة",
            "واجهات iOS & Android متوافقة مع إرشادات Apple و Google",
            "تصميم لوحات التحكم الإدارية والتقارير التفاعلية",
            "جلسات مراجعة مباشرة وتنسيق كامل مع فريق التطوير",
          ],
          en: [
            "Complete user flows & edge-case screen states",
            "Apple HIG & Material-compliant mobile UI",
            "Executive SaaS & admin dashboard layouts",
            "Direct developer handoff & QA alignment",
          ],
        },
        ctaLabel: { ar: "اطلب تصميم منتج رقمي", en: "Request Product UX" },
      },
    ],
    workflowSteps: [
      {
        title: { ar: "اكتشاف الهوية والجمهور", en: "Brand & Audience Discovery" },
        description: {
          ar: "تحديد الشخصية البصرية والأهداف البيعية لكل صفحة وشريحة زوار.",
          en: "Define brand positioning, buyer persona, and page goals.",
        },
      },
      {
        title: { ar: "الهيكلة وتدفق المستخدم", en: "Wireframing & User Flows" },
        description: {
          ar: "بناء الهيكل المنطقي للمحتوى وترتيب نقاط الإقناع قبل اختيار الألوان.",
          en: "Establish clear content hierarchy and conversion flow first.",
        },
      },
      {
        title: { ar: "التصميم البصري ونظام Figma", en: "Visual Craft & Design System" },
        description: {
          ar: "تطبيق الهوية اللونية والخطوط والمكونات التفاعلية بدقة متناهية.",
          en: "Craft high-precision visual screens and modular components.",
        },
      },
      {
        title: { ar: "المراجعة والتسليم الهندسي", en: "Prototype Review & Handoff" },
        description: {
          ar: "اختبار النموذج التفاعلي وتجهيزه للتنفيذ البرمجي بأعلى جودة.",
          en: "Validate clickable flows and hand off clean engineering specs.",
        },
      },
    ],
    relatedProjectSlugs: ["elmuslim-app", "aqrak-com", "goldprice-day"],
    platformsOrTools: ["Figma", "Design Systems", "Adobe Illustrator", "Adobe Photoshop", "RTL/LTR Typography", "CRO Architecture"],
    faqs: [
      {
        question: {
          ar: "هل يشمل تصميم الموقع التوافق الكامل مع الجوال واللغتين العربية والإنجليزية؟",
          en: "Does web design include full mobile responsiveness and bilingual Arabic/English support?",
        },
        answer: {
          ar: "نعم بالتأكيد، كل موقع يُصمم بمعيار Mobile-First مع ضبط كامل لاتجاه القراءة العربي (RTL) والإنجليزي (LTR) ليظهر بنفس الفخامة والوضوح على جميع الشاشات.",
          en: "Yes—every interface is crafted Mobile-First with native RTL Arabic and LTR English typographic balance across desktop, tablet, and smartphone viewports.",
        },
      },
    ],
    whatsappPrefill: "مرحبًا أستاذ أحمد، أرغب في تصميم موقع إلكتروني / واجهة UI/UX احترافية",
  },
  {
    slug: "web-development",
    iconSrc: "/brand/hero-icons/software.png",
    relatedExpertiseSlug: "software-development",
    metaTitle: {
      ar: "برمجة المواقع والأنظمة والمنصات السحابية Full-Stack في مصر والسعودية والإمارات وقطر والكويت",
      en: "Full-Stack Web Development & SaaS Engineering — Egypt & GCC",
    },
    metaDescription: {
      ar: "خدمات برمجة المواقع الإلكترونية، منصات SaaS، ولوحات التحكم المخصصة بأحدث تقنيات Next.js و React و Node.js و Laravel بسرعة 99/100 وتوافق كامل مع SEO في مصر والخليج.",
      en: "Production full-stack web development, custom SaaS platforms, and cloud admin dashboards built with Next.js, TypeScript, Node.js, and Laravel across Egypt & GCC.",
    },
    keywords: [
      "برمجة المواقع",
      "برمجة موقع الكتروني",
      "مبرمج مواقع محترف",
      "تطوير المواقع الإلكترونية",
      "برمجة مواقع في السعودية ومصر والإمارات",
      "برمجة لوحة تحكم ونظام SaaS",
    ],
    eyebrow: {
      ar: "برمجة المواقع والأنظمة Full-Stack",
      en: "Full-Stack Web Engineering",
    },
    h1: {
      ar: "برمجة المواقع الإلكترونية والمنصات والأنظمة السحابية بأداء فائق وأمان متكامل",
      en: "Custom Web Development, SaaS Platforms & Enterprise Dashboards",
    },
    leadAnswer: {
      ar: "برمجة الموقع الحديث تتجاوز القوالب الجاهزة البطيئة إلى هندسة برمجية حقيقية تحقق سرعة تحميل أقل من ثانية وتوافقًا مثاليًا مع محركات البحث (SEO) وأمانًا سحابيًا متقدمًا. يطوّر أحمد الجارحي مواقع الشركات، بوابات العملاء، أنظمة CRM، ومنصات SaaS كاملة باستخدام Next.js و React و TypeScript و Node.js و Laravel وقواعد البيانات السحابية لعملاء مصر والسعودية والإمارات وقطر والكويت.",
      en: "Modern web engineering goes beyond slow templates to deliver sub-second performance, clean technical SEO, and enterprise security. Ahmed Elgarhy architects custom websites, client portals, CRM systems, and SaaS platforms using Next.js, TypeScript, Node.js, and Laravel.",
    },
    regionalNote: {
      ar: "استضافات سحابية سريعة متوافقة مع الزوار في مصر والخليج العربي مع دعم كامل لبوابات الدفع المحلية والدولية.",
      en: "Low-latency cloud deployments optimized for Egypt and GCC traffic with local and global payment integrations.",
    },
    painPoints: {
      ar: [
        "بطء المواقع المبنية بقوالب جاهزة مثقلة بالإضافات مما يضر الترتيب في Google ويزيد تكلفة الإعلانات",
        "ثغرات الأمان وصعوبة تطوير الميزات الخاصة لغياب بنية برمجية نظيفة",
        "عدم ربط الموقع بأنظمة التتبع والمصادقة ولوحة التحكم المركزية للشركة",
      ],
      en: [
        "Bloated template websites hurting Core Web Vitals, SEO rankings, and ad CPC",
        "Fragile plugins and security risks limiting custom business workflows",
        "Lack of integrated client portals, analytics attribution, and cloud admin control",
      ],
    },
    deliverables: {
      ar: [
        "برمجة مواقع شركات ومنصات مخصصة بالكامل باستخدام Next.js و TypeScript و Laravel",
        "بناء لوحات تحكم إدارية (Admin Panels) وبوابات عملاء ونظم CRM متكاملة",
        "تهيئة برمجية كاملة للسيو (SSR/SSG، Schema JSON-LD، سرعة Core Web Vitals)",
        "ربط قواعد البيانات المؤمّنة (PostgreSQL، MySQL، Firebase، MongoDB) والـ APIs",
        "إعداد الخوادم السحابية (Linux VPS / Docker / Cloud) مع نسخ احتياطي وحماية SSL",
      ],
      en: [
        "Custom corporate websites & SaaS platforms built on Next.js, TypeScript, and Laravel",
        "Role-based Admin Dashboards, Client Portals, and integrated CRM workflows",
        "Technical SEO engineering (SSR/SSG, JSON-LD Schema, 99/100 Core Web Vitals)",
        "Secure PostgreSQL, MySQL, Firebase, and MongoDB database & REST API layers",
        "Containerized cloud deployments on Linux VPS, Docker, and edge infrastructure",
      ],
    },
    packages: [
      {
        id: "dev-landing",
        name: { ar: "باقة برمجة موقع تعريفي / لاندينج بيدج", en: "High-Speed Web & Landing Build" },
        subtitle: {
          ar: "موقع Next.js فائق السرعة مع تتبع GA4 و Pixel ونظام SEO",
          en: "Sub-second Next.js site with SEO, GA4 & Meta Pixel",
        },
        features: {
          ar: [
            "برمجة نظيفة بـ Next.js + TypeScript متجاوبة 100%",
            "بنية SEO متكاملة (Sitemap, Robots, JSON-LD, OpenGraph)",
            "ربط GTM و GA4 و Meta Pixel و نماذج حجز العملاء",
            "نشر رسمي على السيرفر أو السحابة مع شهادة SSL",
          ],
          en: [
            "Clean Next.js + TypeScript responsive engineering",
            "Complete Technical SEO (Sitemap, Robots, JSON-LD, OG)",
            "GTM, GA4, Meta Pixel & lead form integration",
            "Production cloud/VPS deployment with SSL",
          ],
        },
        ctaLabel: { ar: "اطلب برمجة موقع", en: "Request Website Build" },
      },
      {
        id: "dev-platform",
        name: { ar: "باقة المنصة المتكاملة ولوحة التحكم", en: "Full Platform + Admin Dashboard" },
        subtitle: {
          ar: "موقع ثنائي اللغة + قاعدة بيانات + لوحة إدارة ومحتوى",
          en: "Bilingual platform + cloud database + role-based admin",
        },
        recommended: true,
        features: {
          ar: [
            "واجهة ثنائية اللغة (عربي RTL / إنجليزي LTR)",
            "لوحة تحكم إدارية لإدارة المحتوى والعملاء والرسائل",
            "تسجيل دخول آمن (Google / Apple / Email) وصلاحيات مستخدمين",
            "ربط سحابي متكامل مع تحسين الأداء وأمان البيانات",
          ],
          en: [
            "Bilingual Arabic RTL & English LTR architecture",
            "Admin Control Center for content, leads & messaging",
            "Secure Auth (Google / Apple / Email) & role guards",
            "Cloud database security rules & high-speed caching",
          ],
        },
        ctaLabel: { ar: "اختر باقة المنصة", en: "Choose Platform Package" },
      },
      {
        id: "dev-saas",
        name: { ar: "أنظمة SaaS ومنصات الأعمال الكبرى", en: "Custom SaaS & Enterprise Systems" },
        subtitle: {
          ar: "هندسة أنظمة مخصصة، APIs، بوابات دفع، وبنية عالية التوسع",
          en: "Bespoke SaaS, API ecosystems & high-availability cloud infra",
        },
        features: {
          ar: [
            "هندسة معمارية قابلة للتوسع لمئات الآلاف من الزيارات",
            "تكاملات الدفع، الخرائط، الفوترة، وخدمات الطرف الثالث",
            "تجهيز بنية سحابية (VPS / Docker / Cloudflare) عالية الاعتمادية",
            "ملكية 100% للكود المصدري مع توثيق تقني كامل",
          ],
          en: [
            "Scalable architecture engineered for high-volume traffic",
            "Payment, mapping, invoicing & third-party API integrations",
            "Production VPS / Docker / Cloudflare deployment",
            "100% source code ownership & technical documentation",
          ],
        },
        ctaLabel: { ar: "اطلب نظام مخصّص", en: "Request Enterprise System" },
      },
    ],
    workflowSteps: [
      {
        title: { ar: "المعمارية وقواعد البيانات", en: "Architecture & Data Modeling" },
        description: {
          ar: "تحديد البنية التقنية وقواعد البيانات وصلاحيات الأمان قبل كتابة أول سطر كود.",
          en: "Design schema, API boundaries, and security rules upfront.",
        },
      },
      {
        title: { ar: "التطوير الأمامي والخلفي", en: "Full-Stack Implementation" },
        description: {
          ar: "بناء الواجهات والـ APIs ولوحات التحكم بمعايير TypeScript النظيفة.",
          en: "Build responsive UI, APIs, and dashboards with strict TypeScript.",
        },
      },
      {
        title: { ar: "ضبط السيو والتتبع والاختبار", en: "SEO, Tracking & QA Audits" },
        description: {
          ar: "اختبار الأداء والاستجابة على الجوال وضبط Schema JSON-LD وأحداث التحويل.",
          en: "Verify Core Web Vitals, 0px overflow, JSON-LD & tracking events.",
        },
      },
      {
        title: { ar: "النشر والتشغيل الرسمي", en: "Production Launch & Handoff" },
        description: {
          ar: "إطلاق المشروع على الدومين الرسمي مع SSL وربطه بأدوات جوجل والتحليلات.",
          en: "Deploy to production domain with SSL, Search Console & monitoring.",
        },
      },
    ],
    relatedProjectSlugs: ["goldprice-day", "aqrak-com", "nalx-app"],
    platformsOrTools: ["Next.js", "React", "TypeScript", "Node.js", "Laravel", "PostgreSQL & Firebase", "Docker & Linux VPS"],
    faqs: [
      {
        question: {
          ar: "هل أمتلك الكود البرمجي الكامل للموقع بعد التسليم؟",
          en: "Do I receive 100% ownership of the source code upon delivery?",
        },
        answer: {
          ar: "نعم، تحصل على ملكية كاملة بنسبة 100% للكود البرمجي وقواعد البيانات وحسابات الاستضافة والدومين، مع كود نظيف وموثّق قابل للتطوير والتوسع المستقبلي.",
          en: "Yes—you retain 100% ownership of the clean, documented source code, databases, hosting infrastructure, and domain with zero vendor lock-in.",
        },
      },
    ],
    whatsappPrefill: "مرحبًا أستاذ أحمد، أرغب في برمجة موقع إلكتروني / نظام ويب مخصص",
  },
  {
    slug: "mobile-apps",
    iconSrc: "/brand/hero-icons/ai.png",
    relatedExpertiseSlug: "software-development",
    metaTitle: {
      ar: "برمجة تطبيقات الموبايل (App Store • Google Play • AppGallery) في مصر والسعودية والإمارات وقطر والكويت",
      en: "Mobile App Development (App Store, Google Play & AppGallery) — Egypt & GCC",
    },
    metaDescription: {
      ar: "برمجة وتطوير تطبيقات الهواتف الذكية للآيفون (App Store) والأندرويد (Google Play) وهواوي (AppGallery) بتقنيات Flutter و React Native ولوحة تحكم سحابية كاملة في مصر والخليج.",
      en: "End-to-end iOS (App Store), Android (Google Play), and Huawei (AppGallery) mobile app development using Flutter & React Native with scalable cloud backends across Egypt & GCC.",
    },
    keywords: [
      "برمجة تطبيقات",
      "برمجة تطبيق جوال",
      "برمجة تطبيق ايفون اب ستور",
      "برمجة تطبيق اندرويد جوجل بلاي",
      "برمجة تطبيق هواوي اب جاليري",
      "تصميم وبرمجة تطبيقات في السعودية ومصر والإمارات",
      "App Store Google Play AppGallery",
    ],
    eyebrow: {
      ar: "برمجة تطبيقات الهواتف الذكية",
      en: "Mobile Application Engineering",
    },
    h1: {
      ar: "برمجة تطبيقات الموبايل ونشرها رسميًا على App Store و Google Play و AppGallery",
      en: "Mobile App Development for Apple App Store, Google Play & Huawei AppGallery",
    },
    leadAnswer: {
      ar: "نبرمج تطبيقات موبايل متكاملة وسريعة الاستجابة تعمل بسلاسة على أنظمة iOS و Android و Huawei مع رفعها واعتمادها رسميًا على متاجر App Store (أب ستور) و Google Play (جوجل بلاي) و Huawei AppGallery (أب جاليري). تشمل الخدمة تصميم واجهة المستخدم UI/UX، البرمجة بـ Flutter أو React Native، بناء الـ Backend ولوحة التحكم السحابية، وربط الإشعارات والدفع الإلكتروني لرواد الأعمال والشركات في مصر والسعودية والإمارات وقطر والكويت.",
      en: "We engineer high-performance mobile apps published seamlessly to Apple App Store, Google Play, and Huawei AppGallery using Flutter and React Native—complete with UI/UX design, cloud backend APIs, push notifications, payment gateways, and admin dashboards for Egypt and GCC ventures.",
    },
    regionalNote: {
      ar: "خبرة كاملة في متطلبات النشر والاعتماد على App Store و Google Play و AppGallery مع دعم الدفع الإلكتروني الخليجي والمصري.",
      en: "Full publishing compliance for App Store, Google Play, and Huawei AppGallery with regional payment & Arabic RTL excellence.",
    },
    painPoints: {
      ar: [
        "رفض التطبيقات في مراجعة App Store أو Google Play بسبب مشاكل في الصلاحيات أو السياسات",
        "بطء التطبيق وتعليقه على أجهزة الأندرويد المتوسطة أو ضعف تناسق الواجهة العربية RTL",
        "تطوير تطبيق بدون لوحة تحكم سحابية مرنة أو نظام إشعارات وتحليلات حقيقي",
      ],
      en: [
        "Store rejections on Apple App Store or Google Play over compliance gaps",
        "Sluggish mobile performance and broken Arabic RTL alignment",
        "Apps built without real-time admin control, push alerts, or analytics",
      ],
    },
    deliverables: {
      ar: [
        "برمجة تطبيقات iOS و Android و Huawei بقاعدة كود قوية باستخدام Flutter أو React Native",
        "تصميم تجربة مستخدم (UI/UX) عربية وإنجليزية سلسة وسريعة الاستجابة",
        "بناء الخادم الخلفي (Backend API) ولوحة تحكم ويب شاملة لإدارة التطبيق والمستخدمين",
        "ربط الإشعارات الفورية (Push Notifications)، الخرائط، وبوابات الدفع الإلكتروني",
        "تجهيز الحسابات والرفع الرسمي والاعتماد على App Store و Google Play و AppGallery",
      ],
      en: [
        "Cross-platform iOS, Android & Huawei mobile apps built with Flutter or React Native",
        "Polished bilingual Arabic RTL & English LTR mobile UI/UX design",
        "Scalable cloud Backend APIs and real-time Web Admin Control Panel",
        "Push notifications, live maps, chat, and regional payment gateway integrations",
        "Complete store submission and approval handling for App Store, Google Play & AppGallery",
      ],
    },
    packages: [
      {
        id: "app-mvp",
        name: { ar: "باقة التطبيق الأساسي (MVP)", en: "MVP Mobile Launch" },
        subtitle: {
          ar: "إطلاق سريع لفكرة التطبيق على iOS و Android لاختبار السوق",
          en: "Fast iOS & Android launch to validate your product",
        },
        features: {
          ar: [
            "تصميم UI/UX أساسي متوافق مع الجوال واللغة العربية",
            "برمجة الميزات الجوهرية بـ Flutter أو React Native",
            "تسجيل دخول آمن (Google / Apple / Email) وقاعدة بيانات سحابية",
            "رفع التطبيق على Google Play و Apple App Store",
          ],
          en: [
            "Clean mobile-first bilingual UI/UX",
            "Core MVP build on Flutter or React Native",
            "Google / Apple / Email Auth + cloud backend",
            "Publishing to Google Play & Apple App Store",
          ],
        },
        ctaLabel: { ar: "اطلب باقة MVP", en: "Request MVP Build" },
      },
      {
        id: "app-full",
        name: { ar: "باقة التطبيق المتكامل + لوحة التحكم", en: "Full Production App + Admin" },
        subtitle: {
          ar: "تطبيق كامل الميزات للخدمات، التجارة، الحجز، أو المحتوى",
          en: "Full commercial app with backend, payments & 3-store publishing",
        },
        recommended: true,
        features: {
          ar: [
            "تطبيق iOS و Android و Huawei بواجهة فاخرة وأداء سلس",
            "لوحة تحكم ويب شاملة لإدارة المحتوى والطلبات والمستخدمين",
            "ربط الإشعارات الفورية Push، الخرائط، وبوابات الدفع",
            "رفع واعتماد رسمي على App Store و Google Play و AppGallery",
          ],
          en: [
            "iOS, Android & Huawei app with native-grade performance",
            "Full Web Admin Control Center for users, content & orders",
            "Push notifications, maps & regional payment gateways",
            "Official release on App Store, Google Play & AppGallery",
          ],
        },
        ctaLabel: { ar: "اختر باقة التطبيق الكامل", en: "Choose Full App Package" },
      },
      {
        id: "app-enterprise",
        name: { ar: "تطبيقات متعددة الأطراف (سائق/عميل/تاجر)", en: "Multi-App Ecosystem" },
        subtitle: {
          ar: "منظومة تطبيقات مترابطة للمتاجر الكبرى والخدمات اللوجستية",
          en: "Multi-role apps (Customer, Vendor, Driver) + real-time ops",
        },
        features: {
          ar: [
            "بناء تطبيقات مترابطة حسب الأدوار مع تحديث لحظي Real-time",
            "تتبع الطلبات والخرائط والمحافظ المالية والعمولات",
            "إعداد السيرفرات السحابية والنسخ الاحتياطي وتأمين البيانات",
            "دعم تقني وتطوير مستمر بعد الإطلاق",
          ],
          en: [
            "Multi-role synced mobile apps with real-time state",
            "Live tracking, wallets, commissions & dispatch flows",
            "Hardened cloud infrastructure & automated backups",
            "Post-launch technical SLA & roadmap scaling",
          ],
        },
        ctaLabel: { ar: "اطلب منظومة تطبيقات", en: "Request Multi-App Quote" },
      },
    ],
    workflowSteps: [
      {
        title: { ar: "تصميم الشاشات وتجربة الاستخدام", en: "UX Flows & Mobile UI" },
        description: {
          ar: "رسم كل شاشات التطبيق وتجربة المستخدم العربية والإنجليزية قبل البرمجة.",
          en: "Design complete mobile screens and bilingual user flows.",
        },
      },
      {
        title: { ar: "بناء التطبيق والـ Backend", en: "App & Cloud Backend Build" },
        description: {
          ar: "تطوير التطبيق ولوحة التحكم وربط قواعد البيانات والدفع والإشعارات.",
          en: "Develop Flutter/React Native app, APIs, payments & notifications.",
        },
      },
      {
        title: { ar: "اختبار الأجهزة والأداء", en: "Device & Security Testing" },
        description: {
          ar: "فحص التطبيق على مختلف قياسات iOS و Android وضمان استقراره.",
          en: "Test thoroughly across physical iOS & Android viewports.",
        },
      },
      {
        title: { ar: "النشر والاعتماد في المتاجر", en: "3-Store Publishing & Launch" },
        description: {
          ar: "تجهيز ملفات البناء والمتاجر ومتابعة المراجعة حتى النشر الرسمي.",
          en: "Submit and pass reviews on App Store, Google Play & AppGallery.",
        },
      },
    ],
    relatedProjectSlugs: ["nalx-app", "elmuslim-app"],
    platformsOrTools: ["Flutter", "React Native", "Apple App Store", "Google Play Console", "Huawei AppGallery", "Firebase & Node.js"],
    faqs: [
      {
        question: {
          ar: "هل تشمل الخدمة رفع التطبيق واعتماده على أب ستور وجوجل بلاي وأب جاليري؟",
          en: "Does the service include publishing to App Store, Google Play, and Huawei AppGallery?",
        },
        answer: {
          ar: "نعم بالكامل، نتولى تجهيز كافة ملفات البناء والسياسات والصور التعريفية ومتابعة المراجعة الفنية حتى ظهور التطبيق رسميًا وقابليته للتحميل على Apple App Store و Google Play و Huawei AppGallery.",
          en: "Yes—we handle builds, compliance guidelines, store assets, and review resolution until your app is officially live on Apple App Store, Google Play, and Huawei AppGallery.",
        },
      },
    ],
    whatsappPrefill: "مرحبًا أستاذ أحمد، أرغب في برمجة تطبيق موبايل ونشره على App Store و Google Play و AppGallery",
  },
  {
    slug: "game-development",
    iconSrc: "/brand/hero-icons/software.png",
    relatedExpertiseSlug: "software-development",
    metaTitle: {
      ar: "تصميم وبرمجة الألعاب (موبايل iOS و Android وألعاب ويب تفاعلية) في مصر والخليج",
      en: "Game Design & Development (Mobile iOS/Android & Web Games) — Egypt & GCC",
    },
    metaDescription: {
      ar: "تصميم وبرمجة ألعاب الهواتف الذكية والألعاب التفاعلية 2D/3D والـ Gamification للعلامات التجارية والشركات في مصر والسعودية والإمارات وقطر والكويت.",
      en: "Custom 2D/3D mobile and web game design & engineering, Unity/HTML5 builds, and branded gamification experiences for Egypt and GCC brands.",
    },
    keywords: [
      "تصميم وبرمجة العاب",
      "برمجة العاب موبايل",
      "تطوير العاب",
      "تصميم العاب 2D 3D",
      "برمجة العاب اندرويد وايفون",
      "العاب تسويقية للعلامات التجارية",
    ],
    eyebrow: {
      ar: "تصميم وبرمجة الألعاب التفاعلية",
      en: "Game Design & Engineering",
    },
    h1: {
      ar: "تصميم وبرمجة الألعاب للموبايل والويب (2D / 3D) وتجارب التفاعل للعلامات التجارية",
      en: "Mobile, Web & Branded Game Design and Development Across Egypt & GCC",
    },
    leadAnswer: {
      ar: "نجمع في تصميم وبرمجة الألعاب بين ميكانيكا اللعب الممتعة (Game Mechanics)، الهندسة البرمجية السلسة بـ 60 إطاراً في الثانية، ونماذج تحقيق الدخل والاحتفاظ باللاعبين. سواء كنت تطلق لعبة موبايل مستقلة 2D/3D على App Store و Google Play أو لعبة تفاعلية سريعة في المتصفح (WebGL / HTML5) لحملة تسويقية لعلامتك التجارية في مصر والخليج، نبني التجربة كاملة من المفهوم الفني حتى النشر الرسمي.",
      en: "Our game engineering unites addictive core loops, smooth 60fps gameplay, and balanced monetization & retention systems. Whether launching an original 2D/3D mobile game on App Store & Google Play or an interactive WebGL branded campaign across Egypt and the GCC, we deliver end-to-end execution from concept art to store release.",
    },
    regionalNote: {
      ar: "تطوير ألعاب متوافقة مع الثقافة العربية والخليجية مع نشر رسمي على متاجر الموبايل أو دمج فوري داخل مواقع الحملات.",
      en: "Culturally resonant Arabic & English games built for mobile app stores or instant web campaign embeds.",
    },
    painPoints: {
      ar: [
        "برمجة ألعاب غير متوازنة الصعوبة أو بطيئة الأداء تُفقد اللاعبين في الدقائق الأولى",
        "عدم وضوح نموذج الربح (IAP / الإعلانات / الاشتراكات) أو تضرر تجربة اللعب بسببه",
        "حاجز التحميل في الألعاب التسويقية بدلاً من إتاحة اللعب الفوري عبر الويب والموبايل",
      ],
      en: [
        "Unbalanced gameplay loops or frame drops causing immediate player churn",
        "Poorly integrated monetization disrupting core player enjoyment",
        "Marketing games crippled by heavy download friction instead of instant play",
      ],
    },
    deliverables: {
      ar: [
        "تصميم فكرة اللعبة ووثيقة التوازن وميكانيكا اللعب (Game Design Document)",
        "تطوير ألعاب الموبايل 2D و 3D باستخدام Unity / C# أو محركات الويب التفاعلية",
        "تطوير ألعاب المتصفح السريعة (HTML5 / WebGL / Three.js) للحملات والمسابقات التسويقية",
        "برمجة أنظمة التقدّم، المستويات، لوحات الصدارة (Leaderboards)، واللعب الجماعي أو السحابي",
        "دمج المشتريات داخل التطبيق (IAP) وإعلانات المكافأة، والنشر على App Store و Google Play",
      ],
      en: [
        "Full Game Design Document (GDD), core loop balancing & progression economy",
        "2D & 3D mobile game engineering using Unity / C# or lightweight web engines",
        "Instant-play HTML5 / WebGL / Three.js games for high-engagement marketing campaigns",
        "Levels, achievements, cloud saves & real-time leaderboards",
        "In-App Purchases (IAP), rewarded ads & App Store / Google Play publishing",
      ],
    },
    packages: [
      {
        id: "game-playable",
        name: { ar: "باقة اللعبة التسويقية / الويب التفاعلية", en: "Interactive Web / Branded Game" },
        subtitle: {
          ar: "لعبة سريعة في المتصفح لزيادة تفاعل الحملات الإعلانية وجمع العملاء",
          en: "Instant HTML5/WebGL campaign game with leaderboard & lead capture",
        },
        features: {
          ar: [
            "تصميم هوية اللعبة متطابقة مع العلامة التجارية",
            "تعمل فوراً على متصفح الهاتف والديسك توب دون تحميل",
            "لوحة صدارة وتسجيل اللاعبين لربطها بالمكافآت أو القسائم",
            "تتبع كامل للتفاعل والبدء والانتهاء عبر GA4 و Meta Pixel",
          ],
          en: [
            "Custom game visuals matching your brand identity",
            "Instant zero-download mobile & desktop browser play",
            "Leaderboard & reward/coupon lead capture flow",
            "Full GA4 & Meta Pixel engagement event tracking",
          ],
        },
        ctaLabel: { ar: "اطلب لعبة تسويقية", en: "Request Branded Game" },
      },
      {
        id: "game-mobile",
        name: { ar: "باقة لعبة الموبايل الكاملة (iOS & Android)", en: "Full Mobile Game (iOS & Android)" },
        subtitle: {
          ar: "لعبة متكاملة بمستويات وتقدّم سحابي ونشر رسمي على المتاجر",
          en: "Complete 2D/3D game with progression, monetization & store release",
        },
        recommended: true,
        features: {
          ar: [
            "تصميم الشخصيات والبيئات والواجهات والمؤثرات الصوتية",
            "برمجة سلسة للمراحل ونظام التقدّم والحفظ السحابي",
            "دمج المشتريات داخل التطبيق (IAP) أو إعلانات المكافآت المتوازنة",
            "رفع واعتماد رسمي على Apple App Store و Google Play",
          ],
          en: [
            "Art direction, UI, VFX & sound integration",
            "Multi-level progression & cloud player profiles",
            "Balanced IAP / rewarded monetization architecture",
            "Full Apple App Store & Google Play publishing",
          ],
        },
        ctaLabel: { ar: "اختر باقة لعبة الموبايل", en: "Choose Mobile Game Package" },
      },
      {
        id: "game-multiplayer",
        name: { ar: "ألعاب متعددة اللاعبين ومنصات Gamification", en: "Multiplayer & Gamified Platforms" },
        subtitle: {
          ar: "تطوير ألعاب أونلاين أو تحويل المنصات التعليمية والتجارية إلى تجربة تفاعلية",
          en: "Real-time multiplayer games or custom enterprise gamification",
        },
        features: {
          ar: [
            "خوادم لعب جماعي فوري (Real-time Multiplayer) ومنع الغش",
            "لوحة تحكم لإدارة المواسم والمسابقات والبطولات والمكافآت",
            "تحليلات سلوك اللاعبين وتحسين الاحتفاظ اليومي (D1/D7/D30)",
            "توسع مستمر وإطلاق تحديثات موسمية",
          ],
          en: [
            "Real-time multiplayer networking & anti-cheat safeguards",
            "LiveOps admin panel for seasons, events & rewards",
            "Player retention telemetry (D1/D7/D30)",
            "Ongoing LiveOps updates & scaling support",
          ],
        },
        ctaLabel: { ar: "اطلب مشروع ألعاب متقدم", en: "Request Advanced Game Quote" },
      },
    ],
    workflowSteps: [
      {
        title: { ar: "الفكرة وميكانيكا اللعب (GDD)", en: "Concept & Core Loop Design" },
        description: {
          ar: "تحديد قواعد اللعب وعناصر المتعة وهيكل المستويات والربحية.",
          en: "Define core mechanics, difficulty curve, and economy design.",
        },
      },
      {
        title: { ar: "نموذج أولي قابل للعب (Prototype)", en: "Playable Prototype" },
        description: {
          ar: "بناء نسخة أولية سريعة لاختبار سلاسة التحكم ومتعة التجربة مبكراً.",
          en: "Validate controls, physics, and game feel with an early build.",
        },
      },
      {
        title: { ar: "الإنتاج الفني والبرمجي الكامل", en: "Full Art, Audio & Engineering" },
        description: {
          ar: "تطوير جميع المستويات والرسومات والمؤثرات وربط السيرفر والتحليلات.",
          en: "Produce final levels, assets, audio, backend & analytics.",
        },
      },
      {
        title: { ar: "الاختبار والنشر على المتاجر", en: "QA Polish & Store Launch" },
        description: {
          ar: "اختبار الأداء على الأجهزة المختلفة والنشر الرسمي على المتاجر والويب.",
          en: "Optimize FPS across devices and publish to stores or web.",
        },
      },
    ],
    relatedProjectSlugs: ["nalx-app", "elmuslim-app"],
    platformsOrTools: ["Unity & C#", "HTML5 / WebGL", "Three.js", "Flutter Flame", "Firebase / Cloud Sync", "App Store & Google Play"],
    faqs: [
      {
        question: {
          ar: "هل يمكن ربط اللعبة بحملة ميديا باينج أو جمع بيانات عملاء لعلامة تجارية؟",
          en: "Can a branded game be integrated with media buying and lead generation?",
        },
        answer: {
          ar: "نعم؛ نصمم ألعاب ويب سريعة (HTML5/WebGL) يفتحها العميل مباشرة من إعلان Meta أو TikTok أو Snapchat ليلعب ويحصل على خصم أو جائزة مقابل تسجيل بياناته، مما يرفع التفاعل ويخفض تكلفة العميل.",
          en: "Yes—we build instant HTML5/WebGL playable experiences linked directly from Meta, TikTok, or Snapchat ads, rewarding players with discount codes upon lead capture.",
        },
      },
    ],
    whatsappPrefill: "مرحبًا أستاذ أحمد، أرغب في تصميم وبرمجة لعبة تفاعلية / لعبة موبايل",
  },
  {
    slug: "motion-graphics",
    iconSrc: "/brand/expertise-icons/video-production.png",
    relatedExpertiseSlug: "video-production",
    metaTitle: {
      ar: "موشن جرافيك وفيديوهات إعلانية بيعية لحملات الميديا باينج في مصر والسعودية والإمارات وقطر والكويت",
      en: "Motion Graphics & High-Converting Video Ads — Egypt & GCC",
    },
    metaDescription: {
      ar: "إنتاج فيديوهات موشن جرافيك احترافية وإعلانات فيديو بيعية (2D/3D، ريلز، تيك توك، سناب شات، يوتيوب) مصممة خصيصاً لرفع نتائج حملات الميديا باينج في مصر والخليج.",
      en: "Executive 2D/3D motion graphics and performance video ads engineered to lower CPA and boost ROAS across Meta, TikTok, Snapchat, and YouTube in Egypt & GCC.",
    },
    keywords: [
      "موشن جرافيك",
      "تصميم فيديو موشن جرافيك",
      "فيديوهات اعلانية",
      "فيديو موشن جرافيك تسويقي",
      "موشن جرافيك السعودية ومصر والإمارات",
      "اعلانات ريلز وتيك توك",
    ],
    eyebrow: {
      ar: "موشن جرافيك والفيديوهات الإعلانية البيعية",
      en: "Motion Graphics & Performance Video",
    },
    h1: {
      ar: "إنتاج فيديوهات موشن جرافيك احترافية وإعلانات فيديو بيعية تصنع فرقاً في المبيعات",
      en: "Executive Motion Graphics & Conversion-Driven Video Ads Across Egypt & GCC",
    },
    leadAnswer: {
      ar: "في الميديا باينج الحديث، الإعلان المرئي هو الرافعة الأهم لتخفيض تكلفة النقرة وجذب انتباه العميل في أول 3 ثوانٍ. ننتج فيديوهات موشن جرافيك احترافية (2D و 3D) تجمع بين كتابة السكربت البيعي المقنع، الستوري بورد المتقن، التحريك السينمائي، والتعليق الصوتي باللهجات العربية والخليجية والإنجليزية، بجميع المقاسات المطلوبة لحملات Meta Reels و TikTok و Snapchat و YouTube وصفحات الهبوط.",
      en: "In modern performance marketing, creative video is the strongest lever to win the first 3-second hook and drive down CPA. We produce persuasive 2D/3D motion graphics uniting conversion scriptwriting, custom illustration, crisp animation, and Arabic/GCC or English voiceovers formatted for Reels, TikTok, Snapchat, YouTube, and landing pages.",
    },
    regionalNote: {
      ar: "إنتاج مرئي مخصص بلهجات ومقاسات أسواق مصر، السعودية، الإمارات، قطر، والكويت.",
      en: "Creative assets tailored with regional dialects and native ad formats for Egypt & the Gulf.",
    },
    painPoints: {
      ar: [
        "فيديوهات موشن جمالية لكنها تفتقد الخطّاف البيعي (Hook) في أول 3 ثوانٍ فتفشل إعلانياً",
        "إنتاج فيديو بمقاس واحد لا يناسب Reels و TikTok و Snapchat فيقصّ النصوص ويشوّه الإعلان",
        "غياب نسخ اختبارية (A/B Hook Variants) تسمح للميديا باير باختبار أكثر من زاوية بيعية",
      ],
      en: [
        "Visually decorative videos missing a 3-second sales hook, failing to convert in ads",
        "Single-ratio exports that crop awkwardly across Reels, TikTok, and Snapchat",
        "Zero hook variations provided for media buying A/B creative testing",
      ],
    },
    deliverables: {
      ar: [
        "كتابة السكربت البيعي وصياغة الـ Hook والـ Call-to-Action بما يخدم هدف الحملة",
        "تصميم المشاهد والستوري بورد (Storyboard) بهوية العلامة التجارية بدون قوالب مكررة",
        "تحريك موشن جرافيك احترافي 2D/3D مع مؤثرات صوتية وتعليق صوتي احترافي",
        "تسليم مقاسات متعددة جاهزة للإطلاق (9:16 ريلز وتيك توك، 4:5 فيد، 16:9 يوتيوب والموقع)",
        "توفير نسخ Hooks بديلة لاختبارات الميديا باينج ورفع معدل التحويل",
      ],
      en: [
        "Conversion-focused scriptwriting, 3-second hooks & direct CTAs",
        "Bespoke vector/3D storyboard illustration aligned with your brand",
        "Fluid 2D/3D motion animation with SFX & pro Arabic/GCC/English voiceover",
        "Multi-ratio deliverables (9:16 vertical, 4:5 feed, 16:9 widescreen)",
        "Alternative hook variations engineered for paid media A/B testing",
      ],
    },
    packages: [
      {
        id: "mg-ad",
        name: { ar: "باقة فيديو إعلاني بيعي (ميديا باينج)", en: "Performance Video Ad Pack" },
        subtitle: {
          ar: "فيديو إعلاني مركّز + خطّافات بديلة لاختبارات الإعلانات",
          en: "High-converting ad video + alternate hooks & vertical/feed cuts",
        },
        features: {
          ar: [
            "كتابة السكربت البيعي وتصميم الستوري بورد",
            "فيديو موشن جرافيك احترافي (30–45 ثانية)",
            "تسليم مقاس 9:16 (Reels/TikTok/Snap) + 1:1 أو 4:5",
            "نسختان إضافيتان للـ Hook لاختبار الأداء الإعلاني",
          ],
          en: [
            "Sales scriptwriting & custom storyboard",
            "30–45s pro motion graphics production",
            "9:16 vertical + 1:1 / 4:5 feed exports",
            "2 alternative hook openers for A/B ad testing",
          ],
        },
        ctaLabel: { ar: "اطلب فيديو إعلاني", en: "Request Video Ad" },
      },
      {
        id: "mg-explainer",
        name: { ar: "باقة الفيديو التعريفي الشامل (Explainer)", en: "Flagship Brand Explainer" },
        subtitle: {
          ar: "فيديو متكامل لشرح المنصة أو التطبيق أو المشروع العقاري في صفحة الهبوط",
          en: "60–90s custom explainer for SaaS, apps, or real estate launches",
        },
        recommended: true,
        features: {
          ar: [
            "تصميم بصري مخصص 100% (Custom Illustrations & UI Motion)",
            "تعليق صوتي احترافي (فصحى، خليجي، مصري، أو إنجليزي)",
            "مؤثرات صوتية وموسيقى مرخّصة بجودة استوديو",
            "تسليم نسخة الموقع 16:9 + مقتطفات ترويجية للسوشيال ميديا",
          ],
          en: [
            "100% custom brand & UI motion illustration",
            "Studio voiceover (Modern Arabic, Gulf, Egyptian, or English)",
            "Custom sound design & licensed background score",
            "16:9 site master + social cutdowns",
          ],
        },
        ctaLabel: { ar: "اختر باقة الفيديو الشامل", en: "Choose Explainer Package" },
      },
      {
        id: "mg-campaign",
        name: { ar: "باقة إنتاج فيديوهات الحملة الشهرية", en: "Monthly Creative Ad Retainer" },
        subtitle: {
          ar: "حزمة فيديوهات موشن وإعلانات متجددة لدعم حملات النمو المستمرة",
          en: "Ongoing multi-video creative pipeline for active media buying",
        },
        features: {
          ar: [
            "إنتاج سلسلة فيديوهات إعلانية أسبوعية بمختلف الزوايا البيعية",
            "تعديلات سريعة بناءً على أرقام الأداء الفعلية في مدير الإعلانات",
            "مواءمة كاملة مع صفحات الهبوط والعروض الموسمية في مصر والخليج",
            "أولوية في التنفيذ والتسليم المتسارع",
          ],
          en: [
            "Weekly batch of fresh creative angles & ad formats",
            "Data-driven visual iterations based on live ad CTR/CPA",
            "Seasonal GCC & Egypt campaign alignment",
            "Priority production turnaround",
          ],
        },
        ctaLabel: { ar: "اطلب باقة الإنتاج الشهري", en: "Request Monthly Retainer" },
      },
    ],
    workflowSteps: [
      {
        title: { ar: "السكربت والزاوية البيعية", en: "Script & Sales Angle" },
        description: {
          ar: "صياغة الرسالة التي تخاطب ألم العميل وتقدّم الحل في ثوانٍ معدودة.",
          en: "Craft concise copy hitting buyer pain points and value fast.",
        },
      },
      {
        title: { ar: "تصميم المشاهد والستوري بورد", en: "Visual Style & Storyboard" },
        description: {
          ar: "رسم وتنسيق المشاهد وفق ألوان وهوية علامتك التجارية لاعتمادها.",
          en: "Illustrate key frames matching your brand system for approval.",
        },
      },
      {
        title: { ar: "التحريك والصوت والتعليق", en: "Animation & Sound Design" },
        description: {
          ar: "تحريك سلس للمشاهد مع مزامنة التعليق الصوتي والمؤثرات الدقيقة.",
          en: "Animate smoothly with synchronized voiceover and SFX.",
        },
      },
      {
        title: { ar: "التصدير بكافة المقاسات", en: "Multi-Format Delivery" },
        description: {
          ar: "تجهيز كافة المقاسات والإصدارات المطلوبة للموقع ومنصات الإعلانات.",
          en: "Deliver web masters and native vertical/feed ad cuts.",
        },
      },
    ],
    relatedProjectSlugs: ["aqrak-com", "nalx-app"],
    platformsOrTools: ["After Effects", "Premiere Pro", "Illustrator", "3D Motion", "Reels / TikTok / Snap Specs", "Conversion Copywriting"],
    faqs: [
      {
        question: {
          ar: "هل تكتبون السكربت وتوفرون التعليق الصوتي ضمن خدمة الموشن جرافيك؟",
          en: "Do you handle scriptwriting and professional voiceover inside the service?",
        },
        answer: {
          ar: "نعم، نكتب السكربت البيعي بالكامل ونصمم الستوري بورد ونوفر التعليق الصوتي باللهجة الأنسب لسوقك (مصرية، خليجية، عربية فصحى، أو إنجليزية) مع كافة المقاسات الإعلانية.",
          en: "Yes—full conversion scriptwriting, custom storyboarding, and studio voiceovers in Egyptian, Gulf, Modern Arabic, or English are included alongside multi-ratio exports.",
        },
      },
    ],
    whatsappPrefill: "مرحبًا أستاذ أحمد، أرغب في إنتاج فيديو موشن جرافيك / إعلانات فيديو لمشروعي",
  },
  {
    slug: "ai-solutions",
    iconSrc: "/brand/hero-icons/ai.png",
    relatedExpertiseSlug: "ai-solutions",
    metaTitle: {
      ar: "حلول الذكاء الاصطناعي وأتمتة الأعمال وموظف المبيعات الذكي في مصر والخليج",
      en: "AI Sales Agents & Business Automation Solutions — Egypt & GCC",
    },
    metaDescription: {
      ar: "بناء موظف مبيعات وخدمة عملاء بالذكاء الاصطناعي للموقع والواتساب، وأتمتة المبيعات والـ CRM وإعلانات الفيديو/الصور بالذكاء الاصطناعي في مصر والسعودية والإمارات وقطر والكويت خلال أيام.",
      en: "Custom 24/7 bilingual AI sales & WhatsApp agents, n8n/CRM workflow automation, and private company RAG knowledge tools delivered fast for Egypt & GCC businesses.",
    },
    keywords: [
      "الذكاء الاصطناعي للأعمال",
      "أتمتة الأعمال",
      "موظف مبيعات ذكاء اصطناعي",
      "شات بوت ذكاء اصطناعي واتساب",
      "AI Automation Egypt GCC",
      "AI Sales Agent WhatsApp",
    ],
    eyebrow: {
      ar: "الذكاء الاصطناعي وأتمتة الأعمال",
      en: "AI Solutions & Business Automation",
    },
    h1: {
      ar: "حلول الذكاء الاصطناعي وأتمتة المبيعات وخدمة العملاء على مدار الساعة في مصر والخليج",
      en: "24/7 AI Sales Agents & Business Automation Workflows Across Egypt & GCC",
    },
    leadAnswer: {
      ar: "الذكاء الاصطناعي المربح هو الذي يقلل وقت الرد على العميل من ساعات إلى ثوانٍ، ويحفظ بيانات كل عميل في نظام المبيعات تلقائياً، ويزيد مبيعاتك دون زيادة عدد الموظفين. يصمّم أحمد الجارحي ويبرمج موظفي مبيعات أذكياء على موقعك وواتساب (باللهجات العربية والخليجية والإنجليزية)، مع خطوط أتمتة تربط إعلانات Meta و Google بـ CRM وجوجل شيت خلال يومين إلى ثلاثة أيام.",
      en: "Profitable AI turns delayed inquiries into instant 24/7 booked calls and orders. Ahmed Elgarhy engineers bilingual Arabic/GCC & English AI sales agents across your website and WhatsApp, connected via n8n/API automation directly to your CRM and ad tracking.",
    },
    regionalNote: {
      ar: "تدريب الوكلاء باللهجة المصرية والخليجية والإنجليزية مع احترام خصوصية بيانات العملاء وتكامل كامل مع WhatsApp و Google Sheets و CRM.",
      en: "Trained on Egyptian, Gulf Arabic & English nuances with strict data privacy and direct WhatsApp, Google Sheets & CRM integrations.",
    },
    painPoints: {
      ar: [
        "فقدان العملاء الساخنين من الإعلانات بسبب تأخر فريق المبيعات في الرد خارج أوقات العمل",
        "استنزاف وقت الموظفين في الإجابة المتكررة عن الأسعار، المقاسات، المواقع، وتحديد المواعيد",
        "تشتت بيانات العملاء المحتملين بين إنستغرام وواتساب والموقع بدون تسجيل تلقائي ومتابعة",
      ],
      en: [
        "Warm ad leads cooling off because sales reps cannot reply instantaneously 24/7",
        "Teams wasting hours answering repetitive pricing, location, and booking questions",
        "Fragmented customer data across Meta Lead Forms, WhatsApp, and website without CRM sync",
      ],
    },
    deliverables: {
      ar: [
        "بناء وتدريب موظف مبيعات AI على موقعك وواتساب يرد باللهجة الطبيعية ويؤهل العميل ويحجز الموعد",
        "ربط تلقائي فوري بين إعلانات Meta / TikTok / الموقع ونظام الـ CRM أو Google Sheets خلال ثوانٍ",
        "بناء أنظمة بحث ذكية داخل ملفات وكتالوجات وعقود الشركة (Private RAG Knowledge Base)",
        "توليد إعلانات فيديو وصور منتجات تجارية بالذكاء الاصطناعي جاهزة للاختبار السريع",
      ],
      en: [
        "Bespoke bilingual AI Sales & Support Agent deployed on your website and/or WhatsApp",
        "Instant lead capture & qualification automation syncing Meta Ads, web forms & CRM",
        "Private RAG knowledge base querying your company PDFs, catalogs & SOPs securely",
        "Commercial AI product video & static ad creative bundles ready for campaign testing",
      ],
    },
    packages: [
      {
        id: "ai-agent",
        name: { ar: "موظف مبيعات AI للموقع", en: "24/7 Website AI Sales Agent" },
        subtitle: {
          ar: "وكيل ذكي مدرّب على خدماتك ومنتجاتك يرد فوراً ويحجز المواعيد",
          en: "Custom-trained assistant embedded on your website or store",
        },
        priceLabel: { ar: "$250 لمرة واحدة", en: "$250 One-Time" },
        deliveryTime: { ar: "التسليم خلال 48 ساعة", en: "Delivered in 48 Hours" },
        features: {
          ar: [
            "تدريب الوكيل على كتالوج منتجاتك أو مشاريعك العقارية أو قائمة خدماتك وأسعارك",
            "تجميع بيانات العميل (الاسم + الواتساب + الاهتمام) وتحويله مباشرة للفريق",
            "دمج سلس داخل الموقع أو المتجر متوافق مع الجوال واللغتين العربية والإنجليزية",
          ],
          en: [
            "Trained accurately on your products, real estate units, or service catalog",
            "Captures qualified lead details (name, WhatsApp, intent) automatically",
            "Clean responsive embed supporting Arabic & English seamlessly",
          ],
        },
        ctaLabel: { ar: "اطلب موظف AI للموقع", en: "Request Web AI Agent" },
      },
      {
        id: "ai-automation",
        name: { ar: "منظومة AI + أتمتة واتساب وCRM", en: "AI + WhatsApp & CRM Automation" },
        subtitle: {
          ar: "الأكثر طلباً للشركات والمتاجر — رد فوري وتوثيق تلقائي لكل عميل",
          en: "Most Popular — Instant WhatsApp AI qualification + CRM pipeline",
        },
        priceLabel: { ar: "$450 لمرة واحدة", en: "$450 One-Time" },
        deliveryTime: { ar: "التسليم خلال 3 أيام", en: "Delivered in 3 Days" },
        recommended: true,
        features: {
          ar: [
            "موظف مبيعات AI مربوط على الموقع والواتساب للرد وتأهيل العملاء 24/7",
            "أتمتة إرسال تنبيه فوري لفريق المبيعات وتسجيل كل عميل في CRM / Google Sheets",
            "متابعة تلقائية للعملاء الذين لم يكملوا الحجز أو الطلب وإرسال العروض PDF",
            "ربط أحداث التحويل مع GA4 و Meta CAPI لقياس جودة الليدز بدقة",
          ],
          en: [
            "Unified AI Sales Agent operating across website & WhatsApp 24/7",
            "Automated CRM / Google Sheets logging and instant sales team notifications",
            "Smart follow-up triggers & automated proposal/catalog PDF delivery",
            "Conversion attribution synced with GA4 & Meta CAPI",
          ],
        },
        ctaLabel: { ar: "اختر منظومة الأتمتة ($450)", en: "Choose Automation ($450)" },
      },
      {
        id: "ai-enterprise",
        name: { ar: "أداة AI خاصة بالشركة (Private RAG)", en: "Enterprise Private AI & RAG Tool" },
        subtitle: {
          ar: "نظام ذكاء اصطناعي داخلي مخصص لمستندات الشركة أو المتاجر الكبرى",
          en: "Bespoke internal AI workspaces over company docs & APIs",
        },
        priceLabel: { ar: "بدءاً من $750", en: "Starting at $750" },
        deliveryTime: { ar: "التسليم خلال 5–7 أيام", en: "Delivered in 5–7 Days" },
        features: {
          ar: [
            "قاعدة معرفة خاصة (RAG) تبحث داخل مئات الملفات والعقود والكتالوجات بدقة",
            "صلاحيات مستخدمين، لوحة تحكم للإدارة، وسجلات استخدام آمنة بالكامل",
            "تكامل عبر API مع أنظمة الحجز أو المتاجر أو المستودعات الداخلية",
          ],
          en: [
            "Private RAG indexing over company catalogs, SOPs & contracts",
            "Role-based access dashboard with full auditability",
            "Direct API bridges to booking engines, stores, or internal ERPs",
          ],
        },
        ctaLabel: { ar: "اطلب نظام AI مخصص", en: "Request Custom AI System" },
      },
    ],
    workflowSteps: [
      {
        title: { ar: "تحليل مسار المبيعات", en: "Sales Funnel Audit" },
        description: {
          ar: "تحديد الأسئلة المتكررة، قواعد التأهيل، ونقاط الاتصال بين الموقع والواتساب والـ CRM.",
          en: "Map repetitive questions, qualification criteria, and CRM touchpoints.",
        },
      },
      {
        title: { ar: "بناء قاعدة المعرفة والـ AI", en: "Knowledge & Agent Engineering" },
        description: {
          ar: "تجهيز نصوص المنتجات والأسعار وبناء وكيل ذكي دقيق بدون تخمينات عشوائية.",
          en: "Structure verified product data and engineer strict, grounded AI responses.",
        },
      },
      {
        title: { ar: "ربط الأتمتة والتتبع", en: "Workflow & CRM Integration" },
        description: {
          ar: "توصيل Webhooks و n8n/Make بالواتساب والـ CRM واختبار كل سيناريوهات المحادثة.",
          en: "Connect WhatsApp, webhooks, CRM tables, and verify all fallback paths.",
        },
      },
      {
        title: { ar: "الإطلاق ومراقبة الدقة", en: "Launch & Accuracy Tuning" },
        description: {
          ar: "تشغيل المنظومة ومتابعة أول أسبوع من المحادثات لتحسين نسب الإغلاق والحجز.",
          en: "Monitor live conversations and fine-tune qualification conversion rates.",
        },
      },
    ],
    relatedProjectSlugs: ["aqrak-com", "nalx-app"],
    platformsOrTools: [
      "Gemini & LLM APIs",
      "WhatsApp Business API",
      "n8n / Make Automation",
      "Next.js Webhooks",
      "Firebase & CRM Sync",
    ],
    faqs: [
      {
        question: {
          ar: "هل يرد موظف الذكاء الاصطناعي باللهجة المصرية والخليجية بشكل طبيعي؟",
          en: "Can the AI agent communicate naturally in Egyptian & Gulf Arabic dialects?",
        },
        answer: {
          ar: "نعم، يتم ضبط التعليمات ونماذج اللغة لتفهم اللهجة المصرية والخليجية والإنجليزية وترد بأسلوب علامتك التجارية وبإجابات دقيقة ومقيّدة ببياناتك المعتمدة فقط دون وعود خاطئة.",
          en: "Yes. Prompts and guardrails are tuned for Egyptian, Gulf Arabic, and English so the assistant reflects your brand voice while strictly sticking to verified pricing and specs.",
        },
      },
      {
        question: {
          ar: "كم تستغرق مدة تنفيذ منظومة الذكاء الاصطناعي وربطها؟",
          en: "How fast can an AI agent and workflow be deployed?",
        },
        answer: {
          ar: "موظف المبيعات على الموقع يجهز خلال 48 ساعة، ومنظومة الواتساب والـ CRM المتكاملة خلال 3 أيام عمل بعد استلام بيانات المنتجات أو الخدمات.",
          en: "Website AI assistants launch within 48 hours; full WhatsApp + CRM automation pipelines take 3 business days once your catalog and business rules are ready.",
        },
      },
    ],
    whatsappPrefill: "مرحبًا أستاذ أحمد، أريد بناء موظف مبيعات ذكاء اصطناعي وأتمتة أعمال لمشروعي",
  },
  {
    slug: "life-coaching",
    iconSrc: "/brand/hero-icons/coaching.png",
    relatedExpertiseSlug: "life-coaching",
    metaTitle: {
      ar: "لايف كوتشينج والتدريب القيادي المعتمد (Life Coach & TOT) للقادة ورواد الأعمال",
      en: "Certified Executive Life Coaching & TOT Training — Egypt & GCC",
    },
    metaDescription: {
      ar: "جلسات لايف كوتشينج فردية 1-on-1 وبرامج تدريب قيادي وتسويقي معتمدة (TOT) من أحمد الجارحي لرواد الأعمال والمديرين وفرق العمل في مصر والسعودية والإمارات وقطر والكويت.",
      en: "Private 1-on-1 executive life coaching and certified TOT leadership & marketing workshops by Ahmed Elgarhy for founders and corporate teams across Egypt & GCC.",
    },
    keywords: [
      "لايف كوتش",
      "لايف كوتشينج",
      "مدرب معتمد TOT",
      "كوتشينج لرواد الأعمال",
      "تدريب فرق التسويق والمبيعات",
    ],
    eyebrow: {
      ar: "اللايف كوتشينج والتدريب المعتمد",
      en: "Certified Coaching & TOT Training",
    },
    h1: {
      ar: "اللايف كوتشينج التنفيذي والتدريب القيادي المعتمد (Life Coach & TOT)",
      en: "Executive Life Coaching & Certified TOT Corporate Training",
    },
    leadAnswer: {
      ar: "كمدرب حياة معتمد (Certified Life Coach) ومدرب محترف معتمد (TOT) من الأكاديمية الدولية للتدريب والتطوير، يقدم أحمد الجارحي جلسات كوتشينج فردية لرواد الأعمال والمديرين لتحقيق وضوح القرار وتجاوز التشتت القيادي، إلى جانب برامج تدريبية عملية لرفع أداء فرق التسويق والمبيعات في مصر والسعودية والإمارات وقطر والكويت.",
      en: "As a Certified Life Coach and Certified TOT Trainer, Ahmed Elgarhy delivers private 1-on-1 clarity and decision-making sessions for founders alongside practical corporate marketing and sales workshops across Egypt and the GCC.",
    },
    regionalNote: {
      ar: "جلسات أونلاين وحضورية متاحة لرواد الأعمال وفرق الشركات في مصر والسعودية والإمارات وقطر والكويت.",
      en: "Available online and on-site for executives and corporate teams in Egypt, KSA, UAE, Qatar, and Kuwait.",
    },
    painPoints: {
      ar: [
        "التشتت القيادي وتعدد الأولويات لدى رائد الأعمال دون إطار واضح للقرار والتنفيذ",
        "انخفاض إنتاجية فرق التسويق والمبيعات لغياب المنهجية العملية والتأهيل المستمر",
        "ضغط العمل المزمن وتضارب الأهداف الشخصية والمهنية",
      ],
      en: [
        "Founder overwhelm and decision fatigue with competing priorities",
        "Marketing & sales teams lacking structured practical training",
        "Chronic burnout from unaligned personal and executive goals",
      ],
    },
    deliverables: {
      ar: [
        "جلسات لايف كوتشينج فردية 1-on-1 لأصحاب الأعمال والمديرين التنفيذيين",
        "تحديد الأهداف المهنية وبناء خطط عمل واضحة قابلة للتنفيذ اليومي",
        "ورش عمل وبرامج تدريبية معتمدة لتأهيل فرق التسويق والمبيعات (TOT)",
        "تطوير مهارات القيادة، الإقناع، وإدارة الضغوط التنفيذية",
      ],
      en: [
        "Private 1-on-1 clarity & executive performance coaching for founders",
        "Structured goal architecture and high-accountability execution plans",
        "Certified corporate workshops upskilling marketing and sales teams",
        "Leadership presence, persuasion, and executive focus coaching",
      ],
    },
    packages: [
      {
        id: "lc-session",
        name: { ar: "جلسة وضوح وقرار تنفيذي (1-on-1)", en: "1-on-1 Clarity Session" },
        subtitle: {
          ar: "جلسة فردية مركّزة لحسم قرار مهني أو تنظيم الأولويات",
          en: "Focused private session to resolve critical roadblocks",
        },
        features: {
          ar: [
            "تشخيص عميق للتحدي الحالي وترتيب الأولويات",
            "خطة خطوات عملية للأيام والأسابيع القادمة",
            "سرية تامة وتوقيت مرن يناسب مصر والخليج",
          ],
          en: [
            "Deep diagnostic of current roadblocks & priorities",
            "Actionable step-by-step execution plan",
            "Full confidentiality across Egypt & GCC time zones",
          ],
        },
        ctaLabel: { ar: "احجز جلسة فردية", en: "Book 1-on-1 Session" },
      },
      {
        id: "lc-program",
        name: { ar: "برنامج مرافقة قيادية (شهري / ربع سنوي)", en: "Executive Coaching Program" },
        subtitle: {
          ar: "متابعة أسبوعية منتظمة لرواد الأعمال والمديرين التنفيذيين",
          en: "Structured ongoing coaching for founders & leaders",
        },
        recommended: true,
        features: {
          ar: [
            "4 جلسات فردية شهرية مع مهام محاسبة ومتابعة مستمرة",
            "مواءمة أهداف النمو الشخصي مع أهداف العمل والشركة",
            "أدوات عملية لإدارة الوقت والضغوط وبناء العادات القيادية",
          ],
          en: [
            "Monthly 1-on-1 cadence with structured accountability",
            "Alignment of personal resilience with business growth",
            "Executive time, stress & leadership frameworks",
          ],
        },
        ctaLabel: { ar: "اختر برنامج المرافقة", en: "Choose Coaching Program" },
      },
      {
        id: "lc-corporate",
        name: { ar: "تدريب فرق الشركات وورش العمل (TOT)", en: "Corporate TOT Training" },
        subtitle: {
          ar: "برامج تدريبية مخصصة لفرق التسويق والمبيعات والقيادة",
          en: "Tailored workshops for marketing, sales & leadership teams",
        },
        features: {
          ar: [
            "تصميم حقيبة تدريبية مخصصة لاحتياجات شركتك وسوقك",
            "تطبيق عملي مباشر على حالات العمل الواقعية للفريق",
            "تقييم أداء ما قبل وبعد التدريب وتوصيات للإدارة",
          ],
          en: [
            "Custom curriculum tailored to your industry & team",
            "Hands-on application on real company pipelines",
            "Pre/post-training evaluation & leadership report",
          ],
        },
        ctaLabel: { ar: "اطلب برنامجاً للشركة", en: "Request Corporate Training" },
      },
    ],
    workflowSteps: [
      {
        title: { ar: "تقييم الوضع والهدف", en: "Baseline Assessment" },
        description: {
          ar: "تحديد الفجوة بين الوضع الراهن والهدف التنفيذي أو التدريبي المطلوب.",
          en: "Clarify current challenges and measurable target outcomes.",
        },
      },
      {
        title: { ar: "بناء الخطة والحقيبة", en: "Roadmap & Curriculum Design" },
        description: {
          ar: "رسم خارطة جلسات أو برنامج تدريبي عملي مصمم لظروفك الفعلية.",
          en: "Structure sessions or corporate workshops around real goals.",
        },
      },
      {
        title: { ar: "التنفيذ والمحاسبة", en: "Sessions & Accountability" },
        description: {
          ar: "جلسات تفاعلية عميقة تنتهي بمهام واضحة قابلة للتطبيق الفوري.",
          en: "Interactive sessions closing with concrete weekly actions.",
        },
      },
      {
        title: { ar: "قياس التطوّر والاستمرارية", en: "Progress Review" },
        description: {
          ar: "مراجعة المنجزات وترسيخ العادات والمهارات الجديدة على المدى الطويل.",
          en: "Measure milestones and lock in sustainable habits.",
        },
      },
    ],
    relatedProjectSlugs: ["elmuslim-app", "aqrak-com"],
    platformsOrTools: ["Certified Life Coach", "Certified TOT Trainer", "1-on-1 Executive Sessions", "Corporate Workshops"],
    faqs: [
      {
        question: {
          ar: "كيف تُعقد جلسات اللايف كوتشينج لعملاء الخليج ومصر؟",
          en: "How are coaching sessions delivered for Egypt and GCC clients?",
        },
        answer: {
          ar: "تُعقد الجلسات الفردية أونلاين بخصوصية تامة عبر Zoom أو Google Meet في المواعيد المناسبة لتوقيت مصر والخليج، مع خطة متابعة عملية بين الجلسات.",
          en: "Private sessions are held online via Zoom or Google Meet scheduled for Egypt and GCC time zones, supported by practical between-session action milestones.",
        },
      },
    ],
    whatsappPrefill: "مرحبًا أستاذ أحمد، أرغب في حجز جلسة لايف كوتشينج أو برنامج تدريبي",
  },
];

export function getSeoServiceBySlug(slug: string): SeoServicePageData | undefined {
  return SEO_SERVICES.find((s) => s.slug === slug);
}
