import type {
  CertificationItem,
  ExperienceItem,
  ExpertiseItem,
  OwnerProfile,
  SiteSettings,
  SkillItem,
  TrainingProgram,
} from "@/types/ecosystem";

export const OWNER_ADMIN_EMAIL = "ahmed.elgarhy10@gmail.com";

export const DEFAULT_OWNER_PROFILE: OwnerProfile = {
  id: "owner",
  nameAr: "أحمد الجارحي",
  nameEn: "Ahmed Elgarhy",
  headline: {
    ar: "قائد استراتيجي للتسويق وتطوير الأعمال، مهندس برمجيات ومصمم منتجات رقمية",
    en: "Strategic Marketing & Business Growth Leader, Full-Stack Engineer & Digital Architect",
  },
  subHeadline: {
    ar: "15 عامًا من الخبرة العملية التي تمزج بين القيادة التسويقية، هندسة البرمجيات، التصميم الاحترافي، والتدريب المعتمد.",
    en: "15 years of hands-on leadership uniting Marketing Strategy, Software Engineering, Executive Design, and Certified Coaching.",
  },
  executiveSummary: {
    ar: "أجمع بين التفكير الاستراتيجي والإبداع والتنفيذ التقني لتحويل الأفكار إلى نتائج ومشروعات حقيقية.",
    en: "Combining strategic thinking, creative direction, and technical execution to transform ideas into measurable ventures and lasting results.",
  },
  aboutStory: {
    ar: "على مدار 15 عامًا من العمل التنفيذي والإداري، بنيت مسيرة مهنية متعددة التخصصات تجمع بين إدارة التسويق وتطوير الأعمال لعدة شركات في قطاعات حيوية مثل العقارات والسيارات ومستحضرات التجميل، وبين التطوير البرمجي الكامل، وتصميم واجهات وتجارب المستخدم، والإنتاج الإبداعي، والتدريب المهني المعتمد.",
    en: "Across 15 years of executive and technical practice, I have built a multidisciplinary career spanning Marketing Management and Business Development across real estate, automotive, and cosmetics sectors—alongside Full-Stack Software Engineering, UI/UX & Brand Design, Creative Production, and Certified Training.",
  },
  workPhilosophy: {
    ar: "أؤمن بأن النتائج المستدامة تبدأ من فهم السوق والأرقام، وتتكامل عبر تجربة مستخدم دقيقة وبنية تقنية مرنة، وتستمر من خلال فرق عمل مُلهمة وقادرة على التنفيذ المنضبط.",
    en: "Sustainable impact begins with deep market intelligence and clear economics, scales through disciplined UX and resilient software architecture, and endures through empowered teams.",
  },
  leadershipNote: {
    ar: "خلال قيادتي لفرق التسويق والمشروعات متعددة التخصصات، أركز على وضوح الرؤية، ربط الميزانيات بعائد قابل للقياس، وبناء منظومات عمل تقلل الاحتكاك وتضاعف سرعة الإنجاز.",
    en: "When leading multidisciplinary marketing and product teams, I align strategy with measurable ROI, empower talent with clear systems, and remove operational bottlenecks.",
  },
  yearsOfExperience: 15,
  strengths: {
    ar: [
      "رؤية متكاملة تربط التسويق بالبرمجة والتصميم وتطوير الأعمال",
      "إدارة الحملات التسويقية والميزانيات وتحسين العائد على الإنفاق الإعلاني",
      "قيادة فرق العمل متعددة التخصصات وبناء ثقافة الإنجاز",
      "بناء المنصات الرقمية والتطبيقات المتكاملة من الفكرة حتى الإطلاق",
      "خبرة قطاعية في العقارات والسيارات ومستحضرات التجميل",
      "تأهيل الكوادر عبر التدريب الاحترافي والتدريب على المهارات القيادية",
    ],
    en: [
      "Unified execution bridging marketing strategy, software engineering, and design",
      "Full-funnel media buying and marketing budget governance",
      "Multidisciplinary team leadership and executive operations",
      "End-to-end digital product engineering from architecture to launch",
      "Domain mastery in Real Estate, Automotive, and Cosmetics growth",
      "Human capital elevation through certified TOT training and life coaching",
    ],
  },
  administrativeHighlights: {
    ar: [
      "العمل كمدير تسويق لعدة شركات في قطاعات تجارية متنوعة",
      "إدارة التسويق الإلكتروني وخطط النمو لشركات متعددة",
      "خبرة متعمقة في التسويق العقاري وإدارة مبيعات المشروعات",
      "خبرة عملية في تسويق السيارات ومستحضرات التجميل",
      "إدارة فرق عمل وموظفين وتوجيه الأداء اليومي",
      "إدارة الحملات التسويقية والميزانيات واستراتيجيات تطوير الأعمال",
    ],
    en: [
      "Served as Marketing Manager for multiple commercial enterprises",
      "Directed digital marketing operations across diverse industry verticals",
      "Deep domain expertise in Real Estate marketing and lead pipelines",
      "Hands-on growth leadership in Automotive and Cosmetics markets",
      "Managed cross-functional staff, creative units, and performance teams",
      "Directed multi-channel marketing budgets and business development strategy",
    ],
  },
  languages: [
    {
      id: "lang-ar",
      name: { ar: "العربية", en: "Arabic" },
      level: { ar: "اللغة الأم (Native)", en: "Native" },
      proficiency: 100,
    },
    {
      id: "lang-en",
      name: { ar: "الإنجليزية", en: "English" },
      level: { ar: "جيد (Good)", en: "Good" },
    proficiency: 78,
    },
  ],
  howIWork: [
    {
      step: "01",
      title: { ar: "التشخيص وبناء الاستراتيجية", en: "Discovery & Strategy Architecture" },
      description: {
        ar: "تحليل السوق والجمهور والأهداف التجارية لوضع خارطة طريق واضحة ومؤشرات أداء قابلة للقياس.",
        en: "Auditing market dynamics, buyer intent, and commercial objectives to design a measurable roadmap.",
      },
    },
    {
      step: "02",
      title: { ar: "التصميم والهندسة المتكاملة", en: "Design & Technical Engineering" },
      description: {
        ar: "تصميم الهوية وتجربة المستخدم وبناء المنصة أو الحملة بأعلى معايير الجودة والأداء.",
        en: "Crafting refined UX, brand assets, and resilient software systems built for speed and conversion.",
      },
    },
    {
      step: "03",
      title: { ar: "الإطلاق وإدارة النمو", en: "Launch & Growth Execution" },
      description: {
        ar: "تشغيل الحملات الإعلانية وأدوات الأتمتة وقيادة الفريق لتحقيق تدفق مستمر من الفرص.",
        en: "Deploying media buying, automation workflows, and team execution to drive qualified demand.",
      },
    },
    {
      step: "04",
      title: { ar: "التحليل والتوسع المستدام", en: "Optimization & Scale" },
      description: {
        ar: "قراءة البيانات وتحسين التحويلات وتطوير العمليات لضمان نمو مستمر وعائد متصاعد.",
        en: "Iterating via real analytics, conversion insights, and operational refinement for compounding ROI.",
      },
    },
  ],
  stats: [
    {
      id: "stat-years",
      value: "15+",
      label: { ar: "سنة خبرة عملية", en: "Years Experience" },
      visible: true,
    },
    {
      id: "stat-specializations",
      value: "14",
      label: { ar: "تخصصًا متكاملًا", en: "Core Specializations" },
      visible: true,
    },
    {
      id: "stat-sectors",
      value: "3+",
      label: { ar: "قطاعات رئيسية مُدارة", en: "Key Industry Verticals" },
      visible: true,
    },
    {
      id: "stat-stack",
      value: "23+",
      label: { ar: "تقنية برمجية وإبداعية", en: "Tech & Creative Stack" },
      visible: true,
    },
  ],
  standingPortraitUrl: "/images/ahmed-portrait-original.png",
  executivePortraitUrl: "/images/ahmed-portrait-original.png",
  logoUrl: "/brand/ae-infinity.png",
  cvPublishedAr: false,
  cvPublishedEn: false,
};

