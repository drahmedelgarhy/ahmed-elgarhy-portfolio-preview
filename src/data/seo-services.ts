export interface ServiceFaq {
  question: { ar: string; en: string };
  answer: { ar: string; en: string };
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
  deliverables: { ar: string[]; en: string[] };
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
      ar: "التجارة الإلكترونية — تصميم وتسويق المتاجر الإلكترونية في مصر والسعودية والإمارات وقطر والكويت",
      en: "E-Commerce Engineering & Growth Marketing — Egypt & GCC",
    },
    metaDescription: {
      ar: "خدمات التجارة الإلكترونية الشاملة من أحمد الجارحي: تصميم وبرمجة المتاجر الإلكترونية، ربط بوابات الدفع والشحن، وحملات الميديا باينج لمضاعفة الطلبات في مصر والخليج.",
      en: "Complete e-commerce solutions by Ahmed Elgarhy: custom store development, GCC/Egypt payment & shipping integrations, CRO, and high-ROAS paid acquisition.",
    },
    keywords: [
      "التجارة الالكترونية",
      "التجارة الإلكترونية",
      "تصميم متجر الكتروني",
      "برمجة متجر الكتروني",
      "تسويق متاجر الكترونية",
      "زيادة مبيعات المتجر الإلكتروني",
    ],
    eyebrow: {
      ar: "التجارة الإلكترونية ونمو المتاجر",
      en: "E-Commerce Growth Architecture",
    },
    h1: {
      ar: "التجارة الإلكترونية — بناء وتسويق المتاجر الإلكترونية ومضاعفة المبيعات في مصر والخليج",
      en: "E-Commerce Store Development & Revenue Scaling Across Egypt & GCC",
    },
    leadAnswer: {
      ar: "التجارة الإلكترونية المربحة تجمع بين متجر إلكتروني سريع وسهل الشراء وبين منظومة تسويق وميديا باينج ترفع متوسط قيمة السلة ومعدل تكرار الشراء. يبني أحمد الجارحي متاجر إلكترونية مخصصة بالكامل ومربوطة ببوابات الدفع والشحن في مصر والسعودية والإمارات وقطر والكويت (مدى، Apple Pay، Tabby، Tamara، Paymob، Stripe) مع حملات إعلانية مصممة لتحقيق مبيعات يومية مستمرة.",
      en: "Profitable e-commerce unites a lightning-fast checkout experience with conversion-driven media buying and retention automation. Ahmed Elgarhy engineers custom stores integrated with Egypt & GCC payment and shipping gateways alongside performance acquisition.",
    },
    regionalNote: {
      ar: "دعم كامل لبوابات الدفع الخليجية والمصرية (مدى، Apple Pay، تمارا، تابي، Paymob، فوري) والربط مع شركات الشحن.",
      en: "Full integration with Mada, Apple Pay, Tamara, Tabby, Paymob, Stripe, and regional fulfillment carriers.",
    },
    deliverables: {
      ar: [
        "تصميم وبرمجة متاجر إلكترونية فائقة السرعة ومهيأة للجوال (Mobile-First Checkout)",
        "ربط بوابات الدفع الإلكتروني والتقسيط وشركات الشحن والفوترة تلقائيًا",
        "تحسين صفحات المنتجات ومعدل التحويل (CRO) واسترجاع السلات المتروكة",
        "إطلاق حملات ميديا باينج ديناميكية للكتالوج (Catalog & DPA) على Meta و TikTok و Google Shopping",
        "بناء أنظمة الولاء وتكرار الشراء عبر WhatsApp والبريد الإلكتروني",
      ],
      en: [
        "High-speed custom e-commerce storefronts with frictionless mobile checkout",
        "Automated GCC & Egypt payment, BNPL (Tabby/Tamara), and shipping integrations",
        "Product page CRO and automated abandoned-cart recovery flows",
        "Dynamic product catalog ads across Meta, TikTok, Snapchat, and Google Shopping",
        "Customer retention & repeat-purchase automation via WhatsApp and email",
      ],
    },
    platformsOrTools: ["Next.js Commerce", "Shopify / WooCommerce / Salla", "Google Shopping", "Meta DPA", "Tabby & Tamara", "Paymob & Stripe"],
    faqs: [
      {
        question: {
          ar: "هل الأفضل برمجة متجر إلكتروني خاص أم استخدام منصة جاهزة؟",
          en: "Should I build a custom e-commerce platform or use a hosted store?",
        },
        answer: {
          ar: "يعتمد القرار على حجم المنتجات وخطط التوسع؛ للمتاجر سريعة الإطلاق نوظف بنية احترافية محسّنة للتحويل، وللعلامات التجارية الكبرى والأسواق المتعددة نبرمج متجرًا مخصصًا بملكية كاملة وسرعة 99/100 وتكاملات غير محدودة.",
          en: "It depends on catalog complexity and scaling ambitions—we advise honestly and deliver either an optimized rapid-launch store or a custom Next.js flagship with 99/100 performance and full code ownership.",
        },
      },
    ],
    whatsappPrefill: "مرحبًا أستاذ أحمد، أريد بناء وتطوير مشروع تجارة إلكترونية ومتجر إلكتروني",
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
