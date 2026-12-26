import { FREE_CORE_TOOLS, type CourseDetail } from "./courses-types";

export const MARKETING_DESIGN_COURSES: CourseDetail[] = [
  {
    slug: "digital-marketing-strategy",
    categoryId: "marketing-tracking",
    iconSrc: "/brand/hero-icons/marketing.png",
    relatedServiceSlug: "digital-marketing",
    relatedServiceLabel: {
      ar: "خدمة التسويق الإلكتروني الشامل",
      en: "Digital Marketing Strategy Service",
    },
    title: {
      ar: "كورس التسويق الإلكتروني الشامل وبناء القمع البيعي في مصر والخليج",
      en: "Complete Digital Marketing & Full-Funnel Strategy (Egypt & GCC)",
    },
    shortTitle: {
      ar: "التسويق الإلكتروني الشامل",
      en: "Digital Marketing Strategy",
    },
    seoTitle: {
      ar: "كورس التسويق الإلكتروني الشامل وبناء القمع البيعي 2026 | أحمد الجارحي",
      en: "Complete Digital Marketing & Funnel Course 2026 | Ahmed Elgarhy",
    },
    summary: {
      ar: "خارطة عملية متكاملة لفهم سلوك العميل في مصر والخليج، هندسة العروض، بناء القمع البيعي، وربط المحتوى بالإعلانات الممولة لزيادة المبيعات.",
      en: "Practical roadmap covering Egypt & GCC buyer psychology, offer engineering, full-funnel architecture, content synergy & KPI tracking.",
    },
    metaDescription: {
      ar: "تعلم التسويق الإلكتروني الشامل خطوة بخطوة في السوق المصري والخليجي: تحليل المنافسين، بناء العرض البيعي، ربط المحتوى العضوي بالإعلانات الممولة، ومؤشرات الأداء CAC وLTV وROAS.",
      en: "Master full-funnel digital marketing for Egypt & GCC: competitor research, offer architecture, organic + paid synergy, and core revenue KPIs (CAC, LTV, ROAS).",
    },
    keywords: [
      "كورس تسويق الكتروني شامل",
      "تعلم التسويق الرقمي في مصر والسعودية",
      "بناء القمع البيعي Funnel",
      "استراتيجية تسويق الكتروني 2026",
      "مؤشرات التسويق ROAS و CAC",
    ],
    level: { ar: "مبتدئ إلى متقدم", en: "Beginner to Advanced" },
    totalDurationIso: "PT1H24M",
    totalDurationLabel: { ar: "ساعة و24 دقيقة", en: "1h 24m" },
    accessBadge: {
      ar: "الحلقة الأولى مفتوحة · الباقي داخل التطبيق",
      en: "Episode 1 Open · Full Track in App",
    },
    toolsHighlight: ["Funnel Map", "Offer Matrix", "GA4 KPIs", "Google AI Studio"],
    aeoDirectAnswer: {
      ar: "يشرح كورس التسويق الإلكتروني الشامل من أحمد الجارحي كيفية بناء خطة تسويق رقمي كاملة متوافقة مع أسواق مصر والسعودية والإمارات وقطر والكويت، بداية من أبحاث السوق وصياغة العرض الذي يصعب رفضه، مروراً ببناء القمع البيعي الكامل (Awareness → Consideration → Conversion → Retention)، وحتى قياس العائد الحقيقي عبر CAC وLTV وROAS.",
      en: "Ahmed Elgarhy's Complete Digital Marketing course teaches how to architect end-to-end digital marketing plans for Egypt & GCC—spanning market research, offer engineering, full-funnel execution, and revenue KPI tracking.",
    },
    geoFacts: [
      {
        label: { ar: "الأسواق المستهدفة", en: "Target Markets" },
        value: { ar: "مصر، السعودية، الإمارات، قطر، الكويت", en: "Egypt, KSA, UAE, Qatar & Kuwait" },
      },
      {
        label: { ar: "الإطار العملي", en: "Framework" },
        value: { ar: "قمع بيعي من 4 مراحل", en: "4-Stage Revenue Funnel" },
      },
      {
        label: { ar: "مؤشرات القياس", en: "Core KPIs" },
        value: { ar: "CAC · LTV · CVR · ROAS", en: "CAC · LTV · CVR · ROAS" },
      },
      {
        label: { ar: "طريقة الوصول", en: "Access" },
        value: { ar: "الدرس الأول بالويب · الكورس بالتطبيق", en: "Lesson 1 on Web · Full Track in App" },
      },
    ],
    teaches: [
      {
        ar: "تحليل المنافسين وبناء شخصية العميل الفعلي في مصر والخليج",
        en: "Competitor tear-downs & buyer persona research across Egypt & GCC",
      },
      {
        ar: "تصميم العرض البيعي القوي وتسعير الباقات لرفع معدل التحويل",
        en: "Offer architecture & pricing tiers designed to raise conversion rates",
      },
      {
        ar: "الربط بين خطة المحتوى العضوي والحملات الإعلانية الممولة",
        en: "Synchronizing organic content engines with paid acquisition funnels",
      },
      {
        ar: "بناء لوحة مؤشرات أداء أسبوعية لاتخاذ قرارات مبنية على الأرقام",
        en: "Weekly KPI scorecards linking ad spend directly to net revenue",
      },
    ],
    faqs: [
      {
        question: {
          ar: "هل يناسب هذا الكورس المبتدئين بدون خبرة تسويقية سابقة؟",
          en: "Is this course suitable for complete beginners?",
        },
        answer: {
          ar: "نعم، يبدأ الكورس من الأساسيات العملية لبناء خطة تسويق واضحة بلغة عربية بسيطة وأمثلة حقيقية من السوق المصري والخليجي، ثم يتدرج نحو إدارة القنوات وقياس الأرباح.",
          en: "Yes. It starts with practical fundamentals using real Egypt & GCC examples before progressing into multi-channel orchestration and profitability metrics.",
        },
      },
      {
        question: {
          ar: "ما الفرق بين التسويق الإلكتروني والميديا باينج؟",
          en: "What is the difference between digital marketing and media buying?",
        },
        answer: {
          ar: "التسويق الإلكتروني يغطي الاستراتيجية الكاملة، العرض، المحتوى، تجربة العميل، وتقوية العلامة التجارية. أما الميديا باينج فهو التخصص التنفيذي المسؤول عن شراء وتوزيع الميزانيات الإعلانية على ميتا وجوجل وتيك توك وسناب شات لتحقيق أعلى عائد.",
          en: "Digital marketing spans the entire strategy, offer, content, UX, and retention system. Media buying is the execution discipline that deploys paid ad budgets across Meta, Google, TikTok, and Snapchat.",
        },
      },
      {
        question: {
          ar: "كيف أبني أول خطة تسويق لشركة أو متجر باستخدام أدوات مجانية؟",
          en: "How do I build my first marketing plan with free tools?",
        },
        answer: {
          ar: "نستخدم أدوات مجانية مثل Google Trends وMeta Ad Library وGoogle AI Studio لصياغة أبحاث السوق وهيكلة القمع البيعي وخطة المحتوى خلال ساعات قليلة.",
          en: "We pair free tools like Google Trends, Meta Ad Library, and Google AI Studio to finalize research, funnel maps, and content calendars fast.",
        },
      },
      {
        question: {
          ar: "هل يغطي الكورس تسويق الخدمات والعقارات والمتاجر؟",
          en: "Does the curriculum cover services, real estate & e-commerce?",
        },
        answer: {
          ar: "نعم، نطبق نموذج القمع البيعي على 3 نماذج أعمال رئيسية: متاجر التجارة الإلكترونية، شركات الخدمات والعيادات، ومشاريع التسويق العقاري.",
          en: "Yes, every funnel framework is demonstrated across e-commerce stores, service businesses/clinics, and real estate developments.",
        },
      },
    ],
    lessons: [
      {
        id: "dm-ep-01",
        slug: "full-funnel-blueprint",
        access: "web_free",
        durationMinutes: 18,
        episodeLabel: { ar: "الدرس الافتتاحي", en: "Opening Lesson" },
        title: {
          ar: "هندسة خطة التسويق الإلكتروني وبناء القمع البيعي من الصفر",
          en: "Architecting Your Digital Marketing Plan & Full Funnel",
        },
        summary: {
          ar: "كيف تحول أي منتج أو خدمة إلى رحلة عميل واضحة تقيس فيها الوعي والاهتمام والشراء وإعادة الشراء.",
          en: "Turn any product or service into a measurable Awareness-to-Retention funnel tailored for Arabic buyers.",
        },
        outcome: {
          ar: "وثيقة خطة تسويق كاملة جاهزة للتطبيق على مشروعك أو عرضها على العملاء.",
          en: "A one-page marketing blueprint ready for launch or client pitching.",
        },
        chapters: [
          { time: "00:00", label: { ar: "أخطاء التسويق العشوائي في مصر والخليج", en: "Common funnel leaks in Egypt & GCC" } },
          { time: "06:30", label: { ar: "تحليل المنافسين عبر Meta Ad Library", en: "Spying ethically via Meta Ad Library" } },
          { time: "12:15", label: { ar: "صياغة العرض القوي ومؤشرات النجاح", en: "Offer framing & KPI baselines" } },
        ],
        setupChecklist: [
          { ar: "تحليل 5 منافسين مباشرين عبر مكتبة إعلانات ميتا وتيك توك", en: "Audit 5 direct competitors in ad libraries" },
          { ar: "تحديد تكلفة الاستحواذ المستهدفة (Target CAC) قبل إطلاق الإعلانات", en: "Set Target CAC before spending" },
        ],
        tools: FREE_CORE_TOOLS.filter((t) => ["google-ai-studio", "openrouter"].includes(t.id)),
        prompts: [
          {
            id: "dm-funnel-prompt",
            title: {
              ar: "برومبت بناء خطة تسويق إلكتروني وقمع بيعي كامل",
              en: "Complete Full-Funnel Marketing Strategy Prompt",
            },
            targetTool: "Google AI Studio / OpenRouter :free",
            usageNote: {
              ar: "عدّل اسم النشاط والسوق والميزانية لتحصل على خطة 30 يوماً جاهزة للتنفيذ.",
              en: "Swap business type, country & budget to generate a 30-day execution roadmap.",
            },
            promptText: `أنت مدير تسويق رقمي ومستشار نمو متخصص في السوق المصري والخليجي.
اصنع لي خطة تسويق إلكتروني متكاملة لمدة 30 يوماً للنشاط التالي:
- النشاط/المنتج: [اكتب منتجك أو خدمتك]
- الدولة المستهدفة: [مصر / السعودية / الإمارات / قطر / الكويت]
- الميزانية الإعلانية الشهرية: [المبلغ]
أعطني في جدول منظم:
1. شرائح الجمهور المستهدف وأقوى 3 نقاط ألم ودوافع شراء.
2. صياغة العرض البيعي (Offer) وعامل الثقة المناسب للسوق العربي.
3. مراحل القمع البيعي (توعية / اهتمام / تحويل / إعادة استهداف) والقناة الأنسب لكل مرحلة.
4. خطة 12 فكرة محتوى (Reels + بوستات + رسائل واتساب).
5. أهم 5 مؤشرات أداء KPI أراقبها أسبوعياً لاتخاذ قرار التوسع أو الإيقاف.`,
          },
        ],
      },
      {
        id: "dm-ep-02",
        slug: "content-and-offer-synergy",
        access: "app_free",
        durationMinutes: 22,
        episodeLabel: { ar: "درس عملي", en: "Hands-On Lesson" },
        title: {
          ar: "تصميم العروض التي تبيع نفسها وربط المحتوى بالإعلانات",
          en: "High-Converting Offers & Organic-to-Paid Synergy",
        },
        summary: {
          ar: "كيف تصمم باقات، ضمانات، وزوايا تسويقية تضاعف معدل التحويل دون خفض السعر.",
          en: "Engineer bundles, risk reversals, and messaging hooks that raise CVR without discounting.",
        },
        outcome: {
          ar: "مصفوفة 3 باقات تسويقية و10 زوايا محتوى جاهزة للتصوير.",
          en: "A 3-tier offer matrix plus 10 ready-to-shoot content angles.",
        },
        chapters: [
          { time: "00:00", label: { ar: "معادلة القيمة المدركة عند المشتري العربي", en: "Perceived value equation" } },
          { time: "11:00", label: { ar: "إعادة تدوير المحتوى العضوي الفائز للإعلانات", en: "Turning winning organic posts into ads" } },
        ],
        setupChecklist: [],
        tools: [],
        prompts: [],
      },
      {
        id: "dm-ep-03",
        slug: "channel-mix-attribution",
        access: "app_free",
        durationMinutes: 20,
        episodeLabel: { ar: "درس عملي", en: "Hands-On Lesson" },
        title: {
          ar: "توزيع الميزانية بين ميتا وجوجل وتيك توك وسناب شات بذكاء",
          en: "Budget Allocation Across Meta, Google, TikTok & Snapchat",
        },
        summary: {
          ar: "متى تبدأ بمنصات الطلب المباشر ومتى تضيف منصات الاكتشاف وكيف تقرأ الأرقام بدون خداع.",
          en: "Balance intent vs discovery channels and read true attribution safely.",
        },
        outcome: {
          ar: "نموذج توزيع ميزانيات 70/20/10 جاهز للتطبيق.",
          en: "A plug-and-play 70/20/10 channel budget template.",
        },
        chapters: [
          { time: "00:00", label: { ar: "قنوات الطلب مقابل قنوات الاكتشاف", en: "Intent vs discovery channels" } },
          { time: "10:40", label: { ar: "حماية الأرباح باستخدام blended ROAS / MER", en: "Reading blended ROAS & MER" } },
        ],
        setupChecklist: [],
        tools: [],
        prompts: [],
      },
      {
        id: "dm-ep-04",
        slug: "agency-marketing-retainer",
        access: "vip_exclusive",
        durationMinutes: 24,
        episodeLabel: { ar: "ماستر كلاس VIP", en: "VIP Masterclass" },
        title: {
          ar: "إدارة عقود التسويق الشهرية وتقارير الأداء التنفيذية للشركات",
          en: "Managing Monthly Retainers & Executive Growth Reports",
        },
        summary: {
          ar: "هيكل عرض الأسعار، تقرير الأرباح الأسبوعي، وكيفية الاحتفاظ بعملاء مصر والخليج لفترات طويلة.",
          en: "Retainer packaging, weekly reporting cadence, and client retention playbooks.",
        },
        outcome: {
          ar: "قالب تقرير أسبوعي احترافي واتفاقية أهداف جاهزة للتوقيع.",
          en: "An executive growth report template ready for paying clients.",
        },
        chapters: [
          { time: "00:00", label: { ar: "تقديم خطة الـ 90 يوماً للعميل", en: "Pitching a 90-day growth roadmap" } },
        ],
        setupChecklist: [],
        tools: [],
        prompts: [],
      },
    ],
  },
  {
    slug: "meta-ads-mastery",
    categoryId: "marketing-tracking",
    iconSrc: "/brand/hero-icons/media-buying.png",
    relatedServiceSlug: "media-buying",
    relatedServiceLabel: {
      ar: "خدمة الميديا باينج وإعلانات ميتا",
      en: "Media Buying & Meta Ads Service",
    },
    title: {
      ar: "كورس إعلانات ميتا (فيسبوك وإنستغرام) الاحترافي 2026",
      en: "Meta Ads Mastery: Facebook & Instagram Scaling 2026",
    },
    shortTitle: {
      ar: "إعلانات ميتا (FB & IG)",
      en: "Meta Ads Mastery",
    },
    seoTitle: {
      ar: "كورس إعلانات ميتا فيسبوك وإنستغرام الاحترافي 2026 | أحمد الجارحي",
      en: "Meta Ads Mastery Course (Facebook & Instagram 2026) | Ahmed Elgarhy",
    },
    summary: {
      ar: "إتقان مدير إعلانات ميتا، هيكلة حملات CBO وABO وAdvantage+، اختبار الكريتيف، ربط البيكسل وCAPI، ومضاعفة الميزانية بربحية.",
      en: "Master Meta Ads Manager, Advantage+ vs CBO/ABO structures, creative testing, Pixel/CAPI deduplication & profitable scaling.",
    },
    metaDescription: {
      ar: "تعلم احتراف إعلانات ميتا (فيسبوك وإنستغرام وواتساب) في مصر والخليج: هيكلة الحملات الحديثة، اختبار الفيديوهات والتصاميم، تقليل تكلفة الرسالة والمبيعة، ورفع ROAS عبر Pixel وCAPI.",
      en: "Learn profitable Meta Ads (Facebook, Instagram & WhatsApp) for Egypt & GCC: modern campaign structure, creative testing sprints, lower CPA, and Pixel + CAPI tracking.",
    },
    keywords: [
      "كورس اعلانات ميتا 2026",
      "كورس اعلانات فيسبوك وانستغرام",
      "ميديا باينج ميتا مصر والسعودية",
      "شرح Advantage+ و CBO",
      "تحسين تكلفة الرسالة في فيسبوك",
    ],
    level: { ar: "مبتدئ إلى محترف", en: "Beginner to Pro" },
    totalDurationIso: "PT1H30M",
    totalDurationLabel: { ar: "ساعة و30 دقيقة", en: "1h 30m" },
    accessBadge: {
      ar: "الحلقة الأولى مفتوحة · الباقي داخل التطبيق",
      en: "Episode 1 Open · Full Track in App",
    },
    toolsHighlight: ["Meta Ads Manager", "Advantage+", "Pixel & CAPI", "Creative Lab"],
    aeoDirectAnswer: {
      ar: "يقدم كورس إعلانات ميتا (فيسبوك وإنستغرام) من أحمد الجارحي منهجاً تنفيذياً محدثاً لعام 2026 يركز على هيكلة الحملات الحديثة (Advantage+ Shopping & Leads، CBO، ABO)، منهجية اختبار الكريتيف لخفض تكلفة العميل، ربط Pixel مع Conversions API بدقة عالية، وطرق التوسع الآمن بالميزانية (Vertical & Horizontal Scaling) في مصر والخليج.",
      en: "Ahmed Elgarhy's Meta Ads Mastery course provides an updated 2026 execution blueprint covering Advantage+, CBO/ABO architecture, structured creative testing, deduplicated Pixel/CAPI setup, and profitable scaling in Egypt & GCC.",
    },
    geoFacts: [
      {
        label: { ar: "المنصات المشمولة", en: "Platforms" },
        value: { ar: "Facebook · Instagram · WhatsApp · Reels", en: "FB · IG · WhatsApp · Reels" },
      },
      {
        label: { ar: "أنواع الحملات", en: "Objectives" },
        value: { ar: "مبيعات · عملاء محتملين · رسائل", en: "Sales · Leads · Messaging" },
      },
      {
        label: { ar: "الأسواق", en: "Markets" },
        value: { ar: "مصر والخليج (COD & Online)", en: "Egypt & GCC (COD & Online)" },
      },
      {
        label: { ar: "المخرج العملي", en: "Deliverable" },
        value: { ar: "هيكل حملة مربح وخطة Scaling", en: "Profitable structure & scaling SOP" },
      },
    ],
    teaches: [
      {
        ar: "اختيار هدف الحملة الصحيح وتبسيط الهيكلة لمساعدة الخوارزمية",
        en: "Account consolidation & objective selection aligned with Meta AI",
      },
      {
        ar: "تنفيذ سبرينت اختبار الكريتيف (Hook / Hold / CTR / CPA)",
        en: "Creative testing sprints tracking Hook Rate, Hold Rate, CTR & CPA",
      },
      {
        ar: "خفض تكلفة رسائل واتساب وجودة الليدز العقارية والتجارية",
        en: "Filtering low-quality leads and optimizing WhatsApp/form conversions",
      },
      {
        ar: "قواعد الإيقاف والتوسع العمودي والأفقي دون تدمير الـ ROAS",
        en: "Strict kill rules & safe vertical/horizontal scaling playbooks",
      },
    ],
    faqs: [
      {
        question: {
          ar: "هل ما زالت الاستهدافات الدقيقة (Interests) فعالة على ميتا في 2026؟",
          en: "Do detailed interest audiences still matter on Meta in 2026?",
        },
        answer: {
          ar: "في معظم الحسابات الجديدة، يعتمد الأداء الأقوى على الاستهداف المفتوح (Broad) وAdvantage+ مع جعل النص والفيديو الإعلاني هما أداة الفلترة الحقيقية للجمهور، مع استخدام الـ Interests فقط في اختبارات محددة أو ميزانيات صغيرة جداً.",
          en: "In 2026, Broad and Advantage+ paired with razor-sharp creative hooks outperform micro-interest stacking in most accounts.",
        },
      },
      {
        question: {
          ar: "كم أحتاج ميزانية لاختبار منتج جديد على فيسبوك وإنستغرام؟",
          en: "What budget is ideal to test a new product on Meta?",
        },
        answer: {
          ar: "يُفضل تخصيص ميزانية اختبار يومية تكفي لـ 2 إلى 3 أضعاف تكلفة البيعة المستهدفة لمدة 3 إلى 5 أيام مع 3 إلى 5 زوايا إعلانية مختلفة للحكم بموضوعية.",
          en: "Allocate enough daily spend to test 3–5 creative angles over 3–5 days, anchored around 2–3× your target cost per acquisition.",
        },
      },
      {
        question: {
          ar: "لماذا تفشل حملات الرسائل في جلب مبيعات حقيقية؟",
          en: "Why do messaging campaigns sometimes bring low-intent inquiries?",
        },
        answer: {
          ar: "لأن الإعلان قد يفتقر لتحديد السعر أو الفئة المستهدفة بوضوح، أو لأن فريق المبيعات يتأخر في الرد؛ نُعالج الاثنين في الكورس مع أسئلة الفلترة وسرعة الإغلاق.",
          en: "Unqualified copy, missing price anchors, and slow replies inflate junk chats. We solve both via creative framing and qualification prompts.",
        },
      },
      {
        question: {
          ar: "هل يشرح الكورس حماية الحسابات الإعلانية وتفادي التقييد؟",
          en: "Does the course cover ad account safety & policy compliance?",
        },
        answer: {
          ar: "نعم، نغطي أفضل ممارسات إعداد Business Manager وتوزيع الصلاحيات وصياغة نصوص إعلانية متوافقة مع سياسات ميتا.",
          en: "Yes—proper Business Manager setup, verified domains, backup roles, and policy-safe ad copy.",
        },
      },
    ],
    lessons: [
      {
        id: "meta-ep-01",
        slug: "modern-meta-architecture",
        access: "web_free",
        durationMinutes: 20,
        episodeLabel: { ar: "الدرس الافتتاحي", en: "Opening Lesson" },
        title: {
          ar: "هيكلة حملات ميتا الحديثة 2026: Broad وAdvantage+ وCBO",
          en: "Modern 2026 Meta Account Structure: Broad, Advantage+ & CBO",
        },
        summary: {
          ar: "كيف تنظف الحساب الإعلاني من التشتت وتبني هيكلة تساعد خوارزمية ميتا على جلب أعلى مبيعات بأقل تكلفة.",
          en: "Eliminate audience overlap and consolidate budgets so Meta's delivery engine optimizes faster.",
        },
        outcome: {
          ar: "هيكل حملات جاهز للإطلاق الفوري لمبيعات المتاجر أو حملات الليدز.",
          en: "A launch-ready Meta Ads blueprint for e-commerce or lead gen.",
        },
        chapters: [
          { time: "00:00", label: { ar: "الفرق بين الهيكلة القديمة والحديثة", en: "Old vs consolidated account structures" } },
          { time: "08:00", label: { ar: "متى تستخدم ABO للاختبار وCBO للتوسع", en: "ABO testing vs CBO scaling" } },
          { time: "14:20", label: { ar: "إعداد Advantage+ للتجارة الإلكترونية", en: "Advantage+ Shopping best practices" } },
        ],
        setupChecklist: [
          { ar: "توثيق النطاق Domain Verification وتفعيل Conversions API", en: "Verify domain & enable CAPI" },
          { ar: "إنشاء حملة اختبار منفصلة بـ 4 زوايا إعلانية مختلفة", en: "Launch isolated creative testing campaign" },
        ],
        tools: FREE_CORE_TOOLS.filter((t) => ["google-ai-studio", "openrouter"].includes(t.id)),
        prompts: [
          {
            id: "meta-hooks-prompt",
            title: {
              ar: "برومبت كتابة 10 زوايا ونصوص إعلانات ميتا عالية التحويل",
              en: "10 High-Converting Meta Ad Hooks & Primary Text Prompt",
            },
            targetTool: "Google AI Studio / OpenRouter :free",
            usageNote: {
              ar: "مثالي لحملات المتاجر الإلكترونية والخدمات في مصر والخليج.",
              en: "Tailored for Egypt & GCC e-commerce and lead-gen ads.",
            },
            promptText: `أنت كاتب إعلانات أداء (Direct Response Copywriter) متخصص في إعلانات ميتا للسوق العربي.
اكتب لي 5 زوايا إعلانية مختلفة لمنتج/خدمة: [اكتب المنتج أو الخدمة]
الجمهور: [مثال: رجال/نساء في مصر أو السعودية]
لكل زاوية أعطني:
1. Hook (أول 3 ثوانٍ للفيديو أو السطر الأول للصورة).
2. نص إعلاني قصير ومباشر يركز على الفائدة ويزيل الاعتراضات.
3. عنوان واضح (Headline) لا يتجاوز 5 كلمات.
4. زر دعوة لاتخاذ إجراء (CTA) مناسب.`,
          },
        ],
      },
      {
        id: "meta-ep-02",
        slug: "creative-testing-sprints",
        access: "app_free",
        durationMinutes: 24,
        episodeLabel: { ar: "درس عملي", en: "Hands-On Lesson" },
        title: {
          ar: "مختبر الكريتيف: تحليل Hook Rate وHold Rate لاكتشاف الإعلان الرابح",
          en: "Creative Testing Lab: Reading Hook, Hold & CTR Metrics",
        },
        summary: {
          ar: "طريقة قراءة أداء الفيديو ثانية بثانية لمعرفة أين يخرج المشاهد وكيف تطور الإعلان الفائز.",
          en: "Diagnose creative drop-offs accurately and iterate winning ad variations rapidly.",
        },
        outcome: {
          ar: "جدول تشخيص أداء الكريتيف وقرارات التطوير الأسبوعية.",
          en: "A repeatable creative diagnostic scorecard.",
        },
        chapters: [
          { time: "00:00", label: { ar: "معادلة Hook Rate وHold Rate", en: "Calculating Hook & Hold rates" } },
          { time: "12:30", label: { ar: "متى توقف الإعلان ومتى تتركه يجمع بيانات", en: "Stop/scale decision rules" } },
        ],
        setupChecklist: [],
        tools: [],
        prompts: [],
      },
      {
        id: "meta-ep-03",
        slug: "retargeting-and-scaling",
        access: "app_free",
        durationMinutes: 22,
        episodeLabel: { ar: "درس عملي", en: "Hands-On Lesson" },
        title: {
          ar: "إعادة الاستهداف الذكية والتوسع الآمن بالميزانية اليومية",
          en: "Smart Retargeting & Profitable Scaling Playbook",
        },
        summary: {
          ar: "رفع الميزانية تدريجياً دون كسر مرحلة التعلم مع استعادة المترددين وزوار السلة المتروكة.",
          en: "Scale daily budgets safely while capturing warm audiences and abandoned checkouts.",
        },
        outcome: {
          ar: "خطة رفع ميزانية من 20 إلى 500 دولار يومياً بدون تذبذب حاد.",
          en: "A step-by-step budget scaling ladder.",
        },
        chapters: [
          { time: "00:00", label: { ar: "التوسع العمودي مقابل الأفقي", en: "Vertical vs horizontal scaling" } },
        ],
        setupChecklist: [],
        tools: [],
        prompts: [],
      },
      {
        id: "meta-ep-04",
        slug: "meta-capi-audit-vip",
        access: "vip_exclusive",
        durationMinutes: 24,
        episodeLabel: { ar: "ماستر كلاس VIP", en: "VIP Masterclass" },
        title: {
          ar: "رفع جودة تطابق الأحداث (EMQ) وتشخيص الحسابات المتعثرة",
          en: "Boosting EMQ Scores & Auditing Underperforming Ad Accounts",
        },
        summary: {
          ar: "فحص عملي لحساب حقيقي، إصلاح تكرار الأحداث، ورفع جودة البيانات الراجعة لميتا.",
          en: "Deep-dive account audit, deduplication checks, and Event Match Quality uplift.",
        },
        outcome: {
          ar: "قائمة فحص تشخيصية كاملة لحسابات العملاء.",
          en: "An agency-grade Meta Ads audit checklist.",
        },
        chapters: [
          { time: "00:00", label: { ar: "تحسين Match Quality من 4 إلى 8+", en: "Lifting EMQ scores above 8" } },
        ],
        setupChecklist: [],
        tools: [],
        prompts: [],
      },
    ],
  },
  {
    slug: "google-ads-mastery",
    categoryId: "marketing-tracking",
    iconSrc: "/brand/expertise-icons/marketing-mgmt.png",
    relatedServiceSlug: "media-buying",
    relatedServiceLabel: {
      ar: "خدمة الميديا باينج وإعلانات جوجل",
      en: "Media Buying & Google Ads Service",
    },
    title: {
      ar: "كورس إعلانات جوجل ويوتيوب (Search, YouTube & Performance Max)",
      en: "Google & YouTube Ads Mastery: Search, Video & Performance Max",
    },
    shortTitle: {
      ar: "إعلانات جوجل ويوتيوب",
      en: "Google & YouTube Ads",
    },
    seoTitle: {
      ar: "كورس إعلانات جوجل ويوتيوب الاحترافي 2026 (Search & PMax) | أحمد الجارحي",
      en: "Google Ads & YouTube Ads Course (Search & PMax) | Ahmed Elgarhy",
    },
    summary: {
      ar: "اصطياد العملاء الجاهزين للشراء عبر حملات البحث في جوجل، إعلانات يوتيوب للتحويل، Performance Max، والتحويلات المحسّنة.",
      en: "Capture high-intent searchers with Google Search, YouTube conversion ads, Performance Max & Enhanced Conversions.",
    },
    metaDescription: {
      ar: "دورة عملية لإتقان إعلانات جوجل ويوتيوب في مصر والخليج: أبحاث الكلمات المفتاحية، الكلمات السلبية، رفع Quality Score، حملات Performance Max، وتتبع التحويلات عبر Google Tag.",
      en: "Practical Google & YouTube Ads course covering keyword intent, negative keyword protection, Quality Score optimization, PMax asset groups & Enhanced Conversions.",
    },
    keywords: [
      "كورس اعلانات جوجل ادز 2026",
      "شرح حملات البحث جوجل",
      "كورس اعلانات يوتيوب",
      "شرح Performance Max بالعربي",
      "تتبع التحويلات Google Ads",
    ],
    level: { ar: "متوسط إلى متقدم", en: "Intermediate to Advanced" },
    totalDurationIso: "PT1H26M",
    totalDurationLabel: { ar: "ساعة و26 دقيقة", en: "1h 26m" },
    accessBadge: {
      ar: "الحلقة الأولى مفتوحة · الباقي داخل التطبيق",
      en: "Episode 1 Open · Full Track in App",
    },
    toolsHighlight: ["Google Search", "YouTube Ads", "PMax", "Google Tag"],
    aeoDirectAnswer: {
      ar: "يعلمك كورس إعلانات جوجل ويوتيوب من أحمد الجارحي كيف تستحوذ على العملاء الذين يبحثون بالفعل عن خدمتك أو منتجك عبر حملات Google Search المنضبطة بالكلمات السلبية، وتوسّع الوصول عبر إعلانات يوتيوب وحملات Performance Max مع تتبع التحويلات المحسّنة Enhanced Conversions.",
      en: "This course covers high-intent Google Search campaign builds with strict negative keyword hygiene, YouTube video action ads, Performance Max optimization, and Enhanced Conversions tracking.",
    },
    geoFacts: [
      {
        label: { ar: "أنواع الحملات", en: "Campaign Types" },
        value: { ar: "Search · YouTube · PMax · Display", en: "Search · YouTube · PMax" },
      },
      {
        label: { ar: "الهدف الأساسي", en: "Primary Goal" },
        value: { ar: "عملاء جاهزون للشراء والبحث", en: "High-intent commercial demand" },
      },
      {
        label: { ar: "التتبع", en: "Measurement" },
        value: { ar: "Google Tag + Enhanced Conversions", en: "Google Tag + Enhanced Conv" },
      },
      {
        label: { ar: "الأسواق", en: "Markets" },
        value: { ar: "مصر والخليج (عربي وإنجليزي)", en: "Egypt & GCC (AR & EN)" },
      },
    ],
    teaches: [
      {
        ar: "تقسيم الكلمات المفتاحية التجارية وحماية الميزانية بالكلمات السلبية",
        en: "Commercial keyword clustering & aggressive negative keyword lists",
      },
      {
        ar: "كتابة إعلانات بحث متجاوبة ترفع نسبة النقر وجودة الإعلان Quality Score",
        en: "Responsive Search Ads written to lift CTR & Quality Score",
      },
      {
        ar: "بناء حملات إعلانات يوتيوب للتحويل ومجموعات أصول Performance Max",
        en: "YouTube conversion campaigns & clean Performance Max asset groups",
      },
      {
        ar: "ربط Google Ads مع GA4 وتفعيل التحويلات المحسّنة",
        en: "Linking Google Ads to GA4 with Enhanced Conversions",
      },
    ],
    faqs: [
      {
        question: {
          ar: "متى يكون إعلان جوجل أفضل من إعلان فيسبوك وتيك توك؟",
          en: "When does Google Ads beat Meta or TikTok?",
        },
        answer: {
          ar: "عندما يبحث العميل بنفسه عن الحل بشكل عاجل (مثل العقارات، العيادات، شركات البرمجة، الصيانة، أو المنتجات المعروفة). هنا يكون معدل التحويل أعلى لأن نية الشراء جاهزة.",
          en: "Whenever buyers actively search for immediate solutions—real estate, clinics, software agencies, maintenance, or brand-name goods.",
        },
      },
      {
        question: {
          ar: "ما السبب الأول لهدر الميزانية في حملات البحث؟",
          en: "What wastes the most budget in Search campaigns?",
        },
        answer: {
          ar: "استخدام المطابقة الواسعة Broad Match بدون قائمة كلمات سلبية قوية وبدون تتبع تحويلات حقيقي؛ نغطي كيفية تنظيف تقرير عبارات البحث أسبوعياً.",
          en: "Unprotected Broad Match keywords without negative lists or verified conversion tracking.",
        },
      },
      {
        question: {
          ar: "هل أحتاج قناة يوتيوب كبيرة لإطلاق إعلانات يوتيوب؟",
          en: "Do I need a large YouTube channel to run YouTube ads?",
        },
        answer: {
          ar: "لا، يكفي رفع الفيديو الإعلاني غير مدرج (Unlisted) على قناة العلامة التجارية وربطها بحساب Google Ads.",
          en: "No. You can upload an unlisted ad video to your brand channel and link it directly to Google Ads.",
        },
      },
      {
        question: {
          ar: "هل يتطلب الكورس أدوات مدفوعة لأبحاث الكلمات؟",
          en: "Do I need paid keyword research software?",
        },
        answer: {
          ar: "لا، نعتمد على أداة Google Keyword Planner المجانية وإكمال البحث التلقائي في جوجل مع برومبتات تنظيم الكلمات.",
          en: "No—we rely on free Google Keyword Planner plus AI clustering prompts.",
        },
      },
    ],
    lessons: [
      {
        id: "gads-ep-01",
        slug: "google-search-foundation",
        access: "web_free",
        durationMinutes: 20,
        episodeLabel: { ar: "الدرس الافتتاحي", en: "Opening Lesson" },
        title: {
          ar: "بناء حملة بحث جوجل مربحة وحماية الميزانية بالكلمات السلبية",
          en: "High-Intent Google Search Builds & Negative Keyword Defense",
        },
        summary: {
          ar: "اختيار Exact وPhrase Match، هيكلة المجموعات الإعلانية، وكتابة إعلانات بحث عالية النقر.",
          en: "Master match types, tight ad group themes, and high-CTR Responsive Search Ads.",
        },
        outcome: {
          ar: "حملة بحث جوجل مكتملة وجاهزة للتشغيل بأقل هدر ممكن.",
          en: "A leak-free Search campaign ready for high-intent leads.",
        },
        chapters: [
          { time: "00:00", label: { ar: "تصنيف الكلمات حسب نية الشراء", en: "Commercial vs informational intent" } },
          { time: "09:30", label: { ar: "بناء قائمة الكلمات السلبية الأساسية", en: "Master negative keyword list" } },
          { time: "15:10", label: { ar: "صياغة Responsive Search Ads احترافية", en: "Writing winning RSA headlines" } },
        ],
        setupChecklist: [
          { ar: "إضافة 30+ كلمة سلبية قبل إطلاق أي حملة بحث", en: "Load 30+ negative keywords pre-launch" },
          { ar: "ربط إضافات الاتصال والموقع والروابط الإضافية (Sitelinks)", en: "Add call, location & sitelink assets" },
        ],
        tools: FREE_CORE_TOOLS.filter((t) => ["google-ai-studio", "openrouter"].includes(t.id)),
        prompts: [
          {
            id: "gads-keywords-prompt",
            title: {
              ar: "برومبت استخراج الكلمات المفتاحية والكلمات السلبية لحملات جوجل",
              en: "Google Search Keywords & Negative List Generator Prompt",
            },
            targetTool: "Google AI Studio / OpenRouter :free",
            usageNote: {
              ar: "أدخل خدمتك والدولة لتجهيز مجموعات إعلانية نظيفة في دقيقة.",
              en: "Generate tight ad groups & negative shields in seconds.",
            },
            promptText: `أنت خبير Google Ads متخصص في مصر والخليج.
للخدمة/المنتج التالي: [اكتب الخدمة أو المنتج] في [الدولة]
أعدّ لي:
1. 3 مجموعات إعلانية (Ad Groups) منفصلة حسب نية البحث.
2. 10 كلمات مفتاحية بصيغة Phrase وExact لكل مجموعة (عربي وإنجليزي إن لزم).
3. قائمة من 25 كلمة سلبية (Negative Keywords) تمنع النقرات المجانية وغير المهتمة.
4. 6 عناوين Responsive Search Ads قوية (حتى 30 حرفاً) و3 أوصاف إعلانية.`,
          },
        ],
      },
      {
        id: "gads-ep-02",
        slug: "youtube-conversion-ads",
        access: "app_free",
        durationMinutes: 22,
        episodeLabel: { ar: "درس عملي", en: "Hands-On Lesson" },
        title: {
          ar: "إعلانات يوتيوب للتحويل: السكربت والاستهداف والتتبع",
          en: "YouTube Conversion Ads: Script, Targeting & Measurement",
        },
        summary: {
          ar: "كيف تصمم إعلان يوتيوب يوقف التخطي بعد 5 ثوانٍ ويستهدف المشاهدين الباحثين في جوجل.",
          en: "Craft skip-proof 5-second hooks paired with custom search-intent segments.",
        },
        outcome: {
          ar: "هيكل سكربت يوتيوب إعلاني وحملة مخصصة للعملاء الدافئين.",
          en: "A repeatable YouTube ad script & targeting setup.",
        },
        chapters: [
          { time: "00:00", label: { ar: "قاعدة أول 5 ثوانٍ في إعلان يوتيوب", en: "The first 5-second hook rule" } },
        ],
        setupChecklist: [],
        tools: [],
        prompts: [],
      },
      {
        id: "gads-ep-03",
        slug: "pmax-optimization",
        access: "app_free",
        durationMinutes: 22,
        episodeLabel: { ar: "درس عملي", en: "Hands-On Lesson" },
        title: {
          ar: "ضبط حملات Performance Max وحمايتها من النقرات العشوائية",
          en: "Controlling Performance Max & Brand Exclusions",
        },
        summary: {
          ar: "بناء إشارات الجمهور، فصل كلمات البراند، وتحسين مجموعات الأصول لرفع العائد.",
          en: "Feed strong audience signals, exclude brand waste & refine asset groups.",
        },
        outcome: {
          ar: "حملة PMax منضبطة ومربحة للمتاجر والخدمات.",
          en: "A clean, revenue-focused PMax setup.",
        },
        chapters: [
          { time: "00:00", label: { ar: "متى تستخدم PMax ومتى تتجنبها", en: "When PMax shines vs fails" } },
        ],
        setupChecklist: [],
        tools: [],
        prompts: [],
      },
      {
        id: "gads-ep-04",
        slug: "enhanced-conversions-vip",
        access: "vip_exclusive",
        durationMinutes: 22,
        episodeLabel: { ar: "ماستر كلاس VIP", en: "VIP Masterclass" },
        title: {
          ar: "التحويلات المحسّنة (Enhanced Conversions) واستيراد مبيعات CRM",
          en: "Enhanced Conversions & Offline CRM Conversion Imports",
        },
        summary: {
          ar: "تغذية خوارزمية جوجل بالمبيعات الفعلية المغلقة عبر الهاتف وواتساب وليس مجرد النماذج.",
          en: "Train Google bidding on closed-won deals instead of raw form fills.",
        },
        outcome: {
          ar: "تحسين جذري في جودة الليدز وخفض تكلفة البيعة الفعلية.",
          en: "Higher lead quality via offline revenue feedback loops.",
        },
        chapters: [
          { time: "00:00", label: { ar: "تفعيل GCLID وربط مبيعات الواتساب", en: "Passing GCLID into your CRM" } },
        ],
        setupChecklist: [],
        tools: [],
        prompts: [],
      },
    ],
  },
  {
    slug: "tiktok-snapchat-ads",
    categoryId: "marketing-tracking",
    iconSrc: "/brand/hero-icons/media-buying.png",
    relatedServiceSlug: "media-buying",
    relatedServiceLabel: {
      ar: "خدمة إعلانات تيك توك وسناب شات للخليج",
      en: "TikTok & Snapchat Ads Service",
    },
    title: {
      ar: "كورس إعلانات تيك توك وسناب شات للسوق الخليجي والمصري",
      en: "TikTok & Snapchat Ads Mastery for GCC & Egypt",
    },
    shortTitle: {
      ar: "إعلانات تيك توك وسناب شات",
      en: "TikTok & Snapchat Ads",
    },
    seoTitle: {
      ar: "كورس إعلانات تيك توك وسناب شات للسعودية والخليج ومصر | أحمد الجارحي",
      en: "TikTok & Snapchat Ads Course for KSA, GCC & Egypt | Ahmed Elgarhy",
    },
    summary: {
      ar: "أقوى أسرار حملات تيك توك وسناب شات في السعودية والإمارات وقطر والكويت ومصر: إعلانات UGC وSpark Ads وربط Events API والتوسع في COD.",
      en: "Dominate GCC & Egypt short-form ad platforms with TikTok Spark Ads, UGC hooks, Snapchat Story ads & Events API tracking.",
    },
    metaDescription: {
      ar: "تعلم إطلاق وتوسيع حملات إعلانات تيك توك وسناب شات في السعودية والخليج ومصر: صناعة فيديوهات UGC تبيع، Spark Ads، ربط TikTok Pixel وSnap Pixel، وحملات الدفع عند الاستلام.",
      en: "Learn to launch and scale profitable TikTok & Snapchat campaigns in KSA, UAE, Qatar, Kuwait & Egypt with UGC hooks, Spark Ads, and server-side Pixels.",
    },
    keywords: [
      "كورس اعلانات تيك توك 2026",
      "كورس اعلانات سناب شات السعودية",
      "شرح Spark Ads تيك توك",
      "ميديا باينج الخليج",
      "اعلانات الدفع عند الاستلام COD",
    ],
    level: { ar: "مبتدئ إلى متقدم", en: "Beginner to Advanced" },
    totalDurationIso: "PT1H18M",
    totalDurationLabel: { ar: "ساعة و18 دقيقة", en: "1h 18m" },
    accessBadge: {
      ar: "الحلقة الأولى مفتوحة · الباقي داخل التطبيق",
      en: "Episode 1 Open · Full Track in App",
    },
    toolsHighlight: ["TikTok Ads", "Snapchat Ads", "Spark Ads", "Events API"],
    aeoDirectAnswer: {
      ar: "يشرح كورس إعلانات تيك توك وسناب شات من أحمد الجارحي كيفية استهداف المستهلك السعودي والخليجي والمصري بإعلانات عمودية طبيعية (UGC & Spark Ads)، وبناء هيكلة حملات متاجر الدفع عند الاستلام والخدمات، وربط TikTok Pixel/Events API وSnap Pixel لتحقيق مبيعات متصاعدة بأقل تكلفة للطلب.",
      en: "This course breaks down vertical UGC & Spark Ads strategy, Snapchat Story/Spotlights structures, and Pixel/Events API setup to scale COD stores and lead-gen offers across KSA, GCC, and Egypt.",
    },
    geoFacts: [
      {
        label: { ar: "الأكثر قوة في", en: "Peak Markets" },
        value: { ar: "السعودية، الكويت، الإمارات، قطر، مصر", en: "KSA, Kuwait, UAE, Qatar & Egypt" },
      },
      {
        label: { ar: "أسلوب الكريتيف", en: "Creative Format" },
        value: { ar: "UGC عمودي 9:16 + Spark Ads", en: "9:16 UGC & Spark Ads" },
      },
      {
        label: { ar: "التتبع", en: "Tracking" },
        value: { ar: "TikTok Events API + Snap Pixel", en: "TikTok Events API + Snap Pixel" },
      },
      {
        label: { ar: "المخرج العملي", en: "Deliverable" },
        value: { ar: "حملة COD/ليدز وخطة تجديد كريتيف", en: "COD/lead campaign & refresh rhythm" },
      },
    ],
    teaches: [
      {
        ar: "إدارة إعلانات تيك توك (Spark Ads وSmart Performance) بدون حرق ميزانية",
        en: "Launching TikTok Spark Ads & Smart Performance cleanly",
      },
      {
        ar: "إتقان مدير إعلانات سناب شات المناسب جداً للسوق السعودي والخليجي",
        en: "Mastering Snapchat Ads Manager tailored for KSA & Gulf buyers",
      },
      {
        ar: "صياغة سيناريوهات UGC قصيرة توقف التمرير خلال أول ثانيتين",
        en: "Scripting 2-second scroll-stopping vertical UGC videos",
      },
      {
        ar: "التعامل مع إرهاق الكريتيف (Ad Fatigue) بخطة تجديد أسبوعية",
        en: "Beating rapid short-form ad fatigue via weekly creative refreshes",
      },
    ],
    faqs: [
      {
        question: {
          ar: "هل سناب شات لا يزال ضرورياً في التسويق داخل السعودية والخليج؟",
          en: "Is Snapchat Ads still essential for Saudi Arabia & GCC?",
        },
        answer: {
          ar: "بكل تأكيد، يظل سناب شات من أعلى المنصات تأثيراً في السعودية والكويت وقطر والإمارات، خصوصاً لمتاجر الأزياء والعطور والإلكترونيات والعقارات والمطاعم والخدمات.",
          en: "Yes—Snapchat remains one of the highest-converting channels in KSA, Kuwait, Qatar, and UAE across fashion, fragrances, clinics, and real estate.",
        },
      },
      {
        question: {
          ar: "ما هي ميزة Spark Ads على تيك توك مقارنة بالإعلان العادي؟",
          en: "Why do Spark Ads often outperform standard TikTok ads?",
        },
        answer: {
          ar: "تُبنى Spark Ads على منشورات حقيقية داخل حسابك أو حساب صانع محتوى، فتحافظ على الإعجابات والتعليقات وتبدو طبيعية تماماً، مما يرفع الثقة ومعدل التحويل.",
          en: "Spark Ads amplify organic posts while keeping social proof, comments, and native authenticity intact.",
        },
      },
      {
        question: {
          ar: "كيف أتغلب على ارتفاع تكلفة الإعلان السريع في تيك توك؟",
          en: "How do I prevent fast CPA spikes on TikTok?",
        },
        answer: {
          ar: "تيك توك يستهلك الكريتيف بسرعة، لذلك نغيّر أول 3 ثوانٍ (Hooks) أسبوعياً مع الحفاظ على هيكل الحملة واختبار 3 نسخ مختلفة دائماً.",
          en: "Rotate opening 3-second visual hooks weekly while keeping winning campaign structures steady.",
        },
      },
      {
        question: {
          ar: "هل يمكن إنتاج فيديوهات تيك توك وسناب شات بدون ظهور وجهي؟",
          en: "Can I run vertical ads without showing my face?",
        },
        answer: {
          ar: "نعم، نوضح كيف تنتج فيديوهات عرض منتج سريعة مع صوت Google AI Studio وموشن جرافيك عمودي 9:16 عبر Remotion أو DaVinci.",
          en: "Yes—product B-roll combined with crisp Arabic TTS voiceovers and 9:16 kinetic captions converts strongly.",
        },
      },
    ],
    lessons: [
      {
        id: "tt-ep-01",
        slug: "tiktok-spark-and-hooks",
        access: "web_free",
        durationMinutes: 18,
        episodeLabel: { ar: "الدرس الافتتاحي", en: "Opening Lesson" },
        title: {
          ar: "أسرار إعلانات تيك توك وSpark Ads وخطة أول ثانيتين",
          en: "TikTok Ads, Spark Ads & 2-Second Hook Engineering",
        },
        summary: {
          ar: "إعداد مدير إعلانات تيك توك، اختيار العرض الأنسب للمشاهد السريع، وبناء سكربت UGC يبيع من أول مشاهدة.",
          en: "Configure TikTok Ads Manager and engineer fast vertical UGC ads built to convert cold traffic.",
        },
        outcome: {
          ar: "3 سيناريوهات فيديو عمودي 9:16 وهيكل حملة جاهز للإطلاق.",
          en: "Three 9:16 ad scripts plus a launch-ready campaign blueprint.",
        },
        chapters: [
          { time: "00:00", label: { ar: "طبيعة جمهور تيك توك وسناب شات", en: "Short-form GCC & Egypt viewer psychology" } },
          { time: "08:20", label: { ar: "إعداد Spark Ads خطوة بخطوة", en: "Setting up Spark Ads cleanly" } },
          { time: "13:45", label: { ar: "حماية الميزانية بقواعد التوقيت والإيقاف", en: "Dayparting & fast kill rules" } },
        ],
        setupChecklist: [
          { ar: "ربط TikTok Pixel + Events API وتجربة حدث CompletePayment أو SubmitForm", en: "Verify TikTok Pixel & Events API" },
          { ar: "تجهيز 3 Hooks مختلفة لنفس الفيديو الإعلاني", en: "Prepare 3 hook variations per video" },
        ],
        tools: FREE_CORE_TOOLS.filter((t) => ["remotion", "davinci", "google-ai-studio"].includes(t.id)),
        prompts: [
          {
            id: "tt-ugc-prompt",
            title: {
              ar: "برومبت كتابة 5 سكربتات UGC قصيرة لتيك توك وسناب شات",
              en: "5 Short-Form UGC Scripts for TikTok & Snapchat Prompt",
            },
            targetTool: "Google AI Studio / OpenRouter :free",
            usageNote: {
              ar: "مناسب للإعلانات العمودية مدة 15–25 ثانية باللهجة السعودية أو المصرية.",
              en: "Ideal for 15–25s vertical ads in Saudi or Egyptian dialect.",
            },
            promptText: `اكتب لي 3 سكربتات إعلانات فيديو عمودي (9:16) مدة كل فيديو 20 ثانية لإعلانات تيك توك وسناب شات.
المنتج/الخدمة: [اكتب المنتج]
اللهجة: [سعودية بيضاء / مصرية عامية]
التزم بالتقسيم التالي لكل سكربت:
- 0 إلى 3 ثوانٍ (Hook بصري + صوتي يوقف التمرير فوراً)
- 3 إلى 12 ثانية (المشكلة + الحل السريع + عرض الميزة الأقوى)
- 12 إلى 17 ثانية (إثبات اجتماعي أو ضمان)
- 17 إلى 20 ثانية (دعوة واضحة لاتخاذ إجراء CTA: اطلب الآن / راسلنا واتساب).`,
          },
        ],
      },
      {
        id: "tt-ep-02",
        slug: "snapchat-gcc-campaigns",
        access: "app_free",
        durationMinutes: 20,
        episodeLabel: { ar: "درس عملي", en: "Hands-On Lesson" },
        title: {
          ar: "إعلانات سناب شات للسوق السعودي والخليجي: الاستهداف والـ Snap Pixel",
          en: "Snapchat Ads for Saudi Arabia & GCC: Targeting & Pixel",
        },
        summary: {
          ar: "فهم حملات Story Ads وSingle Image/Video وجمع الليدز السريعة لمتاجر وعقارات الخليج.",
          en: "Build high-converting Snapchat Story & Video campaigns for Gulf consumers.",
        },
        outcome: {
          ar: "حملة سناب شات مكتملة ومتوافقة مع سلوك المشتري الخليجي.",
          en: "A Gulf-ready Snapchat Ads structure.",
        },
        chapters: [
          { time: "00:00", label: { ar: "خصائص الإعلان الناجح في سناب شات", en: "Native Snap ad aesthetics" } },
        ],
        setupChecklist: [],
        tools: [],
        prompts: [],
      },
      {
        id: "tt-ep-03",
        slug: "cod-scaling-tiktok-snap",
        access: "app_free",
        durationMinutes: 20,
        episodeLabel: { ar: "درس عملي", en: "Hands-On Lesson" },
        title: {
          ar: "مضاعفة طلبات الدفع عند الاستلام وتقليل نسبة المرتجعات",
          en: "Scaling COD Orders While Cutting Return-to-Origin Rates",
        },
        summary: {
          ar: "كيف تربط جودة الإعلان بتأكيد الطلب السريع لتحقيق صافي ربح حقيقي.",
          en: "Align ad promise with WhatsApp order confirmation to protect net profit.",
        },
        outcome: {
          ar: "نظام فحص ربحية حملات COD بالأرقام الحقيقية.",
          en: "A COD unit-economics calculator framework.",
        },
        chapters: [
          { time: "00:00", label: { ar: "لماذا تخسر بعض الحملات رغم انخفاض تكلفة الطلب", en: "Why low CPA can still lose money" } },
        ],
        setupChecklist: [],
        tools: [],
        prompts: [],
      },
      {
        id: "tt-ep-04",
        slug: "creative-refresh-vip",
        access: "vip_exclusive",
        durationMinutes: 20,
        episodeLabel: { ar: "ماستر كلاس VIP", en: "VIP Masterclass" },
        title: {
          ar: "مصنع تجديد الكريتيف الأسبوعي لوقف Ad Fatigue",
          en: "Weekly Creative Refresh Machine to Defeat Ad Fatigue",
        },
        summary: {
          ar: "إنتاج 12 نسخة إعلانية من تصوير واحد فقط لتقليل تكلفة الإنتاج وتمديد عمر الإعلان.",
          en: "Multiply one shoot into 12 testable vertical variations cleanly.",
        },
        outcome: {
          ar: "جدول إنتاج وتدوير أسبوعي جاهز للفرق والمسوقين.",
          en: "A repeatable creative iteration calendar.",
        },
        chapters: [
          { time: "00:00", label: { ar: "نظام 1 فيديو = 12 إعلاناً قابلاً للاختبار", en: "Modular hook/body/CTA matrix" } },
        ],
        setupChecklist: [],
        tools: [],
        prompts: [],
      },
    ],
  },
  {
    slug: "graphic-ui-ux-design",
    categoryId: "ai-video-motion",
    iconSrc: "/brand/hero-icons/design.png",
    relatedServiceSlug: "web-design",
    relatedServiceLabel: {
      ar: "خدمة تصميم الواجهات والمواقع",
      en: "Web & UI/UX Design Service",
    },
    title: {
      ar: "كورس التصميم الجرافيكي وتصميم واجهات المواقع والتطبيقات (UI/UX & Figma)",
      en: "Graphic Design & UI/UX Product Design Course (Figma)",
    },
    shortTitle: {
      ar: "التصميم الجرافيكي وUI/UX",
      en: "Graphic & UI/UX Design",
    },
    seoTitle: {
      ar: "كورس التصميم الجرافيكي و UI/UX باستخدام Figma مجاناً | أحمد الجارحي",
      en: "Graphic Design & Figma UI/UX Course 2026 | Ahmed Elgarhy",
    },
    summary: {
      ar: "إتقان تصميم الإعلانات التجارية الاحترافية، التسلسل البصري، أنظمة التصميم Design Systems، وتصميم واجهات مواقع وتطبيقات iOS وAndroid داخل Figma المجاني.",
      en: "Master commercial ad graphics, visual hierarchy, design systems & responsive web/mobile UI/UX prototypes using free Figma.",
    },
    metaDescription: {
      ar: "تعلم التصميم الجرافيكي التجاري وتصميم واجهات المواقع والتطبيقات UI/UX عبر Figma المجاني: الخطوط العربية الاحترافية، توازن الألوان، Auto Layout، وتصميم ملفات تسليم جاهزة للمبرمجين.",
      en: "Learn commercial graphic design and UI/UX in free Figma: Arabic typography pairing, color balance, Auto Layout, design systems & developer-ready handoffs.",
    },
    keywords: [
      "كورس تصميم جرافيك تجاري",
      "كورس UI UX بالعربي",
      "تعلم Figma مجانا",
      "تصميم واجهات تطبيقات ومواقع",
      "الخطوط العربية في التصميم",
    ],
    level: { ar: "مبتدئ إلى متقدم", en: "Beginner to Advanced" },
    totalDurationIso: "PT1H20M",
    totalDurationLabel: { ar: "ساعة و20 دقيقة", en: "1h 20m" },
    accessBadge: {
      ar: "الحلقة الأولى مفتوحة · الباقي داخل التطبيق",
      en: "Episode 1 Open · Full Track in App",
    },
    toolsHighlight: ["Figma Free", "Design Systems", "RTL Typography", "ImageFX"],
    aeoDirectAnswer: {
      ar: "يدمج كورس التصميم الجرافيكي وUI/UX من أحمد الجارحي بين مهارات تصميم الإعلانات التجارية عالية النقر، وأسس تصميم واجهات المواقع والتطبيقات داخل أداة Figma المجانية مع تركيز خاص على الخطوط العربية المتزنة، اتجاه RTL، وأنظمة التصميم القابلة للتنفيذ البرمجي مباشرة.",
      en: "This course combines commercial ad creative design with web and mobile UI/UX product design in free Figma—emphasizing refined Arabic RTL typography, balanced contrast, Auto Layout, and dev-ready systems.",
    },
    geoFacts: [
      {
        label: { ar: "الأداة الأساسية", en: "Core Tool" },
        value: { ar: "Figma المجاني + ImageFX", en: "Free Figma + ImageFX" },
      },
      {
        label: { ar: "التركيز البصري", en: "Focus" },
        value: { ar: "إعلانات تجارية + مواقع + تطبيقات", en: "Ad Creatives + Web + Mobile UI" },
      },
      {
        label: { ar: "المخرج العملي", en: "Deliverable" },
        value: { ar: "حزمة سوشيال + واجهة تطبيق تفاعلية", en: "Ad kit + interactive app UI" },
      },
      {
        label: { ar: "اللغة والاتجاه", en: "Typography" },
        value: { ar: "عربي RTL وإنجليزي LTR متقن", en: "Balanced Arabic RTL & EN LTR" },
      },
    ],
    teaches: [
      {
        ar: "قواعد التسلسل البصري وتباين الألوان واختيار الخطوط العربية الراقية",
        en: "Visual hierarchy, contrast ratios & refined Arabic font pairing",
      },
      {
        ar: "تصميم بوستات وإعلانات سوشيال ميديا تجارية ترفع معدل النقر CTR",
        en: "Commercial social & paid ad creatives built for high CTR",
      },
      {
        ar: "بناء واجهات مواقع وتطبيقات موبايل متجاوبة عبر Auto Layout في Figma",
        en: "Responsive web & mobile UI using Figma Auto Layout & Components",
      },
      {
        ar: "توليد أصول بصرية استوديو بالذكاء الاصطناعي ودمجها بنظافة مع الهوية",
        en: "Generating clean AI studio imagery and integrating brand systems",
      },
    ],
    faqs: [
      {
        question: {
          ar: "هل أحتاج فوتوشوب أو إليستريتور لمتابعة هذا الكورس؟",
          en: "Do I need Photoshop or Illustrator?",
        },
        answer: {
          ar: "لا، نعتمد بالكامل على Figma المجاني الذي يعمل على المتصفح وأنظمة ويندوز وماك، بجانب أدوات توليد الصور المجانية مثل ImageFX.",
          en: "No. Everything runs smoothly in free Figma on any browser, Windows, or Mac machine paired with free AI image generators.",
        },
      },
      {
        question: {
          ar: "ما الفرق بين تصميم الجرافيك وتصميم UI/UX؟",
          en: "What is the difference between graphic design and UI/UX?",
        },
        answer: {
          ar: "الجرافيك يركّز على الرسالة البصرية الثابتة مثل الإعلانات والشعارات والبوستات، بينما UI/UX يركّز على رحلة المستخدم وتصميم شاشات المواقع والتطبيقات التفاعلية سهلة الاستخدام.",
          en: "Graphic design crafts visual marketing assets, while UI/UX structures interactive user flows and usable interfaces for apps and websites.",
        },
      },
      {
        question: {
          ar: "هل يصلح الكورس لمن يريد العمل كمصمم مستقل؟",
          en: "Can this help me start freelancing?",
        },
        answer: {
          ar: "نعم، لأنك ستنهي الكورس بحزمة أعمال فعلية تضم تصاميم إعلانية، واجهة صفحة هبوط، ونموذج تطبيق موبايل تفاعلي.",
          en: "Yes—you graduate with portfolio-ready ad kits, a landing page design, and an interactive mobile prototype.",
        },
      },
      {
        question: {
          ar: "هل يتطرق الكورس لأخطاء الخطوط العربية الشائعة؟",
          en: "Do you cover Arabic typography mistakes?",
        },
        answer: {
          ar: "نعم، خصصنا درساً كاملاً لاختيار بدائل راقية للخطوط المستهلكة وضبط المسافات والاتجاه RTL بوضوح.",
          en: "Yes—we show clean modern Arabic pairings, optical spacing, and crisp RTL alignment.",
        },
      },
    ],
    lessons: [
      {
        id: "ui-ep-01",
        slug: "visual-hierarchy-and-figma",
        access: "web_free",
        durationMinutes: 19,
        episodeLabel: { ar: "الدرس الافتتاحي", en: "Opening Lesson" },
        title: {
          ar: "أسرار التصميم التجاري الفاخر وضبط Figma المجاني والخطوط العربية",
          en: "Luxury Commercial Design Rules, Free Figma Setup & Arabic Type",
        },
        summary: {
          ar: "كيف تجعل تصميمك يبدو راقياً وموثوقاً في ثوانٍ عبر قواعد المساحة البيضاء، الألوان، والتسلسل البصري.",
          en: "Use whitespace, restrained palettes & sharp RTL hierarchy to make designs look executive instantly.",
        },
        outcome: {
          ar: "نظام ألوان وخطوط أساسي (Starter Design System) داخل Figma.",
          en: "A reusable starter design system ready in Figma.",
        },
        chapters: [
          { time: "00:00", label: { ar: "لماذا تبدو بعض التصاميم رخيصة رغم تعقيدها", en: "Why cluttered visuals hurt trust" } },
          { time: "07:15", label: { ar: "قاعدة 60-30-10 للألوان المؤسسية", en: "The 60-30-10 palette discipline" } },
          { time: "13:30", label: { ar: "ضبط Auto Layout والخطوط العربية الحديثة", en: "Figma Auto Layout & modern Arabic fonts" } },
        ],
        setupChecklist: [
          { ar: "إنشاء حساب Figma مجاني وتثبيت خطوط Readex Pro وIBM Plex Sans Arabic", en: "Create free Figma & pair modern Arabic fonts" },
          { ar: "تجهيز شبكة قياس 8px للتناسق الدقيق", en: "Configure an 8px spacing grid" },
        ],
        tools: FREE_CORE_TOOLS.filter((t) => ["google-ai-studio", "openrouter"].includes(t.id)),
        prompts: [
          {
            id: "ui-palette-prompt",
            title: {
              ar: "برومبت بناء نظام تصميم وهوية بصرية لموقع أو تطبيق",
              en: "Complete UI/UX Design System & Palette Prompt",
            },
            targetTool: "Google AI Studio / OpenRouter :free",
            usageNote: {
              ar: "ينشئ لك الألوان والخطوط والأحجام جاهزة للتطبيق فوراً في Figma.",
              en: "Produces structured design tokens ready for Figma.",
            },
            promptText: `أنت مدير إبداعي ومصمم UI/UX محترف.
اقترح نظام تصميم متكامل (Design System) لمشروع: [اكتب نوع المشروع أو المتجر]
الجمهور: [مصر / الخليج]
الطابع المطلوب: [فاخر / تقني / عصري هادئ]
أعطني:
1. لوحة ألوان منضبطة (خلفية أساسية، سطح ثانوي، لون رئيسي، لون نصوص، لون إبراز واحد).
2. ثنائي خطوط عربية + إنجليزية احترافية (مع تجنب الخطوط المستهلكة).
3. مقياس أحجام الخطوط (H1, H2, H3, Body, Caption).
4. أسلوب الأزرار والبطاقات والظلال بما يحافظ على البساطة والوضوح.`,
          },
        ],
      },
      {
        id: "ui-ep-02",
        slug: "ad-creatives-pack",
        access: "app_free",
        durationMinutes: 20,
        episodeLabel: { ar: "درس عملي", en: "Hands-On Lesson" },
        title: {
          ar: "تصميم حزمة إعلانات سوشيال ميديا تجارية عالية النقر (1:1 & 9:16)",
          en: "Designing High-CTR Commercial Ad Packs (1:1 & 9:16)",
        },
        summary: {
          ar: "بناء قوالب إعلانات احترافية للمتاجر والعقارات والخدمات تركز على قراءة الفكرة في ثانيتين.",
          en: "Build clean, thumb-stopping paid social layouts readable in 2 seconds.",
        },
        outcome: {
          ar: "5 قوالب إعلانات قابلة للتعديل السريع لأي حملة.",
          en: "Five reusable ad templates for client campaigns.",
        },
        chapters: [
          { time: "00:00", label: { ar: "ترتيب العنصر الرئيسي والعنوان وزر الدعوة", en: "Focal point, headline & CTA order" } },
        ],
        setupChecklist: [],
        tools: [],
        prompts: [],
      },
      {
        id: "ui-ep-03",
        slug: "mobile-ui-ux-prototype",
        access: "app_free",
        durationMinutes: 22,
        episodeLabel: { ar: "درس عملي", en: "Hands-On Lesson" },
        title: {
          ar: "تصميم واجهات تطبيق موبايل iOS وAndroid تفاعلية داخل Figma",
          en: "Designing Interactive iOS & Android App UI in Figma",
        },
        summary: {
          ar: "تصميم الرئيسية، شاشات التفاصيل، والتنقل السفلي المريح مع تجربة النقر الحية Prototype.",
          en: "Craft home dashboards, detail sheets, bottom nav pills & clickable prototypes.",
        },
        outcome: {
          ar: "نموذج تطبيق كامل جاهز للعرض على العملاء أو التسليم للمبرمجين.",
          en: "A clickable mobile app prototype ready for engineering.",
        },
        chapters: [
          { time: "00:00", label: { ar: "معايير مساحات الأمان في iPhone", en: "iOS safe-area & thumb-zone guidelines" } },
        ],
        setupChecklist: [],
        tools: [],
        prompts: [],
      },
      {
        id: "ui-ep-04",
        slug: "dev-handoff-vip",
        access: "vip_exclusive",
        durationMinutes: 19,
        episodeLabel: { ar: "ماستر كلاس VIP", en: "VIP Masterclass" },
        title: {
          ar: "تحويل تصاميم Figma إلى كود نظيف وتسليم مشاريع UI/UX باحترافية",
          en: "Figma-to-Code Handoff & Agency Design QA",
        },
        summary: {
          ar: "تجهيز المكونات والمتغيرات والأصول ليقوم المبرمج أو الذكاء الاصطناعي ببنائها بدقة 100%.",
          en: "Structure variables, components & exports for pixel-accurate builds.",
        },
        outcome: {
          ar: "ملف Figma منظم بمعايير فرق المنتج العالمية.",
          en: "Production-grade developer handoff files.",
        },
        chapters: [
          { time: "00:00", label: { ar: "تسمية الـ Tokens وتنظيم الصفحات", en: "Naming tokens & handoff docs" } },
        ],
        setupChecklist: [],
        tools: [],
        prompts: [],
      },
    ],
  },
  {
    slug: "pro-motion-graphics-ads",
    categoryId: "ai-video-motion",
    iconSrc: "/brand/expertise-icons/video-production.png",
    relatedServiceSlug: "motion-graphics",
    relatedServiceLabel: {
      ar: "خدمة الموشن جرافيك الاحترافي للشركات",
      en: "Commercial Motion Graphics Service",
    },
    title: {
      ar: "كورس الموشن جرافيك الاحترافي وصناعة الإعلانات المتحركة للشركات",
      en: "Pro Motion Graphics & Commercial Animated Ads Course",
    },
    shortTitle: {
      ar: "الموشن جرافيك الاحترافي",
      en: "Pro Motion Graphics Ads",
    },
    seoTitle: {
      ar: "كورس الموشن جرافيك الاحترافي وصناعة الإعلانات المتحركة 2026 | أحمد الجارحي",
      en: "Pro Motion Graphics & Commercial Ads Course 2026 | Ahmed Elgarhy",
    },
    summary: {
      ar: "إخراج إعلانات موشن جرافيك وفيديوهات Explainer تجارية بمستوى الشركات: كتابة السكربت، الستوري بورد، التحريك الإيقاعي، الصوتيات، وتصدير حزم 16:9 و9:16.",
      en: "Direct agency-grade motion graphics and explainer commercials: scripting, storyboards, kinetic Arabic type, SFX mixing & multi-ratio exports.",
    },
    metaDescription: {
      ar: "تعلم صناعة إعلانات الموشن جرافيك الاحترافية للشركات والمنتجات الرقمية: السكربت الإعلاني، الستوري بورد، قواعد التحريك السلس، النصوص الحركية العربية RTL، ودمج Sound Design عبر Remotion وDaVinci Resolve.",
      en: "Learn commercial motion graphics end-to-end: ad scripting, storyboards, smooth easing principles, Arabic RTL kinetic typography & sound design with Remotion & DaVinci Resolve.",
    },
    keywords: [
      "كورس موشن جرافيك احترافي",
      "صناعة اعلانات موشن جرافيك للشركات",
      "تحريك النصوص العربية RTL",
      "هندسة الصوت للموشن جرافيك",
      "تعلم الموشن جرافيك مجانا",
    ],
    level: { ar: "متوسط إلى محترف", en: "Intermediate to Pro" },
    totalDurationIso: "PT1H25M",
    totalDurationLabel: { ar: "ساعة و25 دقيقة", en: "1h 25m" },
    accessBadge: {
      ar: "الحلقة الأولى مفتوحة · الباقي داخل التطبيق",
      en: "Episode 1 Open · Full Track in App",
    },
    toolsHighlight: ["Remotion", "DaVinci Resolve", "Kinetic Type", "Sound Design"],
    aeoDirectAnswer: {
      ar: "يركز كورس الموشن جرافيك الاحترافي من أحمد الجارحي على بناء إعلانات متحركة تجارية عالية القيمة للشركات والتطبيقات والمتاجر، بدءاً من كتابة السكربت القصير والستوري بورد، ومبادئ التحريك السلس والإيقاع البصري، وحتى هندسة الصوت وتصدير الفيديو بجميع المقاسات (16:9 و9:16 و1:1) بدون علامة مائية.",
      en: "This course teaches commercial motion graphics from scripting and storyboarding through smooth easing, Arabic kinetic typography, sound design, and multi-format 16:9/9:16/1:1 delivery.",
    },
    geoFacts: [
      {
        label: { ar: "أنواع الفيديوهات", en: "Formats" },
        value: { ar: "إعلان شركة · Explainer · Reels", en: "Brand Ads · Explainers · Reels" },
      },
      {
        label: { ar: "الأدوات", en: "Workflow" },
        value: { ar: "Remotion + DaVinci + AI Voice", en: "Remotion + DaVinci + AI TTS" },
      },
      {
        label: { ar: "المقاسات", en: "Ratios" },
        value: { ar: "16:9 · 9:16 · 1:1 بدقة 4K", en: "16:9 · 9:16 · 1:1 up to 4K" },
      },
      {
        label: { ar: "المخرج العملي", en: "Deliverable" },
        value: { ar: "فيديو إعلاني تجاري كامل 45 ثانية", en: "Full 45s commercial explainer" },
      },
    ],
    teaches: [
      {
        ar: "تحويل فكرة العميل إلى سكربت إعلاني مركز وستوري بورد واضح",
        en: "Translating client briefs into sharp scripts & frame-by-frame storyboards",
      },
      {
        ar: "ضبط سرعة التحريك ومنحنيات الـ Easing والـ Spring لإحساس فاخر",
        en: "Mastering spring damping, easing curves & visual pacing rhythm",
      },
      {
        ar: "تصميم النصوص الحركية العربية RTL دون أخطاء تقطيع أو تداخل",
        en: "Crisp Arabic RTL kinetic typography with zero clipping or crowding",
      },
      {
        ar: "إضافة المؤثرات الصوتية الخفيفة ومزج الصوت مع الإيقاع البصري",
        en: "Clean SFX layering (whooshes, clicks, hits) synced to motion beats",
      },
    ],
    faqs: [
      {
        question: {
          ar: "هل يختلف هذا الكورس عن كورس صناعة الفيديو بالذكاء الاصطناعي المجاني؟",
          en: "How is this different from the Free AI Video & Motion course?",
        },
        answer: {
          ar: "الكورس الأول يركز على تجهيز بيئة العمل المجانية وتوليد الفيديوهات بسرعة. أما هذا الكورس فيتعمق في الإخراج التجاري للشركات: بناء السكربت والستوري بورد والإيقاع والـ Sound Design وتسليم إعلان متكامل يُباع بسعر أعلى.",
          en: "The starter course sets up your $0 AI toolchain. This track dives deep into commercial art direction, storyboarding, pacing, sound design, and high-ticket agency delivery.",
        },
      },
      {
        question: {
          ar: "هل يمكن تصدير الفيديو بدون علامة مائية وبأكثر من مقاس؟",
          en: "Can I export watermark-free videos in multiple aspect ratios?",
        },
        answer: {
          ar: "نعم، عبر Remotion وDaVinci Resolve Free تصدر نسخ YouTube (16:9) وReels/TikTok (9:16) وInstagram (1:1) بدقة تصل إلى 4K وبلا أي علامة مائية.",
          en: "Yes—render crisp 16:9, 9:16, and 1:1 masters up to 4K with zero watermarks.",
        },
      },
      {
        question: {
          ar: "كم مدة فيديو الموشن الإعلاني المثالية للشركات؟",
          en: "What is the ideal duration for a commercial motion ad?",
        },
        answer: {
          ar: "لإعلانات السوشيال ميديا يُفضل 15 إلى 35 ثانية، بينما فيديوهات الشرح التعريفية (Explainers) لمواقع الشركات تحقق أفضل نتيجة بين 45 و75 ثانية.",
          en: "15–35 seconds performs best for paid social ads; 45–75 seconds works best for homepage explainers.",
        },
      },
      {
        question: {
          ar: "هل يتضمن الكورس خطة لتسعير فيديوهات الموشن للعملاء؟",
          en: "Does it cover pricing commercial motion graphics?",
        },
        answer: {
          ar: "نعم، الحلقة الأخيرة تشرح باقات التسعير للسوق المصري والخليجي وتسليم التعديلات باحترافية.",
          en: "Yes—the VIP lesson outlines tier pricing and revision rules for Egypt & GCC clients.",
        },
      },
    ],
    lessons: [
      {
        id: "pmg-ep-01",
        slug: "commercial-motion-storyboard",
        access: "web_free",
        durationMinutes: 19,
        episodeLabel: { ar: "الدرس الافتتاحي", en: "Opening Lesson" },
        title: {
          ar: "من فكرة العميل إلى سكربت وستوري بورد موشن جرافيك فاخر",
          en: "From Client Brief to Commercial Motion Script & Storyboard",
        },
        summary: {
          ar: "كيف تكتب إعلان موشن يبيع قبل أن تفتح برنامج التحريك وتبني توزيع مشاهد متناغماً.",
          en: "Write persuasive ad scripts and plan tight scene transitions before touching animation keyframes.",
        },
        outcome: {
          ar: "جدول ستوري بورد من 6 مشاهد متكاملة جاهز للتحريك الفوري.",
          en: "A 6-scene commercial storyboard ready for production.",
        },
        chapters: [
          { time: "00:00", label: { ar: "هيكل الإعلان المتحرك في 45 ثانية", en: "The 45-second explainer arc" } },
          { time: "08:00", label: { ar: "تحويل الكلام إلى استعارات بصرية بسيطة", en: "Translating copy into clean visual metaphors" } },
          { time: "13:50", label: { ar: "توقيت كل مشهد لخدمة الإيقاع", en: "Scene pacing & breathing room" } },
        ],
        setupChecklist: [
          { ar: "تقسيم السكربت إلى 6 جمل قصيرة (6–8 كلمات لكل مشهد)", en: "Split script into 6 concise beats" },
          { ar: "تحديد 3 انتقالات بصرية موحدة لكامل الفيديو", en: "Lock 3 consistent transition styles" },
        ],
        tools: FREE_CORE_TOOLS.filter((t) => ["remotion", "davinci", "google-ai-studio"].includes(t.id)),
        prompts: [
          {
            id: "pmg-storyboard-prompt",
            title: {
              ar: "برومبت تحويل فكرة شركة إلى ستوري بورد موشن جرافيك ثانية بثانية",
              en: "Second-by-Second Commercial Motion Storyboard Prompt",
            },
            targetTool: "Google AI Studio / Remotion",
            usageNote: {
              ar: "يجهز لك جدول المشاهد + النص الصوتي + الحركة المطلوبة جاهز للتنفيذ.",
              en: "Outputs synced voiceover, visuals & easing notes per scene.",
            },
            promptText: `أنت مخرج موشن جرافيك تجاري محترف.
حوّل الخدمة/الشركة التالية إلى ستوري بورد فيديو إعلاني موشن جرافيك مدته 40 ثانية:
- الشركة/المنتج: [اكتب التفاصيل]
- الجمهور: [مصر / الخليج]
- الطابع البصري: أنيق ونظيف ومقنع بدون ازدحام.
قدّم النتيجة في جدول يحتوي على:
1. التوقيت (من – إلى).
2. نص التعليق الصوتي بالعامية أو الفصحى البسيطة.
3. ما يظهر على الشاشة (عناصر، نصوص مختصرة، أيقونات).
4. نوع الحركة (Scale / Wipe / Slide / Spring) + المؤثر الصوتي المقترح.`,
          },
        ],
      },
      {
        id: "pmg-ep-02",
        slug: "kinetic-arabic-motion",
        access: "app_free",
        durationMinutes: 23,
        episodeLabel: { ar: "درس عملي", en: "Hands-On Lesson" },
        title: {
          ar: "إتقان النصوص الحركية العربية RTL ومبادئ الـ Spring والـ Easing",
          en: "Mastering Arabic Kinetic Type, Springs & Smooth Easing",
        },
        summary: {
          ar: "ضبط دخول وخروج العناصر بسرعة مريحة للعين ومنحنيات حركة تضاهي الاستوديوهات العالمية.",
          en: "Dial in damping, overshoot, and mask wipes for studio-grade motion smoothness.",
        },
        outcome: {
          ar: "مشهد تحريك نصوص عربي جاهز للاستخدام داخل إعلاناتك.",
          en: "A reusable kinetic Arabic title sequence.",
        },
        chapters: [
          { time: "00:00", label: { ar: "الفرق بين الحركة الخطية والطبيعية", en: "Linear vs organic easing curves" } },
        ],
        setupChecklist: [],
        tools: [],
        prompts: [],
      },
      {
        id: "pmg-ep-03",
        slug: "sound-design-and-mixing",
        access: "app_free",
        durationMinutes: 21,
        episodeLabel: { ar: "درس عملي", en: "Hands-On Lesson" },
        title: {
          ar: "هندسة الصوت (Sound Design) ودمج التعليق والمؤثرات في DaVinci",
          en: "Sound Design, Voice Clarity & Final Mix in DaVinci Resolve",
        },
        summary: {
          ar: "كيف يضاعف الصوت النظيف إحساس الفخامة في الفيديو مع ضبط مستويات dB الصحيحة.",
          en: "Balance dialogue, ambient beds & subtle UI SFX for broadcast clarity.",
        },
        outcome: {
          ar: "إعلان موشن مكتمل الصوت وجاهز للنشر على كل المنصات.",
          en: "Broadcast-balanced final audio master.",
        },
        chapters: [
          { time: "00:00", label: { ar: "قواعد مستويات الصوت للويب والموبايل", en: "Loudness targets for Reels & YouTube" } },
        ],
        setupChecklist: [],
        tools: [],
        prompts: [],
      },
      {
        id: "pmg-ep-04",
        slug: "pricing-motion-packages-vip",
        access: "vip_exclusive",
        durationMinutes: 22,
        episodeLabel: { ar: "ماستر كلاس VIP", en: "VIP Masterclass" },
        title: {
          ar: "تسعير باقات الموشن جرافيك للشركات وتسليم المقاسات المتعددة",
          en: "Pricing Corporate Motion Packages & Multi-Ratio Delivery",
        },
        summary: {
          ar: "كيف ترفع قيمة عقد الموشن جرافيك عبر تسليم باقة إعلان شاملة (16:9 + 9:16 + Cutdowns).",
          en: "Boost project value by packaging hero ads with vertical & short social cutdowns.",
        },
        outcome: {
          ar: "جدول باقات أسعار احترافي ونموذج موافقة العميل قبل التحريك.",
          en: "A high-margin commercial motion pricing sheet.",
        },
        chapters: [
          { time: "00:00", label: { ar: "تجنب التعديلات اللانهائية بنقطة اعتماد الستوري بورد", en: "Storyboard sign-off rules" } },
        ],
        setupChecklist: [],
        tools: [],
        prompts: [],
      },
    ],
  },
];