export const DEFAULT_EXPERIENCES: ExperienceItem[] = [
  {
    id: "exp-marketing-mgmt",
    title: { ar: "مدير تسويق — قيادة استراتيجية متعددة الشركات", en: "Marketing Manager — Multi-Enterprise Leadership" },
    organization: { ar: "قطاعات العقارات والسيارات ومستحضرات التجميل والتجارة", en: "Real Estate, Automotive, Cosmetics & Commercial Sectors" },
    period: { ar: "خبرة ممتدة ضمن 15 عامًا", en: "15-Year Leadership Track" },
    category: "marketing-management",
    summary: {
      ar: "تخطيط وإدارة المنظومات التسويقية الشاملة لعدة شركات، من بناء الاستراتيجية وتحديد الميزانيات حتى قيادة الفرق التنفيذية وتحقيق مستهدفات المبيعات.",
      en: "Directed end-to-end marketing ecosystems for multiple companies—from strategy formulation and budget allocation to team execution and revenue KPIs.",
    },
    responsibilities: {
      ar: [
        "بناء الخطط التسويقية السنوية والربع سنوية المتوافقة مع أهداف النمو",
        "قيادة فرق التسويق والمحتوى والتصميم والتنسيق المباشر مع فرق المبيعات",
        "إدارة الميزانيات التسويقية وتعظيم العائد على الاستثمار",
      ],
      en: [
        "Architected annual and quarterly growth roadmaps aligned with sales revenue",
        "Led multidisciplinary marketing, creative, and performance teams",
        "Governed marketing budgets and maximized return on investment",
      ],
    },
    industries: {
      ar: ["العقارات", "السيارات", "مستحضرات التجميل"],
      en: ["Real Estate", "Automotive", "Cosmetics"],
    },
    order: 1,
    status: "published",
  },
  {
    id: "exp-real-estate",
    title: { ar: "استراتيجي التسويق العقاري وتطوير المبيعات", en: "Real Estate Marketing & Pipeline Strategist" },
    organization: { ar: "قطاع التطوير والاستثمار العقاري", en: "Real Estate Development & Brokerage" },
    period: { ar: "مسار متخصص", en: "Specialized Track" },
    category: "real-estate",
    summary: {
      ar: "تصميم حملات الإطلاق العقاري وتوليد العملاء المحتملين ذوي الملاءة العالية وإدارة قمع التحويل بالتكامل مع فرق المبيعات العقارية.",
      en: "Engineered property launch campaigns, high-intent lead generation funnels, and conversion workflows integrated with brokerage sales teams.",
    },
    responsibilities: {
      ar: [
        "صياغة التموضع السوقي للمشروعات السكنية والتجارية",
        "إدارة الحملات الرقمية الممولة لرفع جودة العملاء المحتملين",
        "تحسين تجربة صفحات الهبوط ومسارات التواصل الفوري",
      ],
      en: [
        "Positioned residential and commercial developments for target buyer segments",
        "Executed paid acquisition funnels focused on qualified lead cost",
        "Optimized landing experiences and instant CRM follow-up paths",
      ],
    },
    order: 2,
    status: "published",
  },
  {
    id: "exp-media-buying",
    title: { ar: "خبير ميديا باينج وإدارة الإعلانات المموّلة (Media Buying)", en: "Media Buying & Performance Growth Lead" },
    organization: { ar: "حملات ميديا باينج في مصر والسعودية والإمارات وقطر والكويت", en: "Cross-Platform Digital Acquisition — Egypt & GCC" },
    period: { ar: "خبرة مستمرة", en: "Continuous Practice" },
    category: "media-buying",
    summary: {
      ar: "تخطيط وتنفيذ حملات ميديا باينج (Media Buying) المدفوعة على Meta و Google و TikTok و Snapchat، وتحليل قمع المبيعات لرفع العائد وتقليل تكلفة الاستحواذ في مصر والخليج.",
      en: "Planned and optimized paid media buying budgets across Egypt, KSA, UAE, Qatar, and Kuwait, applying funnel telemetry and creative testing to scale conversions.",
    },
    responsibilities: {
      ar: [
        "إدارة ميزانيات الميديا باينج وتوزيعها حسب العائد الفعلي (ROAS)",
        "تطوير هيكل الاستهداف وإعادة الاستهداف (Retargeting) وربط Pixel و CAPI",
        "بناء تقارير الأداء والربط التحليلي لقرارات التوسع والمبيعات",
      ],
      en: [
        "Managed multi-tier media buying budgets and dynamic channel allocation",
        "Engineered full-funnel targeting, retargeting, and Pixel/CAPI attribution",
        "Built performance dashboards translating ad spend into measurable revenue",
      ],
    },
    order: 3,
    status: "published",
  },
  {
    id: "exp-business-dev",
    title: { ar: "تطوير الأعمال والشراكات التجارية", en: "Business Development & Strategic Partnerships" },
    organization: { ar: "تطوير المشروعات والفرص التجارية", en: "Commercial Expansion & Ventures" },
    period: { ar: "مسار قيادي", en: "Executive Track" },
    category: "business-development",
    summary: {
      ar: "تحليل الفرص السوقية وبناء الشراكات الاستراتيجية وتطوير نماذج العمل ورفع جاهزية الشركات للتوسع في الأسواق المستهدفة.",
      en: "Identified market expansion opportunities, forged strategic partnerships, and refined commercial models for sustainable revenue growth.",
    },
    responsibilities: {
      ar: [
        "تطوير عروض القيمة ونماذج الإيرادات للمشروعات الجديدة",
        "إدارة التفاوض وبناء علاقات الشراكة طويلة الأمد",
        "ربط خطط المبيعات بالتحول الرقمي لرفع الكفاءة التشغيلية",
      ],
      en: [
        "Structured value propositions and revenue streams for new initiatives",
        "Led partner negotiations and long-term commercial alliances",
        "Aligned sales strategy with digital transformation workflows",
      ],
    },
    order: 4,
    status: "published",
  },
  {
    id: "exp-software",
    title: { ar: "مهندس برمجيات متكامل ومعماري حلول AI والأتمتة", en: "Full-Stack Software Engineer & AI Automation Architect" },
    organization: { ar: "تطوير الويب والتطبيقات والأنظمة السحابية", en: "Web, Mobile & Cloud Engineering" },
    period: { ar: "بناء أنظمة إنتاجية", en: "Production Engineering" },
    category: "software-development",
    summary: {
      ar: "تطوير تطبيقات الويب والموبايل والواجهات البرمجية وقواعد البيانات العلائقية والسحابية، ودمج حلول الذكاء الاصطناعي والأتمتة التشغيلية.",
      en: "Architected production web apps, mobile applications, REST APIs, relational/NoSQL databases, and AI-powered workflow automation.",
    },
    responsibilities: {
      ar: [
        "تطوير تطبيقات حديثة باستخدام Next.js و React و TypeScript و Node.js و Laravel",
        "تصميم قواعد البيانات والأمان السحابي عبر Firebase و PostgreSQL و MySQL و MongoDB",
        "تجهيز تطبيقات الهواتف الذكية وإدارة الخوادم عبر Docker و Linux VPS",
      ],
      en: [
        "Engineered scalable platforms using Next.js, React, TypeScript, Node.js, and Laravel",
        "Designed secure cloud & relational architectures on Firebase, PostgreSQL, MySQL, and MongoDB",
        "Built mobile apps and managed containerized Linux VPS deployments",
      ],
    },
    order: 5,
    status: "published",
  },
  {
    id: "exp-creative",
    title: { ar: "تصميم واجهات المستخدم والهوية البصرية والإنتاج الإبداعي", en: "UI/UX, Brand Design & Visual Production Lead" },
    organization: { ar: "التصميم الرقمي والتصوير وصناعة الفيديو", en: "Digital Design, Photography & Video Production" },
    period: { ar: "إخراج إبداعي متكامل", en: "Creative Direction" },
    category: "creative-production",
    summary: {
      ar: "تصميم أنظمة واجهات المستخدم والهويات البصرية والتصوير الفوتوغرافي وإخراج ومونتاج الفيديو بما يخدم التموضع الفاخر للعلامات التجارية.",
      en: "Directed UI/UX systems, visual identities, commercial photography, and video editing tailored for high-trust brand positioning.",
    },
    responsibilities: {
      ar: [
        "تصميم تجارب المستخدم والنماذج التفاعلية عبر Figma",
        "إنتاج الهويات والمطبوعات والإعلانات عبر Photoshop و Illustrator",
        "التصوير الفوتوغرافي والمونتاج الاحترافي عبر Adobe Premiere Pro",
      ],
      en: [
        "Crafted intuitive design systems and interactive prototypes in Figma",
        "Delivered brand graphics and visual assets via Photoshop & Illustrator",
        "Produced commercial photography and edited brand films in Premiere Pro",
      ],
    },
    order: 6,
    status: "published",
  },
  {
    id: "exp-training",
    title: { ar: "مدرب محترف معتمد (TOT) وممارس كوتشنج (Life Coach)", en: "Certified TOT Trainer & Life Coach" },
    organization: { ar: "الأكاديمية الدولية للتدريب والتطوير وبرامج التسويق المتخصصة", en: "International Academy for Training & Development & Specialized Courses" },
    period: { ar: "تدريب وتعليم مستمر", en: "Training & Education Track" },
    category: "training-coaching",
    summary: {
      ar: "تقديم البرامج التدريبية داخل الأكاديمية الدولية للتدريب والتطوير، وتقديم كورسات متخصصة في التسويق، وممارسة التدريب الشخصي والقيادي.",
      en: "Delivered structured training programs at the International Academy for Training and Development, taught specialized marketing courses, and provided certified coaching.",
    },
    responsibilities: {
      ar: [
        "تصميم وتقديم حقائب تدريبية عملية في التسويق ومهارات العمل",
        "تأهيل المتدربين وربط المفاهيم النظرية بالتطبيق الواقعي في السوق",
        "جلسات Life Coaching لرفع الكفاءة الشخصية واتخاذ القرار المهني",
      ],
      en: [
        "Designed and delivered hands-on marketing and career workshops",
        "Bridged theory and market execution for aspiring professionals",
        "Guided individuals through structured Life Coaching frameworks",
      ],
    },
    order: 7,
    status: "published",
  },
];

export const DEFAULT_EXPERTISE: ExpertiseItem[] = [
  {
    id: "digital-marketing",
    slug: "digital-marketing",
    title: { ar: "التسويق الإلكتروني والتجارة الإلكترونية", en: "Digital Marketing & E-Commerce Growth" },
    tagline: { ar: "مسوق إلكتروني وخبير نمو متاجر وشركات في مصر والسعودية والإمارات وقطر والكويت", en: "Integrated digital marketing & e-commerce growth across Egypt & GCC" },
    description: {
      ar: "خدمات التسويق الإلكتروني المتكامل والتجارة الإلكترونية للشركات والمتاجر في مصر والسعودية والإمارات وقطر والكويت؛ عبر تحليل السوق، صياغة الرسالة البيعية، إدارة القنوات الرقمية، وتحويل الزيارات إلى مبيعات فعلية.",
      en: "Comprehensive digital marketing and e-commerce growth strategies across Egypt, Saudi Arabia, UAE, Qatar, and Kuwait—uniting market research, positioning, funnel engineering, and revenue.",
    },
    skills: {
      ar: ["التسويق الإلكتروني ونمو التجارة الإلكترونية", "تحليل السوق والمنافسين في مصر والخليج", "هندسة قمع المبيعات والتحويل (CRO)", "السيو (SEO) والتسويق بالمحتوى"],
      en: ["Digital & E-Commerce Marketing", "MENA & GCC Market Intelligence", "Funnel & Conversion Architecture", "SEO & Content Growth Strategy"],
    },
    services: {
      ar: ["إدارة التسويق الإلكتروني الشامل للشركات", "تطوير ونمو مبيعات التجارة الإلكترونية والمتاجر", "استشارات مسوق إلكتروني وبناء خطط النمو السنوية"],
      en: ["Full-Scale Digital Marketing Management", "E-Commerce Store Growth & Scaling", "Executive Marketing Strategy & Audits"],
    },
    tools: ["GA4", "Google Tag Manager", "Search Console", "CRM Pipelines", "Meta & Google Ecosystems"],
    practicalExperience: {
      ar: "15 عامًا من الخبرة العملية كمدير تسويق ومسوق إلكتروني لعدة شركات ومتاجر إلكترونية في مصر والخليج مع تركيز مباشر على العائد البيعي.",
      en: "15 years leading digital marketing and e-commerce operations across Egypt and GCC markets with direct accountability for revenue.",
    },
    relatedProjectCategories: ["marketing-campaigns", "branding-graphic-design"],
    order: 1,
    status: "published",
  },
  {
    id: "real-estate-marketing",
    slug: "real-estate-marketing",
    title: { ar: "التسويق العقاري — مسوق عقاري محترف", en: "Real Estate Marketing Specialist" },
    tagline: { ar: "جذب المشترين والمستثمرين العقاريين في مصر والسعودية والإمارات وقطر والكويت", en: "Attracting qualified property buyers and investors across Egypt & GCC" },
    description: {
      ar: "تخطيط وتنفيذ حملات التسويق العقاري للمطورين العقاريين وشركات الوساطة في مصر والسعودية والإمارات وقطر والكويت، مع تركيز دقيق على جودة العميل المحتمل (SQL) وتكلفة الاستحواذ وإغلاق العقود.",
      en: "Strategic real estate marketing for property developers and brokerages across Egypt, KSA, UAE, Qatar, and Kuwait—optimizing buyer quality and cost per qualified lead.",
    },
    skills: {
      ar: ["استراتيجيات إطلاق المشروعات العقارية", "استهداف المستثمرين العقاريين في مصر والخليج", "تطوير صفحات الهبوط العقارية عالية التحويل", "ربط الحملات العقارية بنظم CRM وواتساب"],
      en: ["Property Project Launch Strategy", "Egypt & GCC Investor Targeting", "High-Converting Property Landing Pages", "CRM & WhatsApp Lead Routing"],
    },
    services: {
      ar: ["خطط إطلاق المشروعات السكنية والتجارية والإدارية", "إدارة حملات توليد عملاء عقاريين مؤهلين", "تأهيل وقيادة فرق التسويق العقاري"],
      en: ["Residential & Commercial Launch Campaigns", "High-Intent Property Lead Acquisition", "Real Estate Marketing Team Advisory"],
    },
    tools: ["Meta Ads", "Google Search Ads", "CRM Systems", "WhatsApp Automation", "Landing Pages"],
    practicalExperience: {
      ar: "خبرة مباشرة كمسوق عقاري ومدير تسويق في إطلاق المشروعات العقارية وجذب المستثمرين وتوليد فرص مبيعات عالية الجودة.",
      en: "Extensive direct experience scaling real estate lead pipelines and integrating campaigns with structured sales follow-up.",
    },
    relatedProjectCategories: ["real-estate", "marketing-campaigns", "media-buying"],
    order: 2,
    status: "published",
  },
  {
    id: "media-buying",
    slug: "media-buying",
    title: { ar: "ميديا باينج (Media Buying) وإدارة الإعلانات المموّلة", en: "Media Buying & Paid Acquisition" },
    tagline: { ar: "خبير ميديا باينج لإدارة الميزانيات الإعلانية ومضاعفة العائد ROAS في مصر والخليج", en: "Capital-efficient media buying engineered for predictable ROAS across Egypt & GCC" },
    description: {
      ar: "خدمات ميديا باينج احترافية (Media Buying) لإدارة الحملات الإعلانية المموّلة على Meta و Google Ads و TikTok و Snapchat و YouTube في مصر والسعودية والإمارات وقطر والكويت لخفض تكلفة العميل ومضاعفة العائد الصافي.",
      en: "Full-funnel media buying across Meta, Google Ads, TikTok, Snapchat, and YouTube for Egypt, Saudi Arabia, UAE, Qatar, and Kuwait—scaling profitable acquisition and ROAS.",
    },
    skills: {
      ar: ["ميديا باينج وإدارة الميزانيات الإعلانية", "هيكلة حملات الأداء والـ Funnels", "ربط Pixel و Conversion API و GA4", "إعادة الاستهداف الذكي واختبارات A/B"],
      en: ["Media Buying & Budget Governance", "Performance Funnel Architecture", "Server-Side Pixel, CAPI & GA4 Tracking", "Dynamic Retargeting & Creative Testing"],
    },
    services: {
      ar: ["إدارة حملات ميديا باينج كاملة على جميع المنصات", "مراجعة وتدقيق الحسابات الإعلانية لوقف الهدر", "استراتيجيات توسّع الإعلانات للتجارة الإلكترونية والعقارات"],
      en: ["Full-Service Media Buying Management", "Ad Account Audits & Waste Elimination", "E-Commerce & Real Estate Ad Scaling"],
    },
    tools: ["Meta Ads Manager", "Google Ads", "TikTok Ads", "Snapchat Ads", "GA4 & CAPI"],
    practicalExperience: {
      ar: "إدارة ميزانيات ميديا باينج متعددة في مصر والسعودية والإمارات وقطر والكويت بقطاعات العقارات والتجارة الإلكترونية والسيارات والخدمات.",
      en: "Managed performance media buying budgets across real estate, e-commerce, automotive, cosmetics, and B2B service campaigns.",
    },
    relatedProjectCategories: ["media-buying", "marketing-campaigns"],
    order: 3,
    status: "published",
  },
  {
    id: "business-development",
    slug: "business-development",
    title: { ar: "تطوير الأعمال", en: "Business Development" },
    tagline: { ar: "فتح أسواق جديدة وبناء شراكات وعروض قيمة رابحة", en: "Unlocking new revenue channels, partnerships, and resilient growth models" },
    description: {
      ar: "تحليل فرص التوسع، بناء الشراكات الاستراتيجية، تصميم نماذج الأعمال، وتوحيد جهود التسويق والمبيعات والتقنية لتحقيق نمو مستدام.",
      en: "Expanding commercial footprint through strategic partnerships, value-proposition design, and tight alignment between marketing, sales, and product.",
    },
    skills: {
      ar: ["تطوير نماذج الإيرادات", "بناء الشراكات الاستراتيجية", "التفاوض وإغلاق الاتفاقيات", "هيكلة التوسع التجاري"],
      en: ["Revenue Modeling", "Strategic Partnerships", "Executive Negotiation", "Market Expansion"],
    },
    services: {
      ar: ["استشارات تطوير الأعمال", "هيكلة الشراكات التجارية", "بناء استراتيجيات دخول الأسواق"],
      en: ["Business Growth Advisory", "Partnership Structuring", "Go-To-Market Strategy"],
    },
    tools: ["Business Model Canvas", "CRM Analytics", "Financial KPI Modeling", "Proposal Systems"],
    practicalExperience: {
      ar: "الربط بين استراتيجيات التسويق وتطوير الأعمال داخل شركات متعددة لتحويل الفرص إلى مسارات دخل مستمرة.",
      en: "Bridged marketing strategy and commercial development across enterprises to turn opportunities into durable revenue.",
    },
    relatedProjectCategories: ["marketing-campaigns", "real-estate"],
    order: 4,
    status: "published",
  },
  {
    id: "marketing-management",
    slug: "marketing-management",
    title: { ar: "إدارة التسويق", en: "Marketing Management" },
    tagline: { ar: "قيادة المنظومة التسويقية من التخطيط حتى التنفيذ اليومي", en: "Executive governance of marketing operations from strategy to daily delivery" },
    description: {
      ar: "تولي الإدارة التنفيذية لقسم التسويق: وضع الخطط، توجيه الفرق الداخلية والوكالات، مراقبة مؤشرات الأداء، وضمان جودة المخرجات.",
      en: "Leading marketing departments end-to-end: planning roadmaps, managing in-house units and agencies, controlling budgets, and enforcing brand consistency.",
    },
    skills: {
      ar: ["التخطيط الاستراتيجي للتسويق", "حوكمة الميزانيات", "مراقبة مؤشرات الأداء KPIs", "إدارة الموردين والوكالات"],
      en: ["Strategic Marketing Planning", "Budget Governance", "KPI Management", "Agency & Vendor Supervision"],
    },
    services: {
      ar: ["إدارة التسويق الجزئي أو التنفيذي", "إعادة هيكلة أقسام التسويق", "تدقيق منظومات العمل التسويقية"],
      en: ["Fractional / Executive Marketing Leadership", "Department Restructuring", "Marketing Operations Audits"],
    },
    tools: ["Notion", "Asana / Jira", "CRM Dashboards", "GA4", "Executive Reporting"],
    practicalExperience: {
      ar: "العمل كمدير تسويق لعدة شركات عبر قطاعات العقارات والسيارات ومستحضرات التجميل.",
      en: "Served as Marketing Manager across multiple companies in Real Estate, Automotive, and Cosmetics.",
    },
    relatedProjectCategories: ["marketing-campaigns", "branding-graphic-design"],
    order: 5,
    status: "published",
  },
  {
    id: "team-leadership",
    slug: "team-leadership",
    title: { ar: "قيادة فرق العمل", en: "Team Leadership" },
    tagline: { ar: "بناء وتوجيه فرق عالية الأداء بوضوح ومساءلة", en: "Building and mentoring high-output multidisciplinary teams" },
    description: {
      ar: "إدارة وتطوير فرق العمل من المسوقين والمصممين والمطورين، ووضع معايير واضحة للجودة والتسليم، وتحفيز الكفاءات لتحقيق أهداف المؤسسة.",
      en: "Leading marketers, designers, and engineers with clear delivery standards, collaborative workflows, and coaching-driven accountability.",
    },
    skills: {
      ar: ["توزيع الأدوار والمسؤوليات", "التوجيه والتطوير المهني", "حل المشكلات واتخاذ القرار", "إدارة الأداء"],
      en: ["Role Architecture", "Talent Mentorship", "Executive Decision-Making", "Performance Management"],
    },
    services: {
      ar: ["بناء وهيكلة فرق العمل", "تأهيل قادة الفرق", "مرافقة الفرق في المشروعات الكبرى"],
      en: ["Team Structuring", "Leadership Coaching", "Cross-Functional Delivery Governance"],
    },
    tools: ["Agile Sprints", "OKRs", "Team Playbooks", "Code & Creative Reviews"],
    practicalExperience: {
      ar: "خبرة متواصلة في إدارة فرق عمل وموظفين في بيئات عمل متسارعة ومتعددة التخصصات.",
      en: "Proven track record leading staff and multidisciplinary teams in fast-paced commercial environments.",
    },
    relatedProjectCategories: ["web-development", "marketing-campaigns"],
    order: 6,
    status: "published",
  },
  {
    id: "software-development",
    slug: "software-development",
    title: { ar: "برمجة المواقع وتطبيقات الموبايل (App Store • Google Play • AppGallery)", en: "Web & Mobile App Development (iOS, Android & AppGallery)" },
    tagline: { ar: "برمجة مواقع ومنصات ومتاجر وتطبيقات هواتف ذكية في مصر والسعودية والإمارات وقطر والكويت", en: "Engineering fast full-stack web platforms and iOS/Android/AppGallery mobile apps" },
    description: {
      ar: "برمجة المواقع الإلكترونية، المتاجر الإلكترونية، منصات SaaS، وبرمجة تطبيقات الموبايل ونشرها رسميًا على App Store (أب ستور) و Google Play (جوجل بلاي) و Huawei AppGallery (أب جاليري) بأعلى معايير السرعة والأمان في مصر والخليج.",
      en: "Production web engineering, e-commerce platforms, SaaS dashboards, and native/cross-platform mobile apps published to Apple App Store, Google Play, and Huawei AppGallery across Egypt & GCC.",
    },
    skills: {
      ar: ["برمجة المواقع والأنظمة Full-Stack", "برمجة تطبيقات App Store و Google Play و AppGallery", "برمجة المتاجر الإلكترونية وبوابات الدفع", "تصميم قواعد البيانات والأمان السحابي"],
      en: ["Full-Stack Web Engineering", "App Store, Google Play & AppGallery Mobile Apps", "E-Commerce & Payment Gateways", "Cloud Security & Database Architecture"],
    },
    services: {
      ar: ["برمجة مواقع الشركات والمنصات ولوحات التحكم", "برمجة ونشر تطبيقات أندرويد وآيفون وهواوي", "تطوير متاجر التجارة الإلكترونية وربط الـ APIs"],
      en: ["Custom Corporate Websites & SaaS Systems", "iOS, Android & Huawei AppGallery Applications", "E-Commerce Stores & Cloud Integrations"],
    },
    tools: [
      "TypeScript", "Next.js", "React", "Node.js", "Express", "Firebase",
      "PostgreSQL", "MySQL", "MongoDB", "PHP", "Laravel", "Python",
      "React Native", "Flutter", "Docker", "Linux / VPS", "Git / GitHub", "REST APIs",
    ],
    practicalExperience: {
      ar: "بناء وتشغيل مواقع ومنصات وتطبيقات موبايل إنتاجية تجمع بين السرعة الفائقة، قواعد البيانات المؤمّنة، والتكامل الكامل مع متاجر التطبيقات.",
      en: "Architected and delivered full-stack web platforms and mobile apps combining modern interfaces, secured cloud data layers, and production store deployments.",
    },
    relatedProjectCategories: ["web-development", "mobile-applications", "ai-automation"],
    order: 7,
    status: "published",
  },
  {
    id: "ui-ux-design",
    slug: "ui-ux-design",
    title: { ar: "تصميم المواقع وواجهات المستخدم (UI/UX)", en: "Web Design & UI/UX Architecture" },
    tagline: { ar: "تصميم مواقع إلكترونية وتطبيقات فاخرة ترفع التحويل والثقة في مصر والخليج", en: "Human-centered web & app interfaces engineered for authority and conversion" },
    description: {
      ar: "خدمات تصميم المواقع الإلكترونية وتجربة المستخدم (UI/UX) للشركات والمتاجر والتطبيقات في مصر والسعودية والإمارات وقطر والكويت؛ بتصاميم فاخرة متجاوبة ومهيأة للتحويل السريع وتصدّر نتائج البحث.",
      en: "Executive web design, UI/UX systems, and mobile prototypes for companies and e-commerce brands across Egypt, KSA, UAE, Qatar, and Kuwait.",
    },
    skills: {
      ar: ["تصميم المواقع الإلكترونية المتجاوبة", "تصميم واجهات تطبيقات الموبايل UI/UX", "بناء أنظمة التصميم (Design Systems)", "التصميم الموجه لرفع معدل التحويل (CRO)"],
      en: ["Responsive Executive Web Design", "Mobile App UI/UX Prototyping", "Modular Design Systems", "Conversion-Focused UI"],
    },
    services: {
      ar: ["تصميم مواقع شركات وصفحات هبوط فاخرة", "تصميم واجهات المتاجر الإلكترونية وتطبيقات الموبايل", "تدقيق وإعادة تصميم المواقع لرفع المبيعات"],
      en: ["Luxury Corporate Websites & Landing Pages", "E-Commerce & Mobile App UI/UX Design", "UX Audits & Conversion Redesigns"],
    },
    tools: ["Figma", "Adobe Photoshop", "Adobe Illustrator", "Tailwind Design Tokens"],
    practicalExperience: {
      ar: "الدمج بين الفهم التسويقي لسلوك العميل في مصر والخليج والقدرة التقنية على تحويل تصميم الموقع إلى كود فائق السرعة.",
      en: "Uniting behavioral marketing psychology with front-end engineering precision so designs ship faithfully.",
    },
    relatedProjectCategories: ["ui-ux", "web-development", "mobile-applications"],
    order: 8,
    status: "published",
  },
  {
    id: "graphic-design",
    slug: "graphic-design",
    title: { ar: "التصميم الجرافيكي", en: "Graphic Design" },
    tagline: { ar: "هويات بصرية ومواد إبداعية تعكس الهيبة والوضوح", en: "Visual identities and brand collateral crafted with precision and authority" },
    description: {
      ar: "تصميم الهويات البصرية، الحملات الإعلانية، الملفات التعريفية، والمطبوعات التي تمنح العلامة التجارية حضورًا متسقًا ومقنعًا.",
      en: "Creating cohesive brand identities, campaign visuals, executive decks, and marketing collateral that command market trust.",
    },
    skills: {
      ar: ["بناء الهوية البصرية", "تصميم الإعلانات التسويقية", "تصميم الملفات التعريفية", "التكوين والتايبوجرافي"],
      en: ["Visual Identity Design", "Campaign Art Direction", "Executive Profiles & Decks", "Typography & Layout"],
    },
    services: {
      ar: ["تصميم الهوية البصرية الكاملة", "التصميم الإبداعي للحملات", "تصميم المواد التسويقية"],
      en: ["Full Brand Identities", "Campaign Creative Suites", "Marketing & Print Collateral"],
    },
    tools: ["Adobe Photoshop", "Adobe Illustrator", "Figma"],
    practicalExperience: {
      ar: "تصميم وتوجيه المواد البصرية لعشرات الحملات والعلامات التجارية بما يخدم أهداف المبيعات.",
      en: "Art-directed visual systems and campaign assets engineered to elevate brand perception and ad performance.",
    },
    relatedProjectCategories: ["branding-graphic-design", "marketing-campaigns"],
    order: 9,
    status: "published",
  },
  {
    id: "photography",
    slug: "photography",
    title: { ar: "التصوير الفوتوغرافي", en: "Photography" },
    tagline: { ar: "صورة احترافية تنقل جودة المنتج وقيمة العلامة", en: "Commercial visual storytelling capturing product quality and brand prestige" },
    description: {
      ar: "تصوير المنتجات، العقارات، البورتريه المهني، والفعاليات بتوجيه إضاءة وتكوين يخدم الهوية التجارية والحملات التسويقية.",
      en: "Commercial product, real estate, executive portrait, and event photography aligned with campaign art direction.",
    },
    skills: {
      ar: ["التكوين والإضاءة التجارية", "تصوير المنتجات والمشروعات", "البورتريه المهني", "المعالجة اللونية"],
      en: ["Commercial Lighting & Framing", "Product & Property Shoots", "Executive Portraiture", "Color Retouching"],
    },
    services: {
      ar: ["تصوير المنتجات والعقارات", "جلسات التصوير المؤسسي", "معالجة وتهيئة الصور للحملات"],
      en: ["Product & Property Photography", "Corporate Portrait Sessions", "Campaign Retouching"],
    },
    tools: ["Adobe Photoshop", "Lighting Direction", "Commercial Camera Systems"],
    practicalExperience: {
      ar: "ربط التصوير الفوتوغرافي مباشرة باحتياجات الحملات الإعلانية لضمان جاهزية المحتوى البصري للنشر.",
      en: "Integrated commercial photography directly into campaign production pipelines for high-performing creatives.",
    },
    relatedProjectCategories: ["photography", "branding-graphic-design"],
    order: 10,
    status: "published",
  },
  {
    id: "video-production",
    slug: "video-production",
    title: { ar: "إنتاج ومونتاج الفيديو", en: "Video Production & Editing" },
    tagline: { ar: "سرد بصري ديناميكي يصنع الانتباه ويقود القرار", en: "Dynamic video storytelling built for retention and conversion" },
    description: {
      ar: "تخطيط وتصوير ومونتاج الفيديوهات الإعلانية والتعريفية والريلز التعليمية والتسويقية بإيقاع احترافي وتصحيح ألوان وصوت متقن.",
      en: "Scripting, directing, and editing promotional films, property showcases, and social reels with crisp pacing and color grading.",
    },
    skills: {
      ar: ["المونتاج السردي والإعلاني", "تصحيح الألوان", "هندسة الصوت والمؤثرات", "تهيئة الفيديو للمنصات"],
      en: ["Commercial & Story Editing", "Color Grading", "Audio Mixing", "Multi-Platform Cutdowns"],
    },
    services: {
      ar: ["إنتاج الفيديوهات الإعلانية", "مونتاج فيديوهات العقارات والشركات", "سلاسل المحتوى المرئي"],
      en: ["Commercial Ad Films", "Real Estate & Corporate Videos", "Educational Video Series"],
    },
    tools: ["Adobe Premiere Pro", "Adobe Photoshop", "Adobe Illustrator"],
    practicalExperience: {
      ar: "إنتاج ومونتاج محتوى مرئي متكامل للحملات الإعلانية والمنصات الرقمية والبرامج التدريبية.",
      en: "Produced and edited high-retention video assets across paid campaigns, brand launches, and training programs.",
    },
    relatedProjectCategories: ["video-production", "marketing-campaigns"],
    order: 11,
    status: "published",
  },
  {
    id: "life-coaching",
    slug: "life-coaching",
    title: { ar: "الكوتشنج وتطوير الذات (Life Coaching)", en: "Life Coaching" },
    tagline: { ar: "مرافقة مهنية وشخصية معتمدة لصناعة الوضوح واتخاذ القرار", en: "Certified coaching frameworks to unlock clarity, confidence, and decisive action" },
    description: {
      ar: "جلسات كوتشنج مهيكلة ومعتمدة تساعد الأفراد والقادة ورواد الأعمال على ترتيب الأولويات وتجاوز العقبات وبناء خطط نمو عملية.",
      en: "Structured coaching sessions empowering professionals and founders to clarify goals, overcome blocks, and build sustainable momentum.",
    },
    skills: {
      ar: ["الاستماع التحليلي والأسئلة الفعالة", "تخطيط الأهداف الشخصية والمهنية", "توازن القيادة والحياة", "بناء العادات التنفيذية"],
      en: ["Analytical Coaching Inquiry", "Personal & Career Roadmapping", "Executive Balance", "Habit & Action Accountability"],
    },
    services: {
      ar: ["جلسات كوتشنج فردية", "توجيه المسار المهني والقيادي", "برامج التحول الشخصي"],
      en: ["1-on-1 Coaching Sessions", "Career & Leadership Direction", "Personal Growth Programs"],
    },
    tools: ["Certified Coaching Frameworks", "Goal Architecture", "Action Tracking"],
    practicalExperience: {
      ar: "حاصل على اعتماد Certified Life Coach من الأكاديمية الدولية للتدريب والتطوير.",
      en: "Certified Life Coach accredited by the International Academy for Training and Development.",
    },
    relatedProjectCategories: ["marketing-campaigns"],
    order: 12,
    status: "published",
  },
  {
    id: "professional-training",
    slug: "professional-training",
    title: { ar: "التدريب الاحترافي (TOT)", en: "Professional Training (TOT)" },
    tagline: { ar: "تصميم وتقديم برامج تدريبية عملية تُحدث فارقًا حقيقيًا", en: "Designing and delivering transformative corporate and academy training" },
    description: {
      ar: "إعداد الحقائب التدريبية وتقديم الورش والدورات المعتمدة بأساليب تفاعلية تدمج الخبرة السوقية مع منهجيات تدريب المدربين.",
      en: "Curriculum design and interactive facilitation combining real market case studies with certified Train-of-Trainers methodologies.",
    },
    skills: {
      ar: ["تصميم الحقائب التدريبية", "الإلقاء والتيسير التفاعلي", "تقييم أثر التدريب", "ورش العمل التطبيقية"],
      en: ["Curriculum Architecture", "Interactive Facilitation", "Learning Impact Assessment", "Hands-On Workshops"],
    },
    services: {
      ar: ["تقديم دورات داخل الأكاديميات والمؤسسات", "ورش عمل مخصصة للشركات", "تأهيل الفرق المهنية"],
      en: ["Corporate & Academy Programs", "Custom Executive Workshops", "Team Upskilling Tracks"],
    },
    tools: ["TOT Methodologies", "Case-Study Simulations", "Interactive Assessments"],
    practicalExperience: {
      ar: "مدرب محترف معتمد (Certified TOT Trainer) وتقديم دورات تدريبية داخل الأكاديمية الدولية للتدريب والتطوير.",
      en: "Certified TOT Trainer with hands-on course delivery inside the International Academy for Training and Development.",
    },
    relatedProjectCategories: ["marketing-campaigns"],
    order: 13,
    status: "published",
  },
  {
    id: "marketing-education",
    slug: "marketing-education",
    title: { ar: "كورسات وتعليم التسويق", en: "Marketing Courses & Education" },
    tagline: { ar: "نقل خبرة 15 عامًا في التسويق بأسلوب تطبيقي مباشر", en: "Translating 15 years of market execution into practical marketing education" },
    description: {
      ar: "تقديم كورسات متخصصة في التسويق والتسويق الرقمي وإدارة الحملات والتسويق العقاري تركز على المهارات المطلوبة فعليًا في سوق العمل.",
      en: "Specialized courses in marketing fundamentals, digital marketing, media buying, and real estate growth grounded in real execution.",
    },
    skills: {
      ar: ["تبسيط المفاهيم الاستراتيجية", "التطبيق العملي على الحملات", "مراجعة خطط المتدربين", "تطوير الجاهزية لسوق العمل"],
      en: ["Applied Strategy Teaching", "Live Campaign Walkthroughs", "Student Plan Reviews", "Market-Readiness Coaching"],
    },
    services: {
      ar: ["دبلومات وكورسات التسويق المتخصصة", "تدريب فرق التسويق بالشركات", "برامج إرشاد للمسوقين"],
      en: ["Specialized Marketing Courses", "In-House Marketing Training", "Practitioner Mentorship"],
    },
    tools: ["Marketing Frameworks", "Live Ad Platforms", "Practical Capstone Projects"],
    practicalExperience: {
      ar: "خبرة في تقديم كورسات متخصصة في التسويق وتخريج كوادر قادرة على التخطيط والتنفيذ.",
      en: "Proven experience delivering specialized marketing courses preparing practitioners for real-world execution.",
    },
    relatedProjectCategories: ["marketing-campaigns", "media-buying"],
    order: 14,
    status: "published",
  },
  {
    id: "ai-solutions",
    slug: "ai-solutions",
    title: { ar: "الذكاء الاصطناعي وأتمتة الأعمال", en: "AI Solutions & Business Automation" },
    tagline: { ar: "موظفو مبيعات ذكاء اصطناعي وأتمتة تربط موقعك وواتساب وCRM لتسريع المبيعات", en: "AI sales agents and automated workflows connecting web, WhatsApp, and CRM" },
    description: {
      ar: "تصميم وبناء وكلاء مبيعات وخدمة عملاء بالذكاء الاصطناعي يعملون على مدار الساعة باللهجتين العربية والخليجية والإنجليزية، وربط أنظمة الأتمتة لتسجيل العملاء المحتملين وإصدار العروض تلقائياً.",
      en: "Architecting 24/7 bilingual AI sales and support agents alongside n8n/API automation pipelines connecting storefronts, WhatsApp, Google Sheets, and CRMs.",
    },
    skills: {
      ar: ["بناء وكلاء المبيعات AI", "أتمتة واتساب وCRM", "تكامل API وWebhooks", "توليد المحتوى والإعلانات بالـ AI"],
      en: ["AI Sales Agent Engineering", "WhatsApp & CRM Automation", "API & Webhook Orchestration", "AI Commercial Creative Workflows"],
    },
    services: {
      ar: ["موظف مبيعات ذكاء اصطناعي للموقع وواتساب", "أتمتة تسجيل الليدز وإرسال العروض", "بناء أدوات AI داخلية لملفات الشركة"],
      en: ["24/7 Website & WhatsApp AI Agent", "Automated Lead & Quote Pipelines", "Private RAG & Internal AI Tools"],
    },
    tools: ["Gemini & LLM APIs", "n8n / Make Workflows", "WhatsApp Business API", "Next.js Edge Functions", "RAG Knowledge Bases"],
    practicalExperience: {
      ar: "دمج تقنيات الذكاء الاصطناعي التطبيقي في منصات مثل العقار والأسواق الرقمية لأتمتة التفاعل وتقليل وقت الاستجابة.",
      en: "Applied production AI systems powering lead qualification, semantic workflows, and automated client onboarding across regional platforms.",
    },
    relatedProjectCategories: ["ai-automation", "web-development"],
    order: 15,
    status: "published",
  },
  {
    id: "game-development",
    slug: "game-development",
    title: { ar: "تصميم وبرمجة الألعاب والتجارب التفاعلية", en: "Game Development & Interactive Gamification" },
    tagline: { ar: "ألعاب ويب وموبايل تفاعلية وتجارب 2D/3D ترفع التفاعل والمبيعات", en: "Interactive 2D/3D web, mobile, and branded promotional games that drive retention" },
    description: {
      ar: "تصميم وبرمجة الألعاب التفاعلية لمتصفحات الويب والهواتف (HTML5 / Three.js / WebGL / Mobile)، بما يشمل ألعاب التلعيب التسويقي للبراندات (Gamification) وتجميع بيانات العملاء المحتملين بأسلوب مبتكر.",
      en: "Engineering smooth 2D/3D browser and cross-platform mobile games plus branded gamification experiences (Spin & Win, seasonal quests) built for engagement and lead capture.",
    },
    skills: {
      ar: ["محركات HTML5 وWebGL", "تطوير ألعاب Three.js وCanvas", "تصميم اقتصاد اللعبة والمراحل", "ألعاب التلعيب التسويقي للبراندات"],
      en: ["HTML5 & WebGL Game Loops", "Three.js & Canvas 2D/3D", "Core Loop & Progression Design", "Branded Lead-Gen Gamification"],
    },
    services: {
      ar: ["ألعاب ترويجية وتفاعلية للعلامات التجارية", "ألعاب ويب وموبايل 2D و3D خفيفة", "لوحات صدارة ونظام نقاط ومكافآت"],
      en: ["Branded Promotional Mini-Games", "2D/3D Web & Mobile Arcade Builds", "Leaderboards & Reward Engines"],
    },
    tools: ["TypeScript", "Three.js", "HTML5 Canvas / Phaser", "Capacitor Mobile Packaging", "Firebase Realtime"],
    practicalExperience: {
      ar: "بناء واجهات وتجارب تفاعلية ثلاثية الأبعاد سريعة التحميل ومتوافقة مع أجهزة الجوال والمتصفحات الحديثة.",
      en: "Built high-frame-rate WebGL interactive scenes and mobile-ready client-side experiences optimized for instant browser playback.",
    },
    relatedProjectCategories: ["mobile-applications", "web-development", "ui-ux"],
    order: 16,
    status: "published",
  },
];

export const DEFAULT_SKILLS: SkillItem[] = [
  // Marketing Skills
  {
    id: "skill-digital-strategy",
    name: { ar: "استراتيجيات التسويق والتسويق الإلكتروني", en: "Digital & Strategic Marketing" },
    category: "marketing",
    level: 96,
    description: { ar: "تخطيط وتنفيذ الخطط التسويقية الشاملة وبناء مسارات التحويل", en: "End-to-end marketing planning, positioning, and conversion funnels" },
    visible: true,
    order: 1,
  },
  {
    id: "skill-real-estate-mkt",
    name: { ar: "التسويق العقاري وإطلاق المشروعات", en: "Real Estate Marketing" },
    category: "marketing",
    level: 95,
    description: { ar: "إدارة حملات المطورين والوساطة العقارية وتأهيل العملاء المحتملين", en: "Developer launches, investor targeting, and qualified lead generation" },
    visible: true,
    order: 2,
  },
  {
    id: "skill-media-buying",
    name: { ar: "ميديا باينج وإدارة الميزانيات الإعلانية (Media Buying)", en: "Media Buying & Budget Management" },
    category: "marketing",
    level: 95,
    description: { ar: "تحقيق أعلى عائد على الإنفاق الإعلاني عبر القنوات المدفوعة", en: "Capital-efficient paid campaigns and attribution optimization" },
    visible: true,
    order: 3,
  },
  {
    id: "skill-sector-auto-cosmetics",
    name: { ar: "تسويق السيارات ومستحضرات التجميل", en: "Automotive & Cosmetics Marketing" },
    category: "marketing",
    level: 92,
    description: { ar: "خبرة قطاعية في بناء الطلب والتموضع التجاري للمنتجات والوكالات", en: "Specialized campaign execution across automotive and beauty verticals" },
    visible: true,
    order: 4,
  },
  // Leadership Skills
  {
    id: "skill-marketing-mgmt",
    name: { ar: "إدارة التسويق وتطوير الأعمال", en: "Marketing Management & Business Development" },
    category: "leadership",
    level: 95,
    description: { ar: "قيادة إدارات التسويق وتوسيع الشراكات وتحقيق الأهداف التجارية", en: "Directing marketing departments, commercial partnerships, and growth targets" },
    visible: true,
    order: 5,
  },
  {
    id: "skill-team-leadership",
    name: { ar: "قيادة فرق العمل والموظفين", en: "Team & Staff Leadership" },
    category: "leadership",
    level: 94,
    description: { ar: "بناء الفرق متعددة التخصصات وإدارة الأداء والتحفيز", en: "Managing cross-functional teams, workflows, and delivery excellence" },
    visible: true,
    order: 6,
  },
  {
    id: "skill-coaching-training",
    name: { ar: "التدريب الاحترافي والكوتشنج (TOT & Life Coaching)", en: "TOT Training & Life Coaching" },
    category: "leadership",
    level: 93,
    description: { ar: "تأهيل الكوادر وتقديم الدورات المتخصصة بأساليب معتمدة", en: "Certified training facilitation and leadership development" },
    visible: true,
    order: 7,
  },
  // Programming Skills
  {
    id: "skill-frontend",
    name: { ar: "HTML, CSS, JavaScript, TypeScript, React, Next.js", en: "HTML, CSS, JavaScript, TypeScript, React, Next.js" },
    category: "programming",
    level: 94,
    description: { ar: "بناء واجهات وتطبيقات ويب حديثة سريعة الاستجابة ومُحسّنة لمحركات البحث", en: "Modern reactive web architectures with strict TypeScript and SSR/SEO" },
    tools: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js"],
    visible: true,
    order: 8,
  },
  {
    id: "skill-backend",
    name: { ar: "Node.js, Express, PHP, Laravel, Python, REST APIs", en: "Node.js, Express, PHP, Laravel, Python, REST APIs" },
    category: "programming",
    level: 91,
    description: { ar: "تطوير الخوادم والخدمات الخلفية وبناء واجهات برمجة التطبيقات الآمنة", en: "Scalable server backends, business APIs, and service integrations" },
    tools: ["Node.js", "Express", "PHP", "Laravel", "Python", "REST APIs"],
    visible: true,
    order: 9,
  },
  {
    id: "skill-databases",
    name: { ar: "Firebase, PostgreSQL, MySQL, MongoDB", en: "Firebase, PostgreSQL, MySQL, MongoDB" },
    category: "programming",
    level: 92,
    description: { ar: "تصميم هياكل البيانات العلائقية والسحابية وقواعد الأمان والفهارس", en: "Relational & NoSQL data modeling, cloud security rules, and indexing" },
    tools: ["Firebase", "PostgreSQL", "MySQL", "MongoDB"],
    visible: true,
    order: 10,
  },
  {
    id: "skill-mobile",
    name: { ar: "React Native & Flutter", en: "React Native & Flutter" },
    category: "programming",
    level: 88,
    description: { ar: "تطوير تطبيقات الهواتف الذكية لنظامي Android وiOS", en: "Cross-platform mobile application engineering for Android & iOS" },
    tools: ["React Native", "Flutter"],
    visible: true,
    order: 11,
  },
  // Design Skills
  {
    id: "skill-ui-ux",
    name: { ar: "تصميم واجهات وتجربة المستخدم (UI/UX & Figma)", en: "UI/UX Design & Figma" },
    category: "design",
    level: 94,
    description: { ar: "تصميم النظم البصرية وتدفقات المستخدم والنماذج التفاعلية", en: "User flows, interactive prototypes, and high-trust design systems" },
    tools: ["Figma"],
    visible: true,
    order: 12,
  },
  {
    id: "skill-graphic",
    name: { ar: "التصميم الجرافيكي (Photoshop & Illustrator)", en: "Graphic Design (Photoshop & Illustrator)" },
    category: "design",
    level: 93,
    description: { ar: "بناء الهويات البصرية وتصاميم الحملات والمواد الإعلانية", en: "Brand identities, vector illustration, and campaign graphics" },
    tools: ["Adobe Photoshop", "Adobe Illustrator"],
    visible: true,
    order: 13,
  },
  // Creative Skills
  {
    id: "skill-photography",
    name: { ar: "التصوير الفوتوغرافي التجاري", en: "Commercial Photography" },
    category: "creative",
    level: 89,
    description: { ar: "تصوير المنتجات والعقارات والبورتريه وتوجيه الإضاءة", en: "Product, real estate, and executive photography" },
    visible: true,
    order: 14,
  },
  {
    id: "skill-video",
    name: { ar: "إنتاج ومونتاج الفيديو (Adobe Premiere Pro)", en: "Video Production & Editing (Premiere Pro)" },
    category: "creative",
    level: 91,
    description: { ar: "الإخراج والمونتاج وتصحيح الألوان للأفلام الإعلانية والمحتوى الرقمي", en: "Commercial editing, pacing, color grading, and campaign films" },
    tools: ["Adobe Premiere Pro"],
    visible: true,
    order: 15,
  },
  // Technical Infrastructure
  {
    id: "skill-infra",
    name: { ar: "Linux / VPS, Docker, Git / GitHub", en: "Linux / VPS, Docker, Git / GitHub" },
    category: "infrastructure",
    level: 89,
    description: { ar: "إدارة الخوادم، الحاويات، وتدفقات النشر والتحكم في الإصدارات", en: "Server administration, containerization, and version-controlled delivery" },
    tools: ["Linux / VPS", "Docker", "Git / GitHub"],
    visible: true,
    order: 16,
  },
  // AI & Automation
  {
    id: "skill-ai-automation",
    name: { ar: "تكاملات الذكاء الاصطناعي والأتمتة (AI Integration & Automation)", en: "AI Integration & Workflow Automation" },
    category: "ai-automation",
    level: 93,
    description: { ar: "دمج نماذج الذكاء الاصطناعي وأتمتة العمليات التجارية والتسويقية", en: "Embedding AI models and automating commercial & marketing operations" },
    tools: ["AI Integration", "Automation"],
    visible: true,
    order: 17,
  },
];

export const DEFAULT_CERTIFICATIONS: CertificationItem[] = [
  {
    id: "cert-bcom",
    title: { ar: "بكالوريوس تجارة", en: "Bachelor of Commerce (B.Com)" },
    issuer: { ar: "مؤهل جامعي معتمد", en: "Accredited University Degree" },
    issueDate: "",
    credentialType: "degree",
    description: {
      ar: "الأساس الأكاديمي في التجارة، الإدارة، الاقتصاد، والمحاسبة بما يدعم الرؤية الاستثمارية والتسويقية للأعمال.",
      en: "Academic foundation in commerce, management, economics, and financial principles powering business growth.",
    },
    order: 1,
    status: "published",
  },
  {
    id: "cert-life-coach",
    title: { ar: "مدرب حياة معتمد (Certified Life Coach)", en: "Certified Life Coach" },
    issuer: { ar: "الأكاديمية الدولية للتدريب والتطوير", en: "International Academy for Training and Development" },
    issueDate: "",
    credentialType: "certification",
    description: {
      ar: "اعتماد مهني في ممارسة الكوتشنج، بناء الأهداف، وتوجيه الأفراد والقادة نحو الأداء المتوازن.",
      en: "Professional accreditation in life coaching methodologies, clarity frameworks, and executive personal development.",
    },
    order: 2,
    status: "published",
  },
  {
    id: "cert-tot",
    title: { ar: "مدرب محترف معتمد (Certified TOT Trainer)", en: "Certified TOT Trainer (Train of Trainers)" },
    issuer: { ar: "الأكاديمية الدولية للتدريب والتطوير", en: "International Academy for Training and Development" },
    issueDate: "",
    credentialType: "certification",
    description: {
      ar: "اعتماد تدريب المدربين وتصميم الحقائب التدريبية وإدارة القاعات التفاعلية وتقييم المخرجات التعليمية.",
      en: "Accredited Train-of-Trainers certification in instructional design, workshop facilitation, and learning outcomes.",
    },
    order: 3,
    status: "published",
  },
];

export const DEFAULT_TRAINING_PROGRAMS: TrainingProgram[] = [
  {
    id: "train-academy-tracks",
    title: { ar: "البرامج التدريبية داخل الأكاديمية الدولية للتدريب والتطوير", en: "Training Programs at the International Academy for Training & Development" },
    category: { ar: "التدريب المؤسسي والأكاديمي", en: "Academy & Institutional Training" },
    institution: { ar: "الأكاديمية الدولية للتدريب والتطوير", en: "International Academy for Training and Development" },
    format: { ar: "حضوري / أونلاين تفاعلي", en: "In-Person / Interactive Online" },
    duration: { ar: "برامج وورش عمل متدرجة", en: "Modular Programs & Workshops" },
    description: {
      ar: "تقديم دورات تدريبية عملية وبرامج تطوير مهارات داخل الأكاديمية الدولية للتدريب والتطوير بأساليب حديثة تجمع بين التأسيس والتطبيق.",
      en: "Facilitating practical training programs and skill-building cohorts at the International Academy for Training and Development.",
    },
    topics: {
      ar: ["تنمية المهارات القيادية والمهنية", "تطبيقات التخطيط وإدارة الوقت", "بناء القدرات الشخصية عبر الكوتشنج"],
      en: ["Leadership & Professional Skills", "Strategic Planning & Productivity", "Coaching-Driven Personal Growth"],
    },
    order: 1,
    status: "published",
  },
  {
    id: "train-marketing-courses",
    title: { ar: "كورسات متخصصة في التسويق والتسويق الإلكتروني", en: "Specialized Marketing & Digital Marketing Courses" },
    category: { ar: "تعليم التسويق", en: "Marketing Education" },
    institution: { ar: "برامج تدريب متخصصة — أحمد الجارحي", en: "Specialized Programs — Ahmed Elgarhy" },
    format: { ar: "تطبيق عملي + دراسات حالة واقعية", en: "Hands-On Practice + Live Case Frameworks" },
    duration: { ar: "مسارات مكثفة وورش للشركات", en: "Intensive Tracks & Corporate Workshops" },
    description: {
      ar: "برامج تعليمية متخصصة تغطي استراتيجية التسويق الإلكتروني، التسويق العقاري، الميديا باينج (Media Buying)، وتحليل الأداء بما يواكب احتياجات السوق في مصر والخليج.",
      en: "Specialized marketing courses covering strategic positioning, real estate marketing, media buying, and performance analytics.",
    },
    topics: {
      ar: ["أساسيات واستراتيجيات التسويق الحديث", "تخطيط وإدارة حملات Media Buying", "منهجيات التسويق العقاري وبناء قمع المبيعات", "ربط التسويق بالأتمتة وأدوات الذكاء الاصطناعي"],
      en: ["Modern Marketing Strategy & Positioning", "Media Buying Planning & Optimization", "Real Estate Funnel Architecture", "Marketing Automation & AI Tools"],
    },
    order: 2,
    status: "published",
  },
];

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  id: "global",
  siteName: {
    ar: "أحمد الجارحي | Ahmed Elgarhy",
    en: "Ahmed Elgarhy | أحمد الجارحي",
  },
  domain: "https://ahmedelgarhy.com",
  defaultLocale: "ar",
  logoUrl: "/brand/ae-infinity.png",
  primaryColor: "#071F49",
  secondaryColor: "#0A2858",
  accentColor: "#6682AA",
  contactEmail: "",
  contactPhone: "",
  whatsappUrl: "https://wa.me/mr.elgarhy",
  location: {
    ar: "متاح للتعاون الإقليمي والدولي",
    en: "Available for Regional & Global Collaboration",
  },
  socialLinks: {
    facebook: "https://www.facebook.com/dr.ahmed.elgarhy",
    instagram: "https://www.instagram.com/dr.ahmed.elgarhy",
    youtube: "https://www.youtube.com/@ahmedelgarhy",
    telegram: "https://t.me/ahmedelgarhyone",
    snapchat: "https://www.snapchat.com/add/mr.elgarhy",
  },
  gaMeasurementId: "G-NNF03718MC",
  homeSections: {
    showTestimonials: true,
    showArticles: true,
    showFeaturedProjects: true,
    showStats: true,
  },
  seoPages: [
    {
      path: "/",
      title: {
        ar: "أحمد الجارحي | قيادة التسويق، هندسة البرمجيات، والتصميم الاستراتيجي",
        en: "Ahmed Elgarhy | Marketing Leadership, Software Engineering & Digital Architecture",
      },
      description: {
        ar: "المنصة الرسمية لأحمد الجارحي — 15 عامًا من الخبرة في إدارة التسويق، التسويق العقاري، Media Buying، البرمجة، UI/UX، والتدريب المعتمد.",
        en: "Official digital ecosystem of Ahmed Elgarhy — 15 years uniting Marketing Leadership, Real Estate Growth, Media Buying, Software Engineering, UI/UX, and Certified Training.",
      },
      keywords: ["Ahmed Elgarhy", "أحمد الجارحي", "Marketing Manager", "Full-Stack Engineer", "Real Estate Marketing", "Media Buying", "TOT Trainer", "Life Coach"],
      canonicalUrl: "https://ahmedelgarhy.com",
    },
  ],
};
