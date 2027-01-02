import {
  FREE_CORE_TOOLS,
  type AcademyWidgetCard,
  type BilingualText,
  type CourseAccessTier,
  type CourseCategory,
  type CourseCategoryId,
  type CourseDetail,
  type CourseFaqItem,
  type CourseLesson,
  type CourseLessonChapter,
  type CoursePromptItem,
  type CourseSubscriptionPlan,
  type CourseToolLink,
} from "./courses-types";
import { EXTENDED_COURSES } from "./courses-extended";
import { MARKETING_DESIGN_COURSES } from "./courses-marketing-design";

export {
  FREE_CORE_TOOLS,
  type AcademyWidgetCard,
  type BilingualText,
  type CourseAccessTier,
  type CourseCategory,
  type CourseCategoryId,
  type CourseDetail,
  type CourseFaqItem,
  type CourseLesson,
  type CourseLessonChapter,
  type CoursePromptItem,
  type CourseSubscriptionPlan,
  type CourseToolLink,
};

export const COURSE_CATEGORIES: CourseCategory[] = [
  {
    id: "ai-video-motion",
    title: {
      ar: "الذكاء الاصطناعي والفيديو والتصميم",
      en: "AI Video, Motion & Design",
    },
    subtitle: {
      ar: "صناعة الفيديوهات، يوتيوب بدون وجه، الـ Reels، الموشن جرافيك والتصاميم التجارية بأدوات مجانية.",
      en: "Faceless YouTube, viral Reels, motion graphics & AI visual design using free tools.",
    },
    iconSrc: "/brand/expertise-icons/video-production.png",
  },
  {
    id: "web-ecommerce",
    title: {
      ar: "البرمجة، المتاجر، التطبيقات وSaaS",
      en: "Web, Stores, Apps & SaaS",
    },
    subtitle: {
      ar: "من صفحات الهبوط والمتاجر الجاهزة إلى الألعاب وتطبيقات الموبايل وأدوات Micro-SaaS.",
      en: "Landing pages, turnkey stores, games, mobile apps & SEO-driven Micro-SaaS tools.",
    },
    iconSrc: "/brand/hero-icons/software.png",
  },
  {
    id: "marketing-tracking",
    title: {
      ar: "الميديا باينج، العقارات، SEO والتتبع",
      en: "Media Buying, Real Estate, SEO & Tracking",
    },
    subtitle: {
      ar: "إدارة الإعلانات الممولة في مصر والخليج، التسويق العقاري، تصدر جوجل وChatGPT، وتتبع التحويلات.",
      en: "Paid acquisition for Egypt & GCC, real estate funnels, SEO/GEO/AEO & CAPI tracking.",
    },
    iconSrc: "/brand/hero-icons/media-buying.png",
  },
  {
    id: "career-leadership",
    title: {
      ar: "الأتمتة، الكارير، المبيعات والإنتاجية",
      en: "Automation, Career, Sales & Productivity",
    },
    subtitle: {
      ar: "الأتمتة والدخل أونلاين، السيرة الذاتية، الإنتاجية وإدارة الوقت، وإغلاق الصفقات عبر واتساب.",
      en: "AI automation, ATS CVs, executive productivity & WhatsApp/phone closing.",
    },
    iconSrc: "/brand/hero-icons/coaching.png",
  },
];

// Shared FREE_CORE_TOOLS imported from ./courses-types

const HYBRID_CODING_PROMPT: CoursePromptItem = {
  id: "hybrid-system-prompt",
  title: {
    ar: "برومبت النظام الهجين لـ Kilo Code و Cline",
    en: "Hybrid Quota Coding System Prompt",
  },
  targetTool: "Kilo Code / Cline + OpenRouter :free",
  usageNote: {
    ar: "ضعه في خانة Custom Instructions لتقليل استهلاك الكوتة ومضاعفة جودة الكود.",
    en: "Paste into Custom Instructions to cut token waste and raise code quality.",
  },
  promptText: `أنت مهندس برمجيات ومخرج واجهات عملي.
1. نفّذ التعديلات بخطوات صغيرة ومحددة ولا تعد كتابة الملف بالكامل إلا عند الضرورة.
2. قبل تعديل أي ملف، اذكر في سطر واحد ما ستغيّره ولماذا.
3. التزم بهيكلة نظيفة قابلة للصيانة بدون مكتبات مدفوعة أو مفاتيح سرية داخل الكود.
4. عند الانتهاء من كل مهمة، أعطني أمر الفحص المباشر للتأكد من عمل المشروع بلا أخطاء.
5. حافظ على اللغة العربية المتقنة واتجاه RTL إذا كانت الواجهة عربية.`,
};

const CORE_COURSES: CourseDetail[] = [
  {
    slug: "free-ai-video-motion",
    categoryId: "ai-video-motion",
    iconSrc: "/brand/expertise-icons/video-production.png",
    relatedServiceSlug: "motion-graphics",
    relatedServiceLabel: {
      ar: "خدمة الموشن جرافيك للشركات",
      en: "Motion Graphics Service",
    },
    title: {
      ar: "كورس صناعة الفيديوهات والموشن جرافيك بالذكاء الاصطناعي المجاني",
      en: "Free AI Video Production & Unlimited Motion Graphics Course",
    },
    shortTitle: {
      ar: "فيديو موشن جرافيك مجاني",
      en: "Free AI Video & Motion",
    },
    seoTitle: {
      ar: "كورس صناعة الفيديو والموشن جرافيك بالذكاء الاصطناعي المجاني 2026 | أحمد الجارحي",
      en: "Free AI Video & Remotion Motion Graphics Course 2026 | Ahmed Elgarhy",
    },
    summary: {
      ar: "إعداد بيئة عمل مجانية 100% لإنتاج فيديوهات وموشن جرافيك 1080p/4K بلا علامة مائية عبر Remotion وGoogle AI Studio وDaVinci Resolve.",
      en: "Build a zero-dollar AI production studio to render watermark-free 1080p/4K videos and motion graphics with Remotion, Google AI Studio & DaVinci.",
    },
    metaDescription: {
      ar: "تعلم صناعة الفيديوهات والموشن جرافيك 4K بالذكاء الاصطناعي مجاناً وبدون فيزا أو علامة مائية باستخدام Remotion وVS Code وOpenRouter وGoogle AI Studio TTS وDaVinci Resolve مع برومبتات جاهزة للنسخ.",
      en: "Learn to create watermark-free 4K AI videos and motion graphics for $0 using Remotion, VS Code, OpenRouter :free, Google AI Studio TTS, and DaVinci Resolve with ready-to-copy prompts.",
    },
    keywords: [
      "كورس موشن جرافيك بالذكاء الاصطناعي مجانا",
      "صناعة فيديو بالذكاء الاصطناعي بدون علامة مائية",
      "شرح Remotion بالعربي",
      "Google AI Studio TTS مصري",
      "كورس ذكاء اصطناعي 2026",
    ],
    level: { ar: "مبتدئ إلى متقدم", en: "Beginner to Pro" },
    totalDurationIso: "PT23M",
    totalDurationLabel: { ar: "23 دقيقة · 5 حلقات", en: "23m · 5 Episodes" },
    accessBadge: {
      ar: "الكورس مكتمل بالكامل · 5 حلقات مجانية 100%",
      en: "Complete Course · All 5 Episodes Free",
    },
    toolsHighlight: ["Remotion", "Google AI Studio", "ImageFX", "DaVinci Resolve"],
    aeoDirectAnswer: {
      ar: "كورس صناعة الفيديوهات والموشن جرافيك بالذكاء الاصطناعي المجاني من أحمد الجارحي هو برنامج عملي مدته ساعة و11 دقيقة يشرح كيفية بناء خط إنتاج كامل بتكلفة صفر دولار بدون فيزا أو علامة مائية، عبر دمج محرر VS Code وRemotion للموشن جرافيك بدقة 4K مع Google AI Studio للتعليق الصوتي المصري وDaVinci Resolve للمونتاج.",
      en: "Ahmed Elgarhy's Free AI Video & Motion Graphics course is a 1h 11m hands-on curriculum showing how to run a $0 watermark-free video studio by pairing VS Code and Remotion (unlimited 4K motion graphics) with Google AI Studio TTS voiceovers and DaVinci Resolve editing.",
    },
    geoFacts: [
      {
        label: { ar: "الفئة المستهدفة", en: "Audience" },
        value: {
          ar: "صنّاع المحتوى والمبتدئين والمسوقين",
          en: "Creators, beginners & marketers",
        },
      },
      {
        label: { ar: "تكلفة الأدوات", en: "Tools Cost" },
        value: { ar: "$0 بدون فيزا أو علامة مائية", en: "$0 · No card · No watermark" },
      },
      {
        label: { ar: "المخرج العملي", en: "Deliverable" },
        value: {
          ar: "مقدمات موشن 4K وإعلان تجاري جاهز",
          en: "4K motion intros & 30s AI commercial",
        },
      },
      {
        label: { ar: "طريقة الوصول", en: "Access" },
        value: {
          ar: "الحلقة الأولى بالويب · الكورس الكامل بالتطبيق",
          en: "Ep 1 on Web · Full course in App",
        },
      },
    ],
    teaches: [
      {
        ar: "إعداد بيئة عمل AI مجانية عبر VS Code وKilo Code وOpenRouter (:free)",
        en: "Setting up a $0 AI studio with VS Code, Kilo Code & OpenRouter :free",
      },
      {
        ar: "إنتاج موشن جرافيك عربي RTL بدقة 1080p/4K عبر Remotion بلا حدود يومية",
        en: "Rendering unlimited Arabic RTL 1080p/4K motion graphics with Remotion",
      },
      {
        ar: "توليد تعليق صوتي مصري احترافي عبر Google AI Studio وتنقيته مجاناً",
        en: "Generating natural Egyptian Arabic voiceovers with Google AI Studio TTS",
      },
      {
        ar: "تدوير الباقات المجانية بين ImageFX وKling وHailuo لصناعة إعلانات تجارية",
        en: "Rotating ImageFX, Kling & Hailuo free tiers for commercial video ads",
      },
    ],
    faqs: [
      {
        question: {
          ar: "هل أحتاج بطاقة بنكية أو اشتراكاً مدفوعاً لبدء هذا الكورس؟",
          en: "Do I need a credit card or paid subscription to start?",
        },
        answer: {
          ar: "لا، جميع الأدوات الأساسية في الحلقة الأولى مجانية بالكامل ولا تتطلب بطاقة بنكية: VS Code، إضافة Kilo Code/Cline، موديلات OpenRouter المجانية (:free)، Google AI Studio، محرك Remotion للأفراد، OBS Studio، وDaVinci Resolve Free.",
          en: "No. Every starter tool covered in Episode 1 is free without a credit card, including VS Code, Kilo Code/Cline, OpenRouter :free models, Google AI Studio, Remotion for individuals, OBS Studio, and DaVinci Resolve Free.",
        },
      },
      {
        question: {
          ar: "لماذا يُعد Remotion أفضل من مواقع فيديو الذكاء الاصطناعي المجانية للموشن جرافيك؟",
          en: "Why is Remotion stronger than free AI video websites for motion graphics?",
        },
        answer: {
          ar: "معظم مواقع توليد الفيديو تقيدك بثوانٍ قليلة وحد يومي وعلامة مائية. أما Remotion فيحوّل كود React الذي يكتبه لك الذكاء الاصطناعي إلى فيديو MP4 حقيقي بدقة 1080p أو 4K محلياً على جهازك بلا حد يومي وبلا علامة مائية مع إمكانية تعديل النصوص والألوان في ثوانٍ.",
          en: "Most AI video platforms cap daily seconds and add watermarks. Remotion renders AI-generated React compositions directly to 1080p/4K MP4 files on your machine with zero watermark and zero daily limit.",
        },
      },
      {
        question: {
          ar: "هل يعمل هذا المنهج على أجهزة الكمبيوتر المتوسطة؟",
          en: "Does this workflow run on mid-range laptops?",
        },
        answer: {
          ar: "نعم، لأن نماذج الذكاء الاصطناعي تعمل سحابياً عبر OpenRouter وGoogle AI Studio، ولا يحتاج جهازك سوى لتشغيل VS Code وRemotion ومونتاج خفيف في DaVinci Resolve.",
          en: "Yes. AI inference runs in the cloud via OpenRouter and Google AI Studio, so your machine only handles lightweight code editing and local MP4 rendering.",
        },
      },
      {
        question: {
          ar: "كيف أشاهد باقي حلقات الكورس بعد الحلقة الأولى؟",
          en: "How do I unlock the rest of the episodes after Episode 1?",
        },
        answer: {
          ar: "الحلقة الأولى وقائمة الأدوات وبرومبتاتها مفتوحة مباشرة على الويب. الحلقات التالية متاحة مجاناً داخل تطبيق أحمد الجارحي (Android و iOS)، بينما الماستر كلاس المتقدم وإزالة الإعلانات تتوفر باشتراك VIP اختياري قيمته $0.99 شهرياً.",
          en: "Episode 1 and its prompt vault are open on the web. Subsequent core lessons unlock free inside the Ahmed Elgarhy iOS & Android app, with an optional $0.99/mo ad-free VIP pass for advanced masterclasses.",
        },
      },
    ],
    lessons: [
      {
        id: "vm-ep-01",
        slug: "free-ai-stack",
        access: "web_free",
        durationMinutes: 7,
        videoUrl: "https://media.ahmedelgarhy.com/courses/free-ai-video-motion/ep1.mp4",
        episodeLabel: { ar: "الحلقة الأولى (7:21)", en: "Episode 1 (7:21)" },
        title: {
          ar: "تجهيز أقوى بيئة ذكاء اصطناعي مجانية لصناعة الفيديو والموشن جرافيك",
          en: "Build a $0 AI Studio for Video & Motion Graphics",
        },
        summary: {
          ar: "إعداد كامل خطوة بخطوة لبيئة عمل مجانية 100% بدون فيزا: VS Code وKilo Code/Cline وOpenRouter (:free) وGoogle AI Studio وTRAE IDE وRemotion لموشن جرافيك 4K بلا علامة مائية، مع أدوات الصوت والصور والفيديو والمونتاج.",
          en: "Step-by-step setup of a zero-card $0 AI studio combining VS Code, Kilo Code/Cline, OpenRouter :free, Google AI Studio, TRAE IDE, Remotion 4K motion graphics, voice, visuals & DaVinci Resolve.",
        },
        outcome: {
          ar: "استوديو AI مجاني مفعّل بالكامل وجاهز لإنتاج أول فيديو موشن جرافيك 1080p/4K وأول موقع أو لعبة فوراً.",
          en: "A verified zero-cost AI workstation ready to ship your first 1080p/4K motion video, website, or game.",
        },
        chapters: [
          {
            time: "00:00",
            label: {
              ar: "المقدمة: ليه أغلب الناس بتقف عند أول اشتراك $20 شهرياً؟",
              en: "Intro: Why beginners stall at the first $20/mo paywall",
            },
          },
          {
            time: "01:12",
            label: {
              ar: "تثبيت الاستوديو المجاني VS Code + إضافة Kilo Code أو Cline",
              en: "Installing free VS Code + Kilo Code or Cline extension",
            },
          },
          {
            time: "02:00",
            label: {
              ar: "استخراج مفتاح OpenRouter المجاني لأكثر من 25 موديل (:free)",
              en: "Getting a free OpenRouter key for 25+ :free models",
            },
          },
          {
            time: "02:50",
            label: {
              ar: "مصدر جوجل المجاني Google AI Studio وبدائل فورية (TRAE / Copilot / Gemini CLI)",
              en: "Google AI Studio key + ready alternatives (TRAE, Copilot Free, Gemini CLI)",
            },
          },
          {
            time: "03:35",
            label: {
              ar: "القاعدة الذهبية: الوضع الهجين لتوفير 80% من الاستهلاك",
              en: "Golden Rule: Hybrid Quota Strategy to save 80% usage",
            },
          },
          {
            time: "04:01",
            label: {
              ar: "سر Remotion: تحويل الكود لفيديو موشن جرافيك 1080p/4K بلا علامة مائية",
              en: "Remotion breakthrough: Code-to-4K motion with zero watermark",
            },
          },
          {
            time: "05:08",
            label: {
              ar: "الأربع أدوات المكملة: الصوت والصور وتحريك الفيديو والمونتاج (OBS & DaVinci)",
              en: "4 finishing free tools: Voice, Images, Video & Editing",
            },
          },
          {
            time: "06:24",
            label: {
              ar: "تحدي الحلقة العملي: خطوتان للتنفيذ الفوري",
              en: "Episode 1 2-Step Action Challenge",
            },
          },
        ],
        setupChecklist: [
          {
            ar: "الخطوة 1 (تحدي الحلقة): تحميل VS Code وإضافة Kilo Code أو Cline وربط مفتاح OpenRouter المجاني (:free)",
            en: "Challenge Step 1: Install VS Code + Kilo Code/Cline and connect OpenRouter :free key",
          },
          {
            ar: "إضافة مفتاح Google AI Studio المجاني كخط احتياطي لموديلات Gemini Flash السريعة والصوت المصري TTS",
            en: "Add free Google AI Studio key for Gemini Flash & Egyptian Arabic TTS",
          },
          {
            ar: "تثبيت OBS Studio وDaVinci Resolve Free وتجربة Adobe Podcast Enhance للصوت النظيف",
            en: "Install OBS Studio & DaVinci Resolve Free + bookmark Adobe Podcast Enhance",
          },
          {
            ar: "الخطوة 2 (تحدي الحلقة): نسخ برومبت مقدمة Remotion (كحلي ملكي وفضي) وتجربة تصدير أول فيديو MP4",
            en: "Challenge Step 2: Copy the 6s Remotion Royal Navy & Silver prompt and export your first MP4",
          },
          {
            ar: "تنظيم روابط ImageFX وWhisk وLeonardo وKling وHailuo وPixVerse وCanva Free لتدوير الرصيد اليومي",
            en: "Bookmark ImageFX, Whisk, Leonardo, Kling, Hailuo, PixVerse & Canva Free for daily quota rotation",
          },
        ],
        tools: FREE_CORE_TOOLS,
        prompts: [
          {
            id: "ep1-remotion-prompt",
            title: {
              ar: "برومبت مقدمة موشن جرافيك 6 ثوانٍ عبر Remotion (المذكور بالحلقة)",
              en: "6-Second Royal Navy & Silver Remotion Intro Prompt",
            },
            targetTool: "Remotion + VS Code + Kilo Code",
            usageNote: {
              ar: "هذا هو البرومبت الذي وعدنا به في الدقيقة 04:30 و06:40 — ينتج مقدمة 1080p بسرعة 60fps بهوية كحلي ملكي وفضي ونص عربي ناعم بدون علامة مائية.",
              en: "Exact intro prompt referenced at 04:30 & 06:40 — renders a crisp 1080p 60fps Royal Navy & Platinum RTL intro with zero watermark.",
            },
            promptText: `Build a 6-second 1920x1080 60fps Remotion composition named "AcademyIntro" with RTL Arabic support using Readex Pro / Alexandria Google Font.
Palette strictly: Royal Navy #071F49 background, brushed platinum #C8D4E6 hairline accents, crisp white #FFFFFF typography. No gold or yellow.
Animation timeline:
- Frames 0-45: Smooth geometric line drawing radiating outward from center with spring damping.
- Frames 30-110: Reveal main title "اصنع مستقبلك بالذكاء الاصطناعي المجاني" with subtle vertical mask wipe and crisp easing.
- Frames 95-210: Reveal 4 crisp horizontal tags sliding softly: "فيديو موشن • مواقع • متاجر • تطبيقات".
- Frames 270-360: Subtle clean scale-down fade out ready for voice-over transition.
Export exact Remotion Root registration and the render CLI command to produce out/intro.mp4.`,
          },
          HYBRID_CODING_PROMPT,
          {
            id: "ep1-ad-scene-prompt",
            title: {
              ar: "برومبت مشهد إعلان منتج احترافي (ImageFX / Whisk + Kling / Hailuo)",
              en: "Zero-Dollar Commercial Product Shot Prompt",
            },
            targetTool: "Google ImageFX / Whisk + Kling / Hailuo",
            usageNote: {
              ar: "ولّد الصورة الثابتة في ImageFX أو Whisk أولاً ثم حركها لمدة 5 ثوانٍ في Kling أو Hailuo أو PixVerse.",
              en: "Generate still in ImageFX/Whisk first, then animate 5s in Kling, Hailuo, or PixVerse.",
            },
            promptText: `Ultra-sharp commercial studio product photography of a minimalist dark glass desk featuring a sleek floating holographic code editor screen and a clean smartphone displaying a modern mobile app interface, deep royal navy (#071F49) atmospheric backdrop, cool brushed platinum and pure white studio rim lighting, subtle reflection on dark stone surface, cinematic shallow depth of field, 16:9 widescreen, zero gold, zero yellow, zero cluttered text.`,
          },
          {
            id: "ep1-remotion-bootstrap-prompt",
            title: {
              ar: "برومبت تجهيز مشروع Remotion من الصفر وتصدير أول ملف MP4",
              en: "Remotion Zero-to-MP4 Bootstrap Prompt",
            },
            targetTool: "Kilo Code / Cline / Gemini CLI",
            usageNote: {
              ar: "الصقه للوكيل البرمجي داخل VS Code لينشئ لك مشروع Remotion جاهز ويعطيك أمر التصيير الفوري.",
              en: "Paste into your VS Code AI agent to scaffold Remotion and output your first MP4 command.",
            },
            promptText: `جهّز لي مشروع Remotion كامل من الصفر في مجلد جديد لإنتاج فيديوهات موشن جرافيك عربية RTL بدقة 1920x1080 بسرعة 30fps.
1. أعطني أمر إنشاء المشروع وتثبيت الحزم المطلوبة فقط بدون اشتراكات مدفوعة.
2. أنشئ مكون React واحد نظيف يدعم الخط العربي (Readex Pro أو Cairo) واتجاه dir="rtl".
3. أضف خلفية كحلي ملكي #071F49 ونصوص بيضاء مع إطارات بلاتينية #C8D4E6 (بدون أي لون ذهبي أو أصفر).
4. سجّل الـ Composition في Root.tsx وأعطني أمر npx remotion render لإخراج ملف MP4 نهائي جاهز بدون علامة مائية.`,
          },
        ],
      },
      {
        id: "vm-ep-02",
        slug: "remotion-motion-graphics",
        access: "web_free",
        durationMinutes: 7,
        videoUrl: "https://media.ahmedelgarhy.com/courses/free-ai-video-motion/ep2.mp4",
        episodeLabel: { ar: "الحلقة الثانية (6:49)", en: "Episode 2 (6:49)" },
        title: {
          ar: "بناء قوالب موشن جرافيك عربية احترافية بالكود عبر Remotion مجاناً",
          en: "Build Pro Arabic Motion Graphics Templates with Remotion for $0",
        },
        summary: {
          ar: "من تثبيت Node.js وإنشاء أول مشروع Remotion حتى بناء 3 قوالب موشن جرافيك عربية RTL (مقدمة، كارت برومبت، مقارنة وأرقام) وتصديرها بصيغة MP4 بدون علامة مائية، بمساعدة وكيل ذكاء اصطناعي داخل VS Code.",
          en: "From installing Node.js and scaffolding your first Remotion project to building three Arabic RTL motion templates (intro, prompt card, comparison counters) and exporting watermark-free MP4s with an AI agent inside VS Code.",
        },
        outcome: {
          ar: "ثلاثة قوالب موشن جرافيك قابلة لإعادة الاستخدام في كل حلقاتك وإعلانات عملائك، وملف MP4 حقيقي مُصدَّر بأمر واحد.",
          en: "Three reusable motion templates for your episodes and client ads, plus a real MP4 exported with a single command.",
        },
        chapters: [
          { time: "00:00", label: { ar: "مقدمة الحلقة الثانية", en: "Episode 2 intro" } },
          { time: "00:20", label: { ar: "مراجعة الحلقة الأولى وما سنبنيه اليوم", en: "Recap and what we build today" } },
          { time: "00:51", label: { ar: "السر: Remotion — فيديو بالكود", en: "The secret: Remotion — video as code" } },
          { time: "00:54", label: { ar: "مش مبرمج؟ الـ AI Agent هو اللي يكتب الكود", en: "Not a coder? The AI agent writes the code" } },
          { time: "01:18", label: { ar: "الخطوة 1: تثبيت Node.js من nodejs.org", en: "Step 1: Install Node.js from nodejs.org" } },
          { time: "01:46", label: { ar: "الخطوة 2: إنشاء أول مشروع Remotion بأمر واحد", en: "Step 2: Scaffold your first Remotion project" } },
          { time: "02:11", label: { ar: "واجهة Remotion Studio: Timeline ومعاينة فورية", en: "Remotion Studio: timeline & instant preview" } },
          { time: "02:22", label: { ar: "إزاي نخلي الـ AI يبني قوالب عربية بمستوى عالمي", en: "Getting the AI to build world-class Arabic templates" } },
          { time: "02:53", label: { ar: "القاعدة 1: الخطوط العربية الاحترافية وRTL", en: "Rule 1: Pro Arabic fonts & RTL" } },
          { time: "03:12", label: { ar: "القاعدة 2: فيزياء الحركة الطبيعية بدالة spring", en: "Rule 2: Natural motion with spring()" } },
          { time: "03:33", label: { ar: "القاعدة 3: الهوية البصرية الموحدة", en: "Rule 3: One consistent brand palette" } },
          { time: "04:05", label: { ar: "القالب الأول: مقدمة الفيديو (6 ثواني)", en: "Template 1: Video intro (6s)" } },
          { time: "04:23", label: { ar: "القالب الثاني: كارت الـ Prompt والخطوات", en: "Template 2: Prompt & step card" } },
          { time: "04:46", label: { ar: "القالب الثالث: المقارنة والأرقام المتحركة", en: "Template 3: Comparison & animated counters" } },
          { time: "05:13", label: { ar: "تصدير MP4 بأمر npx remotion render", en: "Export MP4 with npx remotion render" } },
          { time: "05:42", label: { ar: "المونتاج في DaVinci Resolve المجاني", en: "Editing in free DaVinci Resolve" } },
          { time: "06:00", label: { ar: "تحدي الحلقة الثانية العملي", en: "Episode 2 action challenge" } },
        ],
        setupChecklist: [
          { ar: "ثبّت Node.js (نسخة LTS) من nodejs.org", en: "Install Node.js (LTS) from nodejs.org" },
          { ar: "أنشئ مشروعاً جديداً: npx create-video@latest --yes --blank my-video", en: "Scaffold a project: npx create-video@latest --yes --blank my-video" },
          { ar: "شغّل المعاينة: npm run dev ثم افتح Remotion Studio في المتصفح", en: "Run npm run dev and open Remotion Studio in your browser" },
          { ar: "انسخ برومبت القالب الأول والصقه للـ AI Agent في VS Code", en: "Paste the Template 1 prompt into your AI agent inside VS Code" },
          { ar: "صدّر أول كارت: npx remotion render", en: "Export your first card with npx remotion render" },
        ],
        tools: FREE_CORE_TOOLS.filter((t) => ["vscode", "remotion", "davinci"].includes(t.id)),
        prompts: [
          {
            id: "ep2-golden-rules-prompt",
            title: {
              ar: "البرومبت الأساسي: القواعد الذهبية الثلاث لقوالب Remotion العربية",
              en: "Base Prompt: The 3 Golden Rules for Arabic Remotion Templates",
            },
            targetTool: "Kilo Code / Cline + VS Code",
            usageNote: {
              ar: "ضعه في بداية أي طلب قالب جديد ليلتزم الوكيل بالخطوط والحركة والألوان.",
              en: "Prepend this to every template request so the agent keeps fonts, motion and palette consistent.",
            },
            promptText: `You are building Remotion compositions (1920x1080, 30fps) with Arabic RTL support.
Rule 1 — Fonts: load Readex Pro, Alexandria or Cairo from Google Fonts, set direction: "rtl" for all Arabic text, and never use default system fonts.
Rule 2 — Motion: never fade text in and out mechanically. Use spring() from remotion with natural damping for every element, plus soft opacity ramps and a subtle camera drift.
Rule 3 — Palette: use only Royal Navy #071F49 backgrounds, brushed platinum #C8D4E6 accents and pure white #FFFFFF text. No gold, no yellow, no bright gradients.
Always register each composition in Root.tsx and give me the exact npx remotion render command.`,
          },
          {
            id: "ep2-template-intro-prompt",
            title: {
              ar: "القالب 1: مقدمة الفيديو الاحترافية (6 ثواني)",
              en: "Template 1: Professional 6-Second Video Intro",
            },
            targetTool: "Remotion + VS Code + Kilo Code",
            usageNote: {
              ar: "ينتج مقدمة 6 ثواني: خطوط هندسية، عنوان بمسح رأسي، شريط محاور، ثم اختفاء ناعم.",
              en: "Renders a 6s intro: geometric line draw, title wipe, tag strip, smooth fade-out.",
            },
            promptText: `Create a Remotion composition "AcademyIntro", 1920x1080, 30fps, 180 frames, following the three golden rules above.
Timeline:
- Frames 0-45: 8 thin platinum lines radiate from the center and a thin ice-blue circle grows around a centered logo.
- Frames 30-80: the Arabic title "اصنع مستقبلك بالذكاء الاصطناعي المجاني" is revealed with a clean right-to-left mask wipe, white Readex Pro bold 84px.
- Frames 95-150: four rounded tags ("فيديو موشن", "مواقع", "متاجر", "تطبيقات") slide in one by one with spring().
- Frames 150-180: everything fades out smoothly.
Background: Royal Navy radial gradient with a faint 72px architectural grid.`,
          },
          {
            id: "ep2-template-prompt-card-prompt",
            title: {
              ar: "القالب 2: كارت الـ Prompt والخطوات المتحرك",
              en: "Template 2: Animated Prompt & Step Card",
            },
            targetTool: "Remotion + VS Code + Kilo Code",
            usageNote: {
              ar: "بطاقة زجاجية بتأثير كتابة حيّ وزر نسخ — ترفع زمن مشاهدة الحلقة.",
              en: "A glass card with live typing and a copy button — boosts viewer retention.",
            },
            promptText: `Create a Remotion composition "PromptCard", 1920x1080, 30fps, 150 frames, following the three golden rules above.
A 1320px-wide glass card (navy gradient, 1px platinum border, large soft shadow) springs up from below at frame 6.
Inside: an Arabic RTL title on the right, a monospace "STEP 1 · REMOTION" label on the left, and a dark code box that types the prompt text character by character between frames 30 and 120 with a blinking ice-blue caret.
At frame 124 a button at the bottom switches from "نسخ البرومبت" to a white "تم النسخ ✓" state.
Accept the step title and prompt text as props so I can reuse the card in every episode.`,
          },
          {
            id: "ep2-template-compare-prompt",
            title: {
              ar: "القالب 3: شاشة المقارنة والأرقام المتحركة",
              en: "Template 3: Split Comparison with Animated Counters",
            },
            targetTool: "Remotion + VS Code + Kilo Code",
            usageNote: {
              ar: "غيّر سطرين نص فقط (العناوين والأرقام) لتصنع فيديو مقارنة جديداً في ثواني.",
              en: "Change two lines of text (titles and numbers) to produce a new comparison video in seconds.",
            },
            promptText: `Create a Remotion composition "CompareCounter", 1920x1080, 30fps, 180 frames, following the three golden rules above.
Two glass cards open side by side from the center with spring(): the left card is the paid option (dimmed), the right card is the free option (highlighted with an ice-blue border).
Each card shows an Arabic RTL title, a huge Space Grotesk number that counts up from 0 to its final value between frames 20 and 90, a one-line description, and a progress bar that fills.
Take { leftTitle, leftValue, leftNote, rightTitle, rightValue, rightNote } as props so only two lines change per episode.`,
          },
          {
            id: "ep2-render-commands",
            title: {
              ar: "أوامر Terminal الجاهزة للنسخ: إنشاء المشروع ثم التصدير",
              en: "Copy-Ready Terminal Commands: Scaffold & Render",
            },
            targetTool: "Terminal (VS Code)",
            usageNote: {
              ar: "نفّذ الأوامر بالترتيب داخل مجلد فاضي. التصدير يحفظ ملف MP4 داخل مجلد out.",
              en: "Run in order inside an empty folder. The render saves an MP4 into the out folder.",
            },
            promptText: `npx create-video@latest --yes --blank my-video
cd my-video
npm run dev
npx remotion render src/index.ts AcademyIntro out/intro.mp4`,
          },
        ],
      },
      {
        id: "vm-ep-03",
        slug: "cinematic-ai-ads",
        access: "web_free",
        durationMinutes: 4,
        videoUrl: "https://media.ahmedelgarhy.com/courses/free-ai-video-motion/ep3.mp4",
        episodeLabel: { ar: "الحلقة الثالثة (3:24)", en: "Episode 3 (3:24)" },
        title: {
          ar: "صناعة إعلان فيديو تجاري كامل بالذكاء الاصطناعي المجاني والصوت الواقعي",
          en: "Produce a Full Commercial AI Video Ad for $0",
        },
        summary: {
          ar: "من ستوري بورد 4 مشاهد إلى إعلان تجاري 30 ثانية بتثبيت الهوية البصرية عبر ImageFX/Whisk، وتدوير الباقات المجانية (Kling وHailuo وPixVerse)، وتعليق صوتي مصري احترافي عبر Google AI Studio ومونتاج DaVinci Resolve.",
          en: "From a 4-scene storyboard to a 30s commercial using ImageFX/Whisk visual consistency, Kling/Hailuo/PixVerse free tier rotation, Google AI Studio TTS, and DaVinci Resolve.",
        },
        outcome: {
          ar: "إعلان فيديو تجاري مدته 30 ثانية جاهز للنشر على Reels وShorts وملف أعمالك بتكلفة $0.",
          en: "A polished 30-second commercial ready for Reels, Shorts & client pitches at $0 cost.",
        },
        chapters: [
          { time: "00:00", label: { ar: "مقدمة الحلقة الثالثة: إعلان تجاري كامل بـ $0", en: "Episode 3 intro: Full $0 commercial" } },
          { time: "00:26", label: { ar: "قاعدة الستوري بورد: 4 مشاهد ثابتة", en: "4-scene commercial storyboard" } },
          { time: "01:02", label: { ar: "تثبيت الهوية البصرية عبر ImageFX و Whisk", en: "Visual consistency with ImageFX & Whisk" } },
          { time: "01:30", label: { ar: "تدوير الباقات المجانية (Kling / Hailuo / PixVerse)", en: "Rotating free video tiers daily" } },
          { time: "01:58", label: { ar: "التعليق الصوتي المصري وتنقيته مجاناً", en: "Egyptian Arabic TTS & studio enhance" } },
          { time: "02:28", label: { ar: "الدمج النهائي في DaVinci Resolve + Remotion", en: "Final assembly in DaVinci Resolve" } },
          { time: "03:00", label: { ar: "تحدي الحلقة الثالثة العملي", en: "Episode 3 action challenge" } },
        ],
        setupChecklist: [
          { ar: "تقسيم إعلان الـ 30 ثانية إلى 4 مشاهد واضحة (Hook، المنتج، الميزة، CTA)", en: "Split the 30s ad into 4 clear scenes" },
          { ar: "توليد 4 صور متسقة الإضاءة والخلفية عبر Google ImageFX أو Whisk", en: "Generate 4 consistent studio stills in ImageFX/Whisk" },
          { ar: "تحريك المشاهد بتدوير Kling / Hailuo / PixVerse + تسجيل الصوت في Google AI Studio", en: "Animate via free tier rotation + render TTS voiceover" },
        ],
        tools: FREE_CORE_TOOLS.filter((t) => ["google-ai-studio", "davinci", "obs"].includes(t.id)),
        prompts: [
          {
            id: "ep3-storyboard-prompt",
            title: {
              ar: "برومبت كتابة ستوري بورد إعلان 30 ثانية (4 مشاهد)",
              en: "30-Second 4-Scene Commercial Storyboard Prompt",
            },
            targetTool: "Google AI Studio / OpenRouter :free",
            usageNote: {
              ar: "استبدل [اسم المنتج] بمنتجك أو خدمتك ليخرج لك ستوري بورد كامل جاهز للتنفيذ.",
              en: "Replace [PRODUCT] with your product or service for a production-ready 4-scene ad script.",
            },
            promptText: `اكتب لي ستوري بورد إعلان فيديو تجاري مدته 30 ثانية باللهجة المصرية لـ [اسم المنتج/الخدمة] مقسّم إلى 4 مشاهد بالضبط:
1. المشهد 1 (0-5 ثوانٍ): Hook بصري ونصي يوقف السكرول فوراً.
2. المشهد 2 (5-14 ثانية): إبراز المنتج والحل بإضاءة استوديو فخمة.
3. المشهد 3 (14-24 ثانية): الميزة التنافسية والنتيجة الرقمية لكارت موشن Remotion.
4. المشهد 4 (24-30 ثانية): دعوة واضحة لاتخاذ إجراء CTA.
اكتب مع كل مشهد: (النص الصوتي) + (وصف برومبت الصورة بالإنجليزية لـ ImageFX) + (حركة الكاميرا لـ Kling/Hailuo).`,
          },
        ],
      },
      {
        id: "vm-ep-04",
        slug: "client-motion-kit-vip",
        access: "web_free",
        durationMinutes: 3,
        videoUrl: "https://media.ahmedelgarhy.com/courses/free-ai-video-motion/ep4.mp4",
        episodeLabel: { ar: "الحلقة الرابعة (2:50)", en: "Episode 4 (2:50)" },
        title: {
          ar: "بناء نظام موشن جرافيك تجاري للشركات وأتمتة الفيديوهات (JSON + 16:9 & 9:16)",
          en: "Reusable Client Motion Kits & Automated Dual-Format Rendering",
        },
        summary: {
          ar: "فصل التصميم عن البيانات عبر ملف client-data.json داخل Remotion، والتصدير المزدوج لمقاس يوتيوب 16:9 ومقاس ريلز وتيك توك 9:16 بأمر واحد لتسليم فيديوهات الشركات في نفس اليوم.",
          en: "Separate design from data using client-data.json in Remotion and batch-render both 16:9 YouTube and 9:16 Reels/TikTok formats with one command.",
        },
        outcome: {
          ar: "نظام إنتاج موشن جرافيك تجاري قابل لإعادة البيع والتسليم في أقل من 24 ساعة لكل عميل.",
          en: "A repeatable 24-hour commercial motion delivery system.",
        },
        chapters: [
          { time: "00:00", label: { ar: "مقدمة: مصنع الموشن جرافيك الذكي بملف JSON", en: "Intro: Data-driven motion factory" } },
          { time: "00:24", label: { ar: "فصل التصميم عن البيانات (client-data.json)", en: "Parameterizing colors & copy via JSON" } },
          { time: "00:54", label: { ar: "ربط القوالب بـ defaultProps عبر الوكيل البرمجي", en: "Wiring defaultProps with AI agent" } },
          { time: "01:20", label: { ar: "التصدير المزدوج التلقائي 16:9 و 9:16", en: "Batch rendering 16:9 & 9:16 formats" } },
          { time: "01:50", label: { ar: "أتمتة حلقات اليوتيوب والتسليم في 24 ساعة", en: "Automating YouTube & 24h client delivery" } },
          { time: "02:24", label: { ar: "تحدي الحلقة الرابعة العملي", en: "Episode 4 action challenge" } },
        ],
        setupChecklist: [
          { ar: "إنشاء ملف client-data.json يحتوي على اسم العميل وألوانه وعناوينه", en: "Create client-data.json with brand colors & copy" },
          { ar: "استخدام useVideoConfig() للتجاوب التلقائي بين 16:9 و 9:16", en: "Use useVideoConfig() for responsive 16:9 & 9:16 layouts" },
        ],
        tools: FREE_CORE_TOOLS.filter((t) => ["vscode", "remotion", "davinci"].includes(t.id)),
        prompts: [
          {
            id: "ep4-json-template-prompt",
            title: {
              ar: "برومبت تحويل قوالب Remotion لدعم JSON ومقاسين 16:9 و 9:16",
              en: "Remotion JSON & Dual Aspect Ratio Refactor Prompt",
            },
            targetTool: "Kilo Code / Cline + Remotion",
            usageNote: {
              ar: "الصقه للوكيل البرمجي ليحوّل قوالبك إلى نظام ديناميكي جاهز لعملاء متعددين.",
              en: "Paste into your AI coding agent to refactor templates for multi-client JSON + dual-format rendering.",
            },
            promptText: `Refactor my Remotion compositions so all brand strings, primary/accent colors, logo path, and CTA text are read from a typed client-data.json passed via defaultProps.
Use useVideoConfig() so the layout automatically adapts between Landscape (1920x1080) and Vertical (1080x1920).
Register both compositions in Root.tsx and give me a single npm script that batch-renders both 16:9 and 9:16 MP4 files into out/.`,
          },
        ],
      },
      {
        id: "vm-ep-05",
        slug: "media-buying-hooks-pricing",
        access: "web_free",
        durationMinutes: 3,
        videoUrl: "https://media.ahmedelgarhy.com/courses/free-ai-video-motion/ep5.mp4",
        episodeLabel: { ar: "الحلقة الخامسة الختامية · Bonus (2:47)", en: "Episode 5 Finale · Bonus (2:47)" },
        title: {
          ar: "أسرار الميديا باينج: تحويل فيديو الموشن إلى إعلان يبيع فعلاً + تسعير الخدمة",
          en: "Media Buying Secrets: High-Converting Motion Ads, A/B Hooks & Pricing",
        },
        summary: {
          ar: "قانون أول 3 ثوانٍ (The 3-Second Hook Rule)، معادلة الإعلان الرابح (Hook → Proof → Offer → CTA)، إنتاج 3 نسخ A/B Testing في 5 دقائق عبر Remotion، وكيفية تسعير وبيع باقات الفيديو للشركات في مصر والخليج.",
          en: "Master the 3-second hook rule, the winning Hook-Proof-Offer-CTA formula, 5-minute A/B hook variants in Remotion, and agency pricing packages for Egypt & GCC clients.",
        },
        outcome: {
          ar: "خطة تسعير وبيع جاهزة لباقات الإعلانات المموّلة مع ميزة تنافسية لا يملكها المصمم التقليدي.",
          en: "A high-margin commercial ad packaging & pricing playbook.",
        },
        chapters: [
          { time: "00:00", label: { ar: "مقدمة: لماذا بعض الفيديوهات تحقق أضعاف المبيعات؟", en: "Why some videos outsell others" } },
          { time: "00:26", label: { ar: "قانون أول 3 ثوانٍ (The 3-Second Hook Rule)", en: "The 3-Second Hook Rule" } },
          { time: "00:56", label: { ar: "معادلة الإعلان الرابح: Hook → Proof → Offer → CTA", en: "Winning ad formula" } },
          { time: "01:24", label: { ar: "صناعة 3 نسخ A/B Testing في 5 دقائق", en: "3 A/B Hook variants in 5 minutes" } },
          { time: "01:50", label: { ar: "تسعير وبيع الباقات الإعلانية للشركات", en: "Agency packaging & pricing" } },
          { time: "02:20", label: { ar: "مبروك إتمام الكورس + خطوتك القادمة", en: "Graduation & next course" } },
        ],
        setupChecklist: [
          { ar: "تجهيز 3 نماذج قوية في مجالات مطلوبة (عقارات، متاجر، عيادات/مطاعم)", en: "Build 3 portfolio samples (Real Estate, E-Commerce, Clinics)" },
          { ar: "عرض باقتين للعملاء: باقة أساسية + باقة احترافية بـ 3 نسخ A/B Hooks", en: "Offer 2 clear client packages including 3 A/B Hook variants" },
        ],
        tools: FREE_CORE_TOOLS.filter((t) => ["vscode", "remotion", "google-ai-studio"].includes(t.id)),
        prompts: [
          {
            id: "ep5-ab-hooks-prompt",
            title: {
              ar: "برومبت توليد 3 بدايات (Hooks) لاختبار A/B Testing في الميديا باينج",
              en: "3-Hook A/B Testing Generator Prompt",
            },
            targetTool: "Google AI Studio / OpenRouter :free",
            usageNote: {
              ar: "استخدمه لتوليد 3 بدايات مختلفة لأول 3 ثوانٍ لكل عميل وزيادة قيمة باقتك فوراً.",
              en: "Generate 3 distinct 3-second opening hooks per client ad to deliver instant A/B testing packs.",
            },
            promptText: `أنت خبير ميديا باينج وإعلانات مموّلة في مصر والخليج. اكتب لي 3 بدايات (Hooks) مختلفة لأول 3 ثوانٍ فقط لإعلان موشن جرافيك عن [المنتج/الخدمة]:
- Hook A: زاوية توفير الوقت أو المال برقم واضح.
- Hook B: زاوية نقطة ألم يومية وحلها الفوري.
- Hook C: زاوية دليل اجتماعي أو نتيجة رقمية ملموسة.
اجعل كل Hook في سطر واحد قصير (5 إلى 8 كلمات كحد أقصى) ليُقرأ بوضوح على الموبايل بدون صوت.`,
          },
        ],
      },
    ],
  },
  {
    slug: "free-ai-coding-websites",
    categoryId: "web-ecommerce",
    iconSrc: "/brand/hero-icons/software.png",
    relatedServiceSlug: "web-development",
    relatedServiceLabel: {
      ar: "خدمة تصميم وبرمجة المواقع",
      en: "Web Development Service",
    },
    title: {
      ar: "كورس برمجة المواقع وصفحات الهبوط بالذكاء الاصطناعي المجاني",
      en: "Build High-Converting Websites & Landing Pages with Free AI",
    },
    shortTitle: {
      ar: "برمجة مواقع وصفحات هبوط",
      en: "AI Websites & Landing Pages",
    },
    seoTitle: {
      ar: "كورس برمجة المواقع وصفحات الهبوط بالذكاء الاصطناعي المجاني | أحمد الجارحي",
      en: "Free AI Web Development & Landing Pages Course | Ahmed Elgarhy",
    },
    summary: {
      ar: "أتقن الوضع الهجين عبر VS Code وKilo Code وOpenRouter وGemini CLI لبناء صفحات بيعية ومواقع سريعة ونشرها مجاناً.",
      en: "Master hybrid AI coding with VS Code, Kilo Code, OpenRouter :free & Gemini CLI to build and deploy fast Arabic websites.",
    },
    metaDescription: {
      ar: "تعلم تصميم وبرمجة المواقع وصفحات الهبوط الاحترافية بدون نفاد الكوتة باستخدام VS Code وKilo Code وOpenRouter المجاني وGemini CLI مع النشر المجاني وتهيئة السيو التقني.",
      en: "Learn to engineer fast, SEO-ready websites and conversion landing pages without hitting AI rate limits using VS Code, Kilo Code, OpenRouter :free, and Gemini CLI.",
    },
    keywords: [
      "كورس برمجة مواقع بالذكاء الاصطناعي مجانا",
      "شرح Kilo Code و OpenRouter",
      "تصميم صفحة هبوط بيعية",
      "بديل Antigravity المجاني",
      "برمجة مواقع بالعربي",
    ],
    level: { ar: "مبتدئ إلى متوسط", en: "Beginner to Intermediate" },
    totalDurationIso: "PT22M",
    totalDurationLabel: { ar: "22 دقيقة · 6 حلقات شاملة", en: "22 min · 6 Complete Episodes" },
    accessBadge: {
      ar: "الكورس مكتمل بالكامل · 6 حلقات مجانية 100%",
      en: "Complete Course · All 6 Episodes 100% Free",
    },
    toolsHighlight: ["Next.js + Tailwind", "VS Code + AI Agents", "Firebase / Supabase", "SEO + GEO + AEO"],
    aeoDirectAnswer: {
      ar: "يشرح كورس برمجة وتصميم المواقع بالذكاء الاصطناعي المجاني من أحمد الجارحي كيفية بناء موقع متكامل بمستوى أبل (تطبيق حي على ahmedelgarhy.com/demo/clinic) بمجرد كتابة البرومبتات الاحترافية، شاملاً التصميم النظيف بدون ألوان الذكاء الاصطناعي المكررة، الميزات التفاعلية 3D، قاعدة البيانات ولوحة التحكم، تسجيل الدخول بجوجل وأبل والصلاحيات، خطة الأمان من 6 طبقات بدون ثغرات، والنشر المجاني والسيو الحديث (SEO/GEO/AEO).",
      en: "This 6-episode masterclass teaches how to engineer a complete Apple-grade full-stack website (live demo at ahmedelgarhy.com/demo/clinic) using structured AI prompts: clean UI without AI-slop gradients, 3D interactive features, real-time database & admin dashboard, Email/Google/Apple Auth & RBAC, 6-layer Zero-Trust security & AI audit, and free deployment with SEO/GEO/AEO.",
    },
    geoFacts: [
      {
        label: { ar: "النموذج التطبيقي الحيّ", en: "Live Interactive Demo" },
        value: { ar: "ahmedelgarhy.com/demo/clinic", en: "ahmedelgarhy.com/demo/clinic" },
      },
      {
        label: { ar: "محتوى الكورس", en: "Course Scope" },
        value: { ar: "تصميم + 3D + قاعدة بيانات + دخول + أمان + سيو", en: "UI + 3D + DB + Auth + Security + SEO" },
      },
      {
        label: { ar: "عدد الحلقات", en: "Episodes" },
        value: { ar: "6 حلقات كاملة 1080p مجاناً 100%", en: "6 Complete 1080p Episodes · 100% Free" },
      },
      {
        label: { ar: "التكلفة الإجمالية", en: "Total Cost" },
        value: { ar: "$0 (أدوات واستضافة مجانية)", en: "$0 (Free Stack & Hosting)" },
      },
    ],
    teaches: [
      {
        ar: "كتابة البرومبت المعماري لتصميم مواقع فاخرة بمستوى أبل بدون تدرجات AI المفضوحة",
        en: "Writing architectural prompts for Apple-minimal UI with zero AI-slop gradients",
      },
      {
        ar: "بناء ميزات تفاعلية تبيع للعميل (قبل وبعد + محاكي 3D + نافبار زجاجي 60fps)",
        en: "Building conversion features (Before/After slider, 3D simulator, 60fps glass navbar)",
      },
      {
        ar: "ربط قاعدة بيانات حقيقية (Firebase / Supabase) وبناء لوحة تحكم /admin ونظام دخول بجوجل وأبل",
        en: "Connecting Firestore/Supabase, Admin Dashboard, and Email/Google/Apple Auth + RBAC",
      },
      {
        ar: "تأمين الموقع بـ 6 طبقات حماية Zero-Trust ونشره لايف مع سيو جوجل وChatGPT (GEO/AEO)",
        en: "6-layer Zero-Trust security hardening, AI audit, free deployment & SEO/GEO/AEO",
      },
    ],
    faqs: [
      {
        question: {
          ar: "ما هو الموقع الحيّ الذي نتعلم بناء مثله في هذا الكورس؟",
          en: "What live website do we build in this course?",
        },
        answer: {
          ar: "المشروع التطبيقي الحيّ متاح للتجربة الآن على الرابط ahmedelgarhy.com/demo/clinic وهو موقع «عيادة نُخبة للأسنان الرقمية» بتصميم أبل النظيف (نهاري وليلي)، ومقارنة قبل وبعد حقيقية، ومحاكي فك 3D ودرجات البياض Vita Shade، ونافبار زجاجي متحرك 60fps، ونظام حجز ذكي.",
          en: "The live interactive demo is available at ahmedelgarhy.com/demo/clinic — a complete Digital Dental Clinic with Apple-minimal Light/Dark themes, real Before/After slider, 3D Dental Arch & Vita Shade simulator, 60fps curved glass navbar, and smart booking.",
        },
      },
      {
        question: {
          ar: "هل يشرح الكورس قاعدة البيانات وتسجيل الدخول والأمان ضد الاختراق؟",
          en: "Does the course cover databases, authentication, and security?",
        },
        answer: {
          ar: "نعم، خُصصت الحلقة 3 لقاعدة البيانات ولوحة التحكم /admin، والحلقة 4 لتسجيل الدخول (إيميل + جوجل + أبل) ونظام الصلاحيات RBAC وبوابة العميل /portal، والحلقة 5 لخطة الأمان الكاملة من 6 طبقات (حماية .env، قواعد Zero-Trust، منع السبام والحقن، ترويسات الأمان، والمراجعة الأمنية بالذكاء الاصطناعي).",
          en: "Yes. Episode 3 covers Database & /admin Dashboard, Episode 4 covers Email/Google/Apple Auth + RBAC + /portal, and Episode 5 covers the complete 6-layer security plan including Zero-Trust rules, anti-spam/XSS, security headers, and AI Security Audit.",
        },
      },
      {
        question: {
          ar: "هل أحتاج خبرة برمجية مسبقة أو اشتراكات مدفوعة؟",
          en: "Do I need prior coding experience or paid subscriptions?",
        },
        answer: {
          ar: "لا، الكورس مصمم لتبني موقعاً متكاملاً بمجرد كتابة البرومبتات الجاهزة المرفقة أسفل كل حلقة، وبأدوات واستضافة وقواعد بيانات مجانية بالكامل ($0).",
          en: "No. Every episode includes copy-ready prompts and uses 100% free tools, databases, and hosting ($0).",
        },
      },
      {
        question: {
          ar: "هل الكورس متاح بالكامل مجاناً على الموقع والتطبيق؟",
          en: "Are all 6 episodes completely free?",
        },
        answer: {
          ar: "نعم، جميع الحلقات الست مع خزنة البرومبتات الكاملة والنموذج التطبيقي الحيّ مفتوحة مجاناً 100% على الموقع وتطبيقات iOS وAndroid وHuawei.",
          en: "Yes, all 6 episodes, the full prompt vault, and the live demo are 100% free on Web, iOS, Android, and Huawei.",
        },
      },
    ],
    lessons: [
      {
        id: "web-ep-01",
        slug: "apple-grade-architecture-prompt",
        access: "web_free",
        durationMinutes: 4,
        videoUrl: "https://media.ahmedelgarhy.com/courses/free-ai-coding-websites/ep1.mp4",
        videoPoster: "https://media.ahmedelgarhy.com/courses/free-ai-coding-websites/ep1-poster.jpg",
        episodeLabel: { ar: "الحلقة الأولى (3:58)", en: "Episode 1 (3:58)" },
        title: {
          ar: "التخطيط الاحترافي وبرومبت التصميم العالمي (من الفكرة لموقع بمستوى أبل)",
          en: "Architectural Planning & Apple-Grade Design Prompting",
        },
        summary: {
          ar: "تعرّف على النموذج الحيّ ahmedelgarhy.com/demo/clinic، ولماذا تبدو 99% من مواقع الذكاء الاصطناعي مفضوحة، وكيف تكتب البرومبت المعماري من 5 عناصر لبناء واجهة نظيفة بمستوى أبل بتكلفة $0.",
          en: "Explore the live clinic demo, learn why 99% of AI sites look generic, and write the 5-part architectural prompt for an Apple-minimal Next.js site at $0.",
        },
        outcome: {
          ar: "مشروع Next.js عربي RTL نظيف بهوية أبل (نهاري/ليلي) جاهز لإضافة الميزات التفاعلية.",
          en: "A clean Arabic RTL Next.js foundation with Apple-minimal Light/Dark themes.",
        },
        chapters: [
          { time: "00:00", label: { ar: "جولة في النموذج الحيّ (عيادة نُخبة الرقمية)", en: "Live demo walkthrough" } },
          { time: "00:40", label: { ar: "الفرق بين البرومبت العشوائي والبرومبت المعماري", en: "Generic vs architectural prompts" } },
          { time: "01:16", label: { ar: "قاعدة فصل المهام وتوفير الكوتة المجانية", en: "Free quota routing strategy" } },
          { time: "01:50", label: { ar: "البرومبت المعماري الكامل (العناصر الـ 5)", en: "The 5-part master prompt" } },
        ],
        setupChecklist: [
          { ar: "افتح النموذج الحيّ للمقارنة: https://ahmedelgarhy.com/demo/clinic", en: "Open live demo: https://ahmedelgarhy.com/demo/clinic" },
          { ar: "ثبّت VS Code مع وكيل برمجي (Cline / Kilo Code / Antigravity)", en: "Install VS Code with an AI coding agent" },
          { ar: "انسخ برومبت التأسيس المعماري من الأسفل ونفّذه في مشروعك", en: "Run the architectural prompt below" },
        ],
        tools: FREE_CORE_TOOLS.filter((t) =>
          ["vscode", "kilo-code", "openrouter", "google-ai-studio", "gemini-cli"].includes(t.id)
        ),
        prompts: [
          {
            id: "web-ep1-architecture-prompt",
            title: {
              ar: "برومبت الحلقة 1: التأسيس المعماري وتصميم أبل النظيف (جاهز للنسخ)",
              en: "Episode 1 Prompt: Apple-Minimal Architecture & Hero",
            },
            targetTool: "VS Code + Cline / Kilo Code / Antigravity",
            usageNote: {
              ar: "الصق هذا البرومبت في بداية مشروع Next.js جديد لتحصل على تصميم عالمي خالٍ من تدرجات الذكاء الاصطناعي المكررة.",
              en: "Paste at the start of a new Next.js project for a pure Apple-minimal UI.",
            },
            promptText: `Build a production Arabic RTL website in Next.js (App Router) + Tailwind CSS + TypeScript for a luxury Digital Dental Clinic ("عيادة نُخبة للأسنان الرقمية").
Strict Design Rules (Apple Minimal Aesthetic):
- ZERO AI-slop gradients, ZERO neon purple/blue washes, ZERO cluttered decorative badges.
- Light Mode: Pure White (#FFFFFF) canvas, Apple Mist (#F5F5F7) cards, Charcoal (#1D1D1F) text.
- Dark Mode: Pure Black (#000000) canvas, Deep Surface (#111113 / #1C1C1E) cards, Crisp White (#F5F5F7) text.
- Single Brand Accent: Solid Medical Pine-Teal (#0F4C4C) for primary CTAs.
- Arabic font: Readex Pro / Cairo with dir="rtl".
Structure:
1. Clean sticky header with logo, Light/Dark toggle, and primary booking button.
2. High-trust Hero section with direct headline, service search bar, 4 quick-action tiles, and photorealistic clinic visual showing the next available slot today.
QA Gate: After editing, run TypeScript build check and verify zero horizontal overflow on 390px mobile in both Light and Dark modes.`,
          },
          HYBRID_CODING_PROMPT,
        ],
      },
      {
        id: "web-ep-02",
        slug: "interactive-3d-and-glass-navbar",
        access: "web_free",
        durationMinutes: 4,
        videoUrl: "https://media.ahmedelgarhy.com/courses/free-ai-coding-websites/ep2.mp4",
        videoPoster: "https://media.ahmedelgarhy.com/courses/free-ai-coding-websites/ep2-poster.jpg",
        episodeLabel: { ar: "الحلقة الثانية (3:26)", en: "Episode 2 (3:26)" },
        title: {
          ar: "الميزات التفاعلية وتجربة المستخدم العالمية (قبل وبعد + محاكي 3D + النافبار الزجاجي)",
          en: "Interactive 3D Features, Before/After Slider & 60fps Glass Navbar",
        },
        summary: {
          ar: "كيف تطلب من الذكاء الاصطناعي بناء ميزات تفاعلية تضاعف قيمة الموقع: سلايدر قبل وبعد للأسنان بـ CSS clip-path، محاكي الفك 3D ودرجات البياض Vita Shade، والنافبار الزجاجي المحفور 60fps على الموبايل.",
          en: "Prompt AI to build conversion-driving features: CSS clip-path Before/After teeth slider, 3D Dental Arch & Vita Shade planner, and a 60fps curved-notch frosted glass mobile navbar.",
        },
        outcome: {
          ar: "موقع تفاعلي بمستوى تطبيقات iOS الأصلية مع فحص كامل للعربي RTL وشاشات الموبايل.",
          en: "An iOS-grade interactive web experience verified across Arabic RTL and mobile viewports.",
        },
        chapters: [
          { time: "00:00", label: { ar: "لماذا تضاعف الميزات التفاعلية سعر الموقع؟", en: "Why interactivity doubles project value" } },
          { time: "00:26", label: { ar: "بناء مقارنة قبل وبعد (Before/After Slider)", en: "Before/After CSS clip-path slider" } },
          { time: "01:08", label: { ar: "محاكي الفك 3D ودرجات البياض Vita Shade", en: "3D Dental Arch & Vita Shade simulator" } },
          { time: "01:54", label: { ar: "النافبار الزجاجي المحفور 60fps وفحص RTL", en: "60fps curved-notch navbar & RTL QA" } },
        ],
        setupChecklist: [
          { ar: "اختبر السلايدر باللمس على الموبايل وتأكد من عدم تداخل الشارات", en: "Test Before/After slider on mobile touch" },
          { ar: "تأكد من استبدال سهم القائمة المنسدلة الافتراضي بسهم ChevronDown متناسق في RTL", en: "Verify RTL custom select chevron" },
        ],
        tools: FREE_CORE_TOOLS.filter((t) => ["vscode", "openrouter", "google-ai-studio"].includes(t.id)),
        prompts: [
          {
            id: "web-ep2-interactive-prompt",
            title: {
              ar: "برومبت الحلقة 2: قبل وبعد + محاكي 3D + النافبار الزجاجي 60fps",
              en: "Episode 2 Prompt: Before/After + 3D Simulator + Glass Navbar",
            },
            targetTool: "VS Code + Cline / Kilo Code / Antigravity",
            usageNote: {
              ar: "يضيف الثلاث ميزات التفاعلية مع ربط ذكي بنموذج الحجز وفحص كامل للعربي RTL.",
              en: "Adds all 3 interactive widgets with smart booking auto-fill and RTL polish.",
            },
            promptText: `Add three interactive luxury features to the clinic page:
1. Real Before/After Teeth Comparison Slider using CSS clip-path (touch + mouse drag) comparing yellowed teeth (A3) to natural white (BL2), with compact non-overlapping mobile badges ("قبل (A3)" / "بعد (BL2)").
2. Interactive 3D Dental Arch & Vita Shade Guide (BL1, BL2, B1, A1, A3) + 4 patient concerns that calculate a live compatibility score, display a tailored treatment blueprint (tech, sessions, estimated cost), and feature a primary CTA button that smoothly scrolls to the booking form and auto-selects the matched service.
3. Mobile-only Floating Curved-Notch Frosted Glass Bottom Navbar (5 tabs) using a 3-part GPU-accelerated sliding track (translate3d, 260ms cubic-bezier) with a true transparent concave U-cutout cradling the elevated active circle, plus a 750ms scroll-spy lock on tap.
4. Style all RTL <select> elements with appearance-none and a custom positioned ChevronDown icon.`,
          },
        ],
      },
      {
        id: "web-ep-03",
        slug: "database-and-admin-dashboard",
        access: "web_free",
        durationMinutes: 4,
        videoUrl: "https://media.ahmedelgarhy.com/courses/free-ai-coding-websites/ep3.mp4",
        videoPoster: "https://media.ahmedelgarhy.com/courses/free-ai-coding-websites/ep3-poster.jpg",
        episodeLabel: { ar: "الحلقة الثالثة (3:34)", en: "Episode 3 (3:34)" },
        title: {
          ar: "بناء قاعدة البيانات وإدارة العملاء ولوحة التحكم (Database & Admin Dashboard)",
          en: "Real-Time Database, Customer Management & Admin Dashboard",
        },
        summary: {
          ar: "ربط الموقع بقاعدة بيانات حقيقية مجانية (Firebase Firestore أو Supabase)، تصميم الجداول الأربعة الأساسية، ربط نموذج الحجز مع واتساب، وبناء لوحة تحكم /admin كاملة لإدارة الحجوزات والخدمات والأسعار والرسائل.",
          en: "Wire up Firebase Firestore or Supabase with 4 clean collections/tables, live booking + WhatsApp confirmation, and a complete /admin dashboard for bookings, services, pricing, and messages.",
        },
        outcome: {
          ar: "موقع ديناميكي حيّ بقاعدة بيانات فورية ولوحة تحكم يديرها صاحب المشروع بدون لمس الكود.",
          en: "A live full-stack app with real-time database and a client-ready /admin dashboard.",
        },
        chapters: [
          { time: "00:00", label: { ar: "اختيار قاعدة البيانات المجانية (Firestore vs Supabase)", en: "Choosing Firestore vs Supabase" } },
          { time: "00:32", label: { ar: "تصميم الـ 4 جداول الأساسية للمشروع", en: "Designing the 4 core tables" } },
          { time: "01:22", label: { ar: "ربط نموذج الحجز بقاعدة البيانات وواتساب", en: "Wiring booking form + WhatsApp" } },
          { time: "02:16", label: { ar: "بناء لوحة التحكم الإدارية (/admin)", en: "Building the /admin dashboard" } },
        ],
        setupChecklist: [
          { ar: "أنشئ مشروعاً مجانياً على Firebase أو Supabase وانسخ المفاتيح إلى .env.local", en: "Create a free Firebase or Supabase project and add keys to .env.local" },
          { ar: "اختبر إرسال حجز جديد وتأكد من ظهوره فورياً في /admin", en: "Test submitting a booking and verify it appears live in /admin" },
        ],
        tools: FREE_CORE_TOOLS.filter((t) => ["vscode", "openrouter", "gemini-cli"].includes(t.id)),
        prompts: [
          {
            id: "web-ep3-db-admin-prompt",
            title: {
              ar: "برومبت الحلقة 3: قاعدة البيانات + ربط الحجوزات + لوحة التحكم /admin",
              en: "Episode 3 Prompt: Database Schema + Bookings + /admin Dashboard",
            },
            targetTool: "VS Code + Cline / Kilo Code / Antigravity",
            usageNote: {
              ar: "ينشئ الجداول الأربعة، يربط نموذج الحجز بقاعدة البيانات وواتساب، ويبني لوحة تحكم متكاملة.",
              en: "Creates the 4 collections, connects the booking form + WhatsApp, and builds /admin.",
            },
            promptText: `Connect this Next.js app to Firebase Firestore (or Supabase) reading all credentials strictly from .env.local.
1. Define 4 clean collections/tables:
   - users (uid, name, phone, email, role: 'user' | 'admin', createdAt)
   - appointments (id, userId, name, phone, service, visitMode: 'clinic' | 'video', date, time, status: 'pending' | 'confirmed' | 'completed' | 'cancelled', createdAt)
   - services (id, title, category, duration, price, desc, active)
   - messages (id, name, phone, text, status, createdAt)
2. Wire the booking form: validate phone & required fields, save to "appointments" with status "pending", return a reference booking code, and show an instant WhatsApp confirmation button pre-filled with the patient's details.
3. Build a clean Arabic RTL Admin Dashboard at /admin matching the site's Apple Minimal aesthetic with 4 tabs:
   - Live KPI overview (today's bookings, confirmed count, new clients)
   - Bookings table with search by name/phone, 1-click status switcher, and direct WhatsApp button
   - Services & pricing manager (add, edit, hide services live)
   - Client messages & reviews inbox.`,
          },
        ],
      },
      {
        id: "web-ep-04",
        slug: "authentication-and-user-roles",
        access: "web_free",
        durationMinutes: 3,
        videoUrl: "https://media.ahmedelgarhy.com/courses/free-ai-coding-websites/ep4.mp4",
        videoPoster: "https://media.ahmedelgarhy.com/courses/free-ai-coding-websites/ep4-poster.jpg",
        episodeLabel: { ar: "الحلقة الرابعة (3:05)", en: "Episode 4 (3:05)" },
        title: {
          ar: "نظام تسجيل الدخول وحسابات العملاء والصلاحيات (Authentication & Roles)",
          en: "Email, Google & Apple Auth, Client Portal & RBAC Roles",
        },
        summary: {
          ar: "إضافة تسجيل الدخول بالبريد الإلكتروني وجوجل وأبل بأزرارهم الرسمية، بناء AuthContext مع رسائل خطأ عربية، فصل صلاحيات العميل (user) عن المدير (admin)، وحماية مسارات /admin وبوابة العميل /portal.",
          en: "Implement Email, Google, and Apple Sign-In with official buttons, centralized AuthContext with Arabic error messages, user vs admin RBAC, and route guards for /admin and /portal.",
        },
        outcome: {
          ar: "نظام حسابات كامل يحمي لوحة التحكم ويمنح كل عميل بوابة شخصية لمتابعة مواعيده.",
          en: "Complete authentication protecting /admin and giving every customer a personal /portal.",
        },
        chapters: [
          { time: "00:00", label: { ar: "لماذا نحتاج تسجيل الدخول وبوابة العميل؟", en: "Why Auth & Client Portal matter" } },
          { time: "00:36", label: { ar: "برومبت بناء Auth بجوجل وأبل والإيميل", en: "Email, Google & Apple Auth prompt" } },
          { time: "01:30", label: { ar: "نظام الصلاحيات RBAC (عميل vs مدير)", en: "RBAC roles: user vs admin" } },
          { time: "02:22", label: { ar: "حماية المسارات (/admin و /portal)", en: "Route protection for /admin & /portal" } },
        ],
        setupChecklist: [
          { ar: "فعّل Email/Password وGoogle وApple داخل لوحة Firebase Auth أو Supabase Auth", en: "Enable Email, Google & Apple providers in Firebase/Supabase Auth" },
          { ar: "اختبر فتح /admin بحساب عميل عادي وتأكد من منعه فوراً", en: "Verify regular user accounts are blocked from /admin" },
        ],
        tools: FREE_CORE_TOOLS.filter((t) => ["vscode", "openrouter", "google-ai-studio"].includes(t.id)),
        prompts: [
          {
            id: "web-ep4-auth-rbac-prompt",
            title: {
              ar: "برومبت الحلقة 4: تسجيل الدخول (إيميل + جوجل + أبل) والصلاحيات وبوابة العميل",
              en: "Episode 4 Prompt: Auth + Official OAuth Buttons + RBAC + /portal",
            },
            targetTool: "VS Code + Cline / Kilo Code / Antigravity",
            usageNote: {
              ar: "يبني نظام الدخول الكامل مع فصل الصلاحيات وبوابة العميل الشخصية.",
              en: "Builds full Auth, official Google/Apple buttons, RBAC guards, and /portal.",
            },
            promptText: `Implement full Authentication & Role-Based Access Control (RBAC) using Firebase Auth (or Supabase Auth):
1. Create a centralized AuthContext tracking current user, loading state, and role ('user' | 'admin').
2. Build a clean Arabic RTL Login/Register modal supporting:
   - Email & Password (with password reset)
   - Official Google Sign-In button (crisp #FFFFFF background, #DADCE0 border, 4-color Google G icon)
   - Official Sign in with Apple button (pure #000000 background, white Apple logo)
   - Map all Auth error codes into clear, friendly Arabic messages.
3. On new registration, create the user profile strictly with role: 'user' (never allow client-side role elevation).
4. Add Route Guards: /admin is accessible ONLY to role === 'admin'; non-admins are redirected immediately.
5. Build a Client Portal at /portal where signed-in patients view only their own appointments, status updates, and treatment plan.`,
          },
        ],
      },
      {
        id: "web-ep-05",
        slug: "six-layer-security-and-ai-audit",
        access: "web_free",
        durationMinutes: 4,
        videoUrl: "https://media.ahmedelgarhy.com/courses/free-ai-coding-websites/ep5.mp4",
        videoPoster: "https://media.ahmedelgarhy.com/courses/free-ai-coding-websites/ep5-poster.jpg",
        episodeLabel: { ar: "الحلقة الخامسة (4:10)", en: "Episode 5 (4:10)" },
        title: {
          ar: "الأمان والحماية القصوى للموقع بدون ثغرات (6 طبقات + مراجعة اختراق بالـ AI)",
          en: "6-Layer Zero-Trust Website Security & AI Penetration Audit",
        },
        summary: {
          ar: "أهم حلقة لحماية موقعك وبيانات عملائك: حماية المفاتيح في .env، قواعد Zero-Trust لقاعدة البيانات، منع السبام وهجمات الحقن XSS/Path Traversal، ترويسات الأمان Security Headers، التحقق على السيرفر، وبرومبت المراجعة الأمنية الشاملة.",
          en: "The most critical episode: .env secret isolation, Zero-Trust Firestore Rules / Supabase RLS, anti-spam & XSS/path-traversal protection, Next.js Security Headers, server-side token checks, and running an AI Security Audit.",
        },
        outcome: {
          ar: "موقع مؤمّن بالكامل بـ 6 طبقات حماية جاهز لتسليمه للعيادات والشركات بثقة 100%.",
          en: "A hardened, production-safe website backed by 6 security layers.",
        },
        chapters: [
          { time: "00:00", label: { ar: "لماذا تخترق مواقع المبتدئين وكيف نحميها بـ 6 طبقات؟", en: "6-layer defense architecture" } },
          { time: "00:34", label: { ar: "حماية المفاتيح (.env) وقواعد Zero-Trust لقاعدة البيانات", en: ".env & Zero-Trust DB rules" } },
          { time: "01:42", label: { ar: "منع السبام والحقن + Security Headers + التحقق على السيرفر", en: "Anti-spam, headers & server auth" } },
          { time: "02:40", label: { ar: "برومبت تحويل الذكاء الاصطناعي إلى مختبر اختراق", en: "AI Security Audit prompt" } },
        ],
        setupChecklist: [
          { ar: "تأكد من وجود .env.local داخل .gitignore وعدم رفع أي مفتاح سري على GitHub", en: "Verify .env.local is in .gitignore" },
          { ar: "انشر قواعد Firestore Rules / Supabase RLS وأغلق Test Mode تماماً", en: "Deploy Zero-Trust DB rules (never leave Test Mode on)" },
          { ar: "نفّذ برومبت المراجعة الأمنية Security Audit في شات جديد قبل النشر", en: "Run the AI Security Audit prompt before launch" },
        ],
        tools: FREE_CORE_TOOLS.filter((t) => ["vscode", "openrouter", "gemini-cli"].includes(t.id)),
        prompts: [
          {
            id: "web-ep5-security-hardening-prompt",
            title: {
              ar: "برومبت الحلقة 5 (الجزء 1): تطبيق الـ 6 طبقات الأمنية كاملة",
              en: "Episode 5 Prompt (Part 1): 6-Layer Security Hardening",
            },
            targetTool: "VS Code + Cline / Kilo Code / Antigravity",
            usageNote: {
              ar: "يطبق قواعد Zero-Trust وترويسات الأمان ومنع السبام والتحقق على السيرفر دفعة واحدة.",
              en: "Applies Zero-Trust DB rules, Next.js security headers, validation, and server checks.",
            },
            promptText: `Harden this entire Next.js application with 6 production security layers:
1. Secrets: Ensure all private keys live ONLY in .env.local (listed in .gitignore) and NEVER use NEXT_PUBLIC_ for sensitive secrets.
2. Database Zero-Trust Rules (Firestore Rules / Supabase RLS):
   - services: public read, admin-only write.
   - appointments: validated create allowed; read ONLY by admin or owning user (uid match); update/delete admin-only.
   - users: user reads own profile only and can NEVER modify their own 'role' field.
3. Forms & APIs: Add strict schema validation, sanitize inputs against XSS/injection, add a hidden Honeypot field against bots, and apply IP rate limiting.
4. next.config.ts Security Headers: Set poweredByHeader: false and add Strict-Transport-Security, X-Frame-Options: SAMEORIGIN, X-Content-Type-Options: nosniff, Referrer-Policy, and Permissions-Policy.
5. Server-Side Auth: Every admin API route must verify the Firebase/Supabase ID token and admin role on the server before executing.`,
          },
          {
            id: "web-ep5-ai-audit-prompt",
            title: {
              ar: "برومبت الحلقة 5 (الجزء 2): مراجعة الاختراق والأمان الشاملة (AI Security Audit)",
              en: "Episode 5 Prompt (Part 2): AI Cybersecurity Audit",
            },
            targetTool: "New Chat in VS Code / Antigravity / Cline",
            usageNote: {
              ar: "افتح شات جديداً قبل الإطلاق والصق هذا البرومبت ليفحص الذكاء الاصطناعي مشروعك كمهندس أمن سيبراني.",
              en: "Run in a fresh chat before launch to catch and patch any vulnerability.",
            },
            promptText: `Act as a Senior Application Security Engineer. Perform a thorough Security Audit across all files in this repository:
1. Scan for hardcoded secrets, API keys, or exposed private env vars.
2. Audit Firestore Rules / Supabase RLS for unauthorized read/write or role escalation.
3. Verify every API route enforces server-side authentication, authorization, input validation, and path-traversal protection.
4. Check next.config headers and form anti-spam defenses.
Output a prioritized vulnerability report and immediately patch every issue found.`,
          },
        ],
      },
      {
        id: "web-ep-06",
        slug: "deploy-seo-geo-aeo-and-pricing",
        access: "web_free",
        durationMinutes: 4,
        videoUrl: "https://media.ahmedelgarhy.com/courses/free-ai-coding-websites/ep6.mp4",
        videoPoster: "https://media.ahmedelgarhy.com/courses/free-ai-coding-websites/ep6-poster.jpg",
        episodeLabel: { ar: "الحلقة السادسة والختامية (3:57)", en: "Episode 6 Finale (3:57)" },
        title: {
          ar: "النشر الاحترافي والسيو الحديث (SEO + GEO + AEO) وكيف تسعّر وتبيع للعملاء",
          en: "Free Deployment, Modern SEO/GEO/AEO & Selling Websites to Clients",
        },
        summary: {
          ar: "رفع الموقع لايف مجاناً مع HTTPS وربط الدومين، تهيئة الموقع لتصدر بحث جوجل وإجابات ChatGPT وPerplexity (Metadata + JSON-LD + sitemap.xml + robots.txt + llms.txt)، فحص PageSpeed +90%، وخطة الباقات الـ 3 لبيع المواقع للعيادات والشركات.",
          en: "Deploy live for $0 with HTTPS & custom domain, wire complete SEO/GEO/AEO (Metadata, JSON-LD, sitemap, robots, llms.txt), pass PageSpeed 90+, and package 3 profitable client tiers.",
        },
        outcome: {
          ar: "موقع حيّ متصدر لجوجل ومحركات الذكاء الاصطناعي + خطة تسعير وبيع جاهزة لبدء دخلك فوراً.",
          en: "A live, search- & AI-indexed site plus a 3-tier agency pricing model.",
        },
        chapters: [
          { time: "00:00", label: { ar: "النشر المجاني على Vercel / Cloudflare وربط الدومين", en: "Free deployment & DNS domain" } },
          { time: "00:44", label: { ar: "السيو الحديث (SEO + GEO + AEO + llms.txt)", en: "SEO + GEO + AEO + llms.txt" } },
          { time: "01:52", label: { ar: "فحص PageSpeed +90% والتجربة الحقيقية على الموبايل", en: "PageSpeed 90+ & live mobile QA" } },
          { time: "02:28", label: { ar: "الباقات الـ 3 لتسعير وبيع المواقع للعملاء", en: "3-tier client pricing & sales" } },
        ],
        setupChecklist: [
          { ar: "ارفع الكود على مستودع Private في GitHub وأضف متغيرات .env في الاستضافة", en: "Push to private GitHub repo and add .env vars on hosting" },
          { ar: "افحص رابط الموقع على PageSpeed Insights وتأكد من درجات خضراء +90%", en: "Verify 90+ scores on Google PageSpeed Insights" },
          { ar: "تحقق من فتح /sitemap.xml و /robots.txt و /llms.txt بـ HTTP 200", en: "Verify /sitemap.xml, /robots.txt, and /llms.txt return HTTP 200" },
        ],
        tools: FREE_CORE_TOOLS.filter((t) => ["vscode", "gemini-cli"].includes(t.id)),
        prompts: [
          {
            id: "web-ep6-seo-geo-aeo-prompt",
            title: {
              ar: "برومبت الحلقة 6: تهيئة السيو الحديث ومحركات الذكاء الاصطناعي (SEO + GEO + AEO)",
              en: "Episode 6 Prompt: Complete SEO + GEO + AEO + llms.txt Setup",
            },
            targetTool: "VS Code + Cline / Kilo Code / Antigravity",
            usageNote: {
              ar: "يهيّئ موقعك بالكامل للظهور في نتائج Google الأولى وفي إجابات ChatGPT وPerplexity وGemini.",
              en: "Optimizes your site for Google Search and AI answer engines (ChatGPT, Perplexity, Gemini).",
            },
            promptText: `Configure complete modern SEO, GEO (Generative Engine Optimization), and AEO (Answer Engine Optimization) for this Next.js site:
1. Metadata & Open Graph: Add crisp Arabic titles, meta descriptions, canonical URLs, and Open Graph share images on every public page.
2. JSON-LD Structured Data: Embed valid MedicalClinic / LocalBusiness, Service, and FAQPage schemas with clear pricing, location, and booking links.
3. Dynamic src/app/sitemap.ts listing all public pages with clean priorities and lastModified timestamps.
4. src/app/robots.ts explicitly welcoming Googlebot, Bingbot, GPTBot, ChatGPT-User, OAI-SearchBot, PerplexityBot, ClaudeBot, and Google-Extended while disallowing /admin, /portal, /auth, and /api.
5. public/llms.txt providing a concise, authoritative Markdown summary of the business, services, pricing, and direct booking URLs for AI crawlers.`,
          },
        ],
      },
    ],
  },
  {
    slug: "turnkey-ecommerce-stores",
    categoryId: "web-ecommerce",
    iconSrc: "/brand/expertise-icons/business-growth.png",
    relatedServiceSlug: "ecommerce",
    relatedServiceLabel: {
      ar: "باقات المتاجر الإلكترونية الجاهزة",
      en: "Turnkey Online Stores",
    },
    title: {
      ar: "كورس تصميم وبرمجة المتاجر الإلكترونية الجاهزة للإعلانات",
      en: "Turnkey Ad-Ready E-Commerce Store Building Course",
    },
    shortTitle: {
      ar: "المتاجر الإلكترونية الجاهزة",
      en: "Turnkey E-Commerce Stores",
    },
    seoTitle: {
      ar: "كورس تصميم وبرمجة المتاجر الإلكترونية الجاهزة وربط البيكسل | أحمد الجارحي",
      en: "Build & Sell Ad-Ready E-Commerce Stores Course | Ahmed Elgarhy",
    },
    summary: {
      ar: "تعلم بناء متاجر سريعة بدون عمولة مبيعات، مع سلة شراء، دفع عند الاستلام، ربط واتساب، وتتبع Meta Pixel وCAPI وGA4.",
      en: "Engineer zero-commission stores with COD, WhatsApp order sync, Meta Pixel, CAPI & GA4—ready to sell to clients.",
    },
    metaDescription: {
      ar: "دورة عملية لبناء متاجر إلكترونية جاهزة للإعلانات في مصر والخليج بعمولة 0%، ربط الدفع عند الاستلام وPaymob ومدى وتابي وتمارا وMeta Pixel وCAPI وGA4 مع استراتيجية بيع المتجر للعملاء.",
      en: "Practical course on building zero-commission e-commerce storefronts for Egypt & GCC with COD, local gateways, deduplicated Meta Pixel/CAPI, and client sales packaging.",
    },
    keywords: [
      "كورس تصميم متجر الكتروني",
      "برمجة متجر الكتروني بدون عمولة",
      "ربط Meta Pixel و CAPI للمتجر",
      "بيع المتاجر الالكترونية الجاهزة",
      "متجر الكتروني مصر والسعودية",
    ],
    level: { ar: "متوسط إلى متقدم", en: "Intermediate to Advanced" },
    totalDurationIso: "PT21M",
    totalDurationLabel: { ar: "21 دقيقة · 6 حلقات شاملة", en: "21 min · 6 Complete Episodes" },
    accessBadge: {
      ar: "الكورس مكتمل بالكامل · 6 حلقات مجانية 100%",
      en: "Complete Course · All 6 Episodes 100% Free",
    },
    toolsHighlight: ["Next.js + Tailwind", "Apple Bag & 4 Currencies", "Paymob / Stripe / Tabby", "Meta Pixel & CAPI"],
    aeoDirectAnswer: {
      ar: "يشرح كورس بناء المتاجر الإلكترونية الجاهزة بالذكاء الاصطناعي من أحمد الجارحي (تطبيق حي على متجر دار أورا ahmedelgarhy.com/stores/demo/fashion) كيفية بناء وبيع متجر احترافي بمستوى Apple Store بدون عمولات شهرية: متوسط الأسعار والأرباح في مصر والخليج، العرض التلقائي وبطاقات 8K والمعاينة السريعة ودليل المقاسات، سلة المشتريات الذكية بشريط الشحن المجاني وكود ELGARHY10، قاعدة بيانات المخزون ولوحة التاجر، بوابات الدفع الإلكتروني مع حماية 6 طبقات، وتتبع Meta Pixel وCAPI وGA4.",
      en: "This 6-episode masterclass teaches how to engineer and sell zero-commission Apple-grade online stores (live demo at ahmedelgarhy.com/stores/demo/fashion): Egypt & GCC market pricing, auto-playing hero & 8K feature cards, Quick View & size guide, Apple Bag Drawer with free-shipping bar & promo codes, real-time inventory DB & /admin merchant dashboard, Paymob/Stripe/Tabby payments with 6-layer security, and deduplicated Meta Pixel/CAPI + GA4.",
    },
    geoFacts: [
      {
        label: { ar: "المتجر التطبيقي الحيّ", en: "Live Interactive Store" },
        value: { ar: "ahmedelgarhy.com/stores/demo/fashion", en: "ahmedelgarhy.com/stores/demo/fashion" },
      },
      {
        label: { ar: "متوسط سعر البيع", en: "Client Market Price" },
        value: { ar: "15–45 ألف ج.م | 3.5–12 ألف ر.س", en: "15–45K EGP | 3.5–12K SAR" },
      },
      {
        label: { ar: "عدد الحلقات", en: "Episodes" },
        value: { ar: "6 حلقات كاملة 1080p مجاناً 100%", en: "6 Complete 1080p Episodes · 100% Free" },
      },
      {
        label: { ar: "عمولة المبيعات", en: "Platform Commission" },
        value: { ar: "0% ملكية كاملة للمتجر", en: "0% · Full Ownership" },
      },
    ],
    teaches: [
      {
        ar: "بناء متجر إلكتروني فاخر بمستوى Apple Store بـ 4 عملات وعرض تلقائي 8K وQuick View",
        en: "Building an Apple-grade store with 4 currencies, auto-hero, 8K cards & Quick View",
      },
      {
        ar: "سلة مشتريات جانبية ذكية بشريط الشحن المجاني وأكواد الخصم وإتمام الطلب في 30 ثانية",
        en: "Slide-over Apple Bag Drawer with free-shipping progress bar, promo codes & 30s checkout",
      },
      {
        ar: "قاعدة بيانات المنتجات والمخزون التلقائي لكل مقاس + لوحة تحكم التاجر /admin",
        en: "5-table inventory DB with atomic stock decrement & full /admin merchant dashboard",
      },
      {
        ar: "ربط بوابات الدفع (Paymob / Stripe / Tabby) + أمان 6 طبقات + Meta Pixel وCAPI وGA4",
        en: "Payment gateways (Paymob/Stripe/Tabby), 6-layer security & Meta Pixel/CAPI + GA4",
      },
    ],
    faqs: [
      {
        question: {
          ar: "كم متوسط سعر بيع المتجر الإلكتروني في مصر والخليج بعد إتمام الكورس؟",
          en: "What is the average price to sell a custom store in Egypt & GCC?",
        },
        answer: {
          ar: "في مصر يتراوح سعر المتجر المخصص بين 15,000 و45,000 جنيه مصري (بالإضافة لـ 3,000–8,000 ج.م شهرياً للصيانة والسيو)، وفي السعودية والإمارات بين 3,500 و12,000 ريال/درهم حسب الباقة وبوابات الدفع ولوحة التاجر.",
          en: "In Egypt custom stores sell for 15,000–45,000 EGP (+ 3,000–8,000 EGP/mo retainer), and in KSA/UAE for 3,500–12,000 SAR/AED depending on scope.",
        },
      },
      {
        question: {
          ar: "هل يمكن تجربة المتجر الحيّ الذي يُبنى خلال الكورس؟",
          en: "Can I preview the live fashion store built in this course?",
        },
        answer: {
          ar: "نعم، متجر «دار أورا للأزياء» متاح للتجربة الحية الآن على ahmedelgarhy.com/stores/demo/fashion في الوضعين النهاري والليلي مع السلة التفاعلية وكود الخصم التجريبي ELGARHY10.",
          en: "Yes, Aura Atelier is live at ahmedelgarhy.com/stores/demo/fashion with Light/Dark modes, interactive Bag Drawer, and promo code ELGARHY10.",
        },
      },
      {
        question: {
          ar: "كيف يحمي الكورس المتجر من التلاعب في الأسعار واختراق الطلبات؟",
          en: "How does the course prevent price tampering and data leaks?",
        },
        answer: {
          ar: "تخصص الحلقة 5 بالكامل لحساب الأسعار والخصومات على السيرفر فقط، التحقق من توقيع Webhook الرقمي لبوابات الدفع، وتطبيق 6 طبقات أمان Zero-Trust ومراجعة اختراق بالذكاء الاصطناعي.",
          en: "Episode 5 covers server-side price calculation, HMAC webhook verification, 6-layer Zero-Trust security, and AI Security Audit.",
        },
      },
      {
        question: {
          ar: "هل جميع الحلقات الـ 6 والبرومبتات مجانية بالكامل؟",
          en: "Are all 6 episodes and prompts 100% free?",
        },
        answer: {
          ar: "نعم، الكورس بالكامل بحلقاته الـ 6 وخزنة البرومبتات الجاهزة للنسخ مفتوح مجاناً 100% على الموقع وتطبيقات iOS وAndroid وHuawei.",
          en: "Yes, all 6 episodes and the full copy-ready prompt vault are 100% free on Web, iOS, Android, and Huawei.",
        },
      },
    ],
    lessons: [
      {
        id: "ec-ep-01",
        slug: "ecommerce-income-and-apple-setup",
        access: "web_free",
        durationMinutes: 4,
        videoUrl: "https://media.ahmedelgarhy.com/courses/turnkey-ecommerce-stores/ep1.mp4",
        videoPoster: "https://media.ahmedelgarhy.com/courses/turnkey-ecommerce-stores/ep1-poster.jpg",
        episodeLabel: { ar: "الحلقة الأولى (4:04)", en: "Episode 1 (4:04)" },
        title: {
          ar: "لماذا المتاجر الإلكترونية هي أعلى مهارة ربحاً (الأسعار والأرباح) + التأسيس بمستوى أبل",
          en: "Why E-Commerce Pays Most (Egypt & GCC Pricing) + Apple-Grade Architecture",
        },
        summary: {
          ar: "أرقام السوق الحقيقية لبيع المتاجر في مصر والخليج (15–45 ألف ج.م | 3.5–12 ألف ريال)، جولة في المتجر الحيّ «دار أورا»، وبرومبت التأسيس المعماري بـ Next.js و4 عملات.",
          en: "Real Egypt & GCC store pricing, live tour of Aura Atelier, and the 5-part Next.js Apple-Minimal store architecture prompt with 4 currencies.",
        },
        outcome: {
          ar: "تأسيس متجر عربي RTL سريع (< 1 ثانية) بهوية أبل وهيدر احترافي بـ 4 عملات.",
          en: "A sub-1s Arabic RTL Apple-minimal store foundation with 4-currency header.",
        },
        chapters: [
          { time: "00:00", label: { ar: "متوسط أسعار وأرباح بيع المتاجر في مصر والخليج", en: "Egypt & GCC store market pricing" } },
          { time: "00:58", label: { ar: "جولة في متجر دار أورا الحيّ (/stores/demo/fashion)", en: "Live Aura Atelier tour" } },
          { time: "02:30", label: { ar: "برومبت التأسيس المعماري من 5 عناصر", en: "5-part store architecture prompt" } },
        ],
        setupChecklist: [
          { ar: "تصفّح المتجر الحيّ على موبايلك: https://ahmedelgarhy.com/stores/demo/fashion", en: "Preview live store: https://ahmedelgarhy.com/stores/demo/fashion" },
          { ar: "انسخ برومبت التأسيس المعماري للمتجر ونفّذه في VS Code", en: "Run the store architecture prompt in VS Code" },
        ],
        tools: FREE_CORE_TOOLS.filter((t) => ["vscode", "kilo-code", "openrouter", "google-ai-studio"].includes(t.id)),
        prompts: [
          {
            id: "ec-ep1-architecture-prompt",
            title: { ar: "برومبت الحلقة 1: تأسيس متجر ملابس بمستوى Apple Store (4 عملات + نهاري وليلي)", en: "Episode 1 Prompt: Apple-Grade E-Commerce Store Foundation" },
            targetTool: "VS Code + Cline / Kilo Code / Antigravity",
            usageNote: { ar: "يبني هيكل المتجر والهيدر وقائمة العملات المخصصة وهيكل بيانات المنتجات.", en: "Scaffolds the store, custom 4-currency popover, Light/Dark themes & product schema." },
            promptText: `Build a luxury Arabic RTL fashion e-commerce store ("دار أورا للأزياء — AURA ATELIER") in Next.js App Router + Tailwind CSS + TypeScript.
Strict Apple Minimal Design:
- ZERO AI gradients or neon washes.
- Light Mode: #FFFFFF canvas, #F5F5F7 cards, #1D1D1F text. Dark Mode: #000000 canvas, #111113/#1C1C1E cards, #F5F5F7 text.
- Sticky minimal header: Brand logo, Department links, Instant search toggle, Custom 4-Currency popover button (EGP, SAR, AED, USD — no native <select> arrows), Light/Dark toggle, Wishlist badge, and Shopping Bag button.
- Product data model: id, sku, department, title, subtitle, description, fabric, care, priceUsd, compareAtUsd, badge, 8K studio image, colors[], sizes[].`,
          },
        ],
      },
      {
        id: "ec-ep-02",
        slug: "auto-hero-departments-quickview",
        access: "web_free",
        durationMinutes: 3,
        videoUrl: "https://media.ahmedelgarhy.com/courses/turnkey-ecommerce-stores/ep2.mp4",
        videoPoster: "https://media.ahmedelgarhy.com/courses/turnkey-ecommerce-stores/ep2-poster.jpg",
        episodeLabel: { ar: "الحلقة الثانية (3:13)", en: "Episode 2 (3:13)" },
        title: {
          ar: "هندسة عرض المنتجات والتجربة البيعية (الهيرو التلقائي + بطاقات 8K + Quick View + الموبايل)",
          en: "Auto-Playing Hero, 8K Feature Cards, Quick View & 60fps Mobile UX",
        },
        summary: {
          ar: "بناء الهيرو المتحرك تلقائياً، 4 بطاقات مميزات مصوّرة 8K، تقسيم الأقسام، شريط الإضافة السريعة بالمقاس، نافذة المعاينة السريعة بدليل المقاسات، والنافبار الزجاجي 60fps.",
          en: "Auto-playing editorial hero, 4 photo-backed 8K feature cards, visual department bento, 1-tap Quick-Add size bar, Quick View with size guide, and 60fps glass navbar.",
        },
        outcome: {
          ar: "تجربة تسوق احترافية عالية التحويل بتباين مثالي في النهاري والليلي على الموبايل.",
          en: "A high-converting mobile-first shopping experience verified in Light & Dark modes.",
        },
        chapters: [
          { time: "00:00", label: { ar: "الهيرو التلقائي + 4 بطاقات مميزات 8K", en: "Auto-hero & 8K feature cards" } },
          { time: "00:46", label: { ar: "تقسيم الأقسام المصوّرة والفلترة والترتيب", en: "Departments & instant filtering" } },
          { time: "01:30", label: { ar: "الإضافة السريعة بالمقاس + Quick View + دليل المقاسات", en: "Quick-Add, Quick View & size guide" } },
        ],
        setupChecklist: [
          { ar: "افحص شريط المقاسات السريع في النهاري والليلي للتأكد من وضوح التباين 100%", en: "Verify Quick-Add bar contrast in both Light and Dark modes" },
        ],
        tools: FREE_CORE_TOOLS.filter((t) => ["vscode", "openrouter"].includes(t.id)),
        prompts: [
          {
            id: "ec-ep2-ux-prompt",
            title: { ar: "برومبت الحلقة 2: الهيرو التلقائي + بطاقات 8K + Quick View + النافبار الزجاجي", en: "Episode 2 Prompt: Auto-Hero + 8K Features + Quick View + Glass Nav" },
            targetTool: "VS Code + Cline / Kilo Code / Antigravity",
            usageNote: { ar: "يضيف جميع عناصر العرض التفاعلي والتنقل السلس في المتجر.", en: "Adds auto-hero, 8K cards, department grid, Quick View & 60fps mobile navbar." },
            promptText: `Add luxury storefront merchandising UX:
1. Auto-playing Editorial Hero (5.5s cross-fade, Play/Pause, Prev/Next, progress bars, clean dark legibility scrim, Shop + Quick View CTAs).
2. 4 photo-backed 8K feature cards (2x2 mobile, 4x1 desktop) with zero text truncation: 48h Express Delivery, 14-Day Free Exchange, Certified Natural Fabrics, Encrypted Checkout.
3. 4 visual Department cards scrolling smoothly to filter the catalog + custom Sort popover.
4. Product cards with color swatches, 1-tap Quick-Add Size Bar (crisp contrast in both Light and Dark modes), and a Quick View modal with fabric/care specs + Arabic Size Guide table.
5. 60fps Curved-Notch Frosted Glass Mobile Bottom Navbar (Home, Departments, Store, Wishlist, Bag).`,
          },
        ],
      },
      {
        id: "ec-ep-03",
        slug: "apple-bag-and-express-checkout",
        access: "web_free",
        durationMinutes: 3,
        videoUrl: "https://media.ahmedelgarhy.com/courses/turnkey-ecommerce-stores/ep3.mp4",
        videoPoster: "https://media.ahmedelgarhy.com/courses/turnkey-ecommerce-stores/ep3-poster.jpg",
        episodeLabel: { ar: "الحلقة الثالثة (3:08)", en: "Episode 3 (3:08)" },
        title: {
          ar: "سلة المشتريات الذكية ومضاعفة قيمة الطلب (Apple Bag + الشحن المجاني + أكواد الخصم + واتساب)",
          en: "Slide-Over Apple Bag, Free Shipping Bar, Promo Codes & 30s Checkout",
        },
        summary: {
          ar: "بناء درج السلة المنزلق مع شريط تقدم الشحن المجاني لرفع قيمة الفاتورة 30%، كود الخصم الفوري ELGARHY10، إتمام الطلب في 4 حقول فقط بدون تسجيل إجباري، وتأكيد واتساب فوري.",
          en: "Slide-over Bag Drawer with interactive free-shipping progress bar (+30% AOV), promo code ELGARHY10, 4-field guest Express Checkout, and instant WhatsApp order confirmation.",
        },
        outcome: {
          ar: "تجربة سلة ودفع سريعة تقلل هجر السلة وتضاعف متوسط قيمة الطلب.",
          en: "Frictionless checkout drawer engineered to maximize conversion and AOV.",
        },
        chapters: [
          { time: "00:00", label: { ar: "شريط الشحن المجاني ومضاعفة قيمة الطلب", en: "Free shipping bar & AOV lift" } },
          { time: "01:30", label: { ar: "أكواد الخصم وExpress Checkout في 30 ثانية", en: "Promo codes & 30s checkout" } },
        ],
        setupChecklist: [
          { ar: "جرّب كود الخصم ELGARHY10 داخل السلة وتحقق من تحديث الإجمالي بالعملات الـ 4", en: "Test ELGARHY10 promo code across all 4 currencies" },
        ],
        tools: FREE_CORE_TOOLS.filter((t) => ["vscode", "openrouter"].includes(t.id)),
        prompts: [
          {
            id: "ec-ep3-bag-prompt",
            title: { ar: "برومبت الحلقة 3: سلة المشتريات الذكية وExpress Checkout وواتساب", en: "Episode 3 Prompt: Slide-Over Apple Bag & Express Checkout" },
            targetTool: "VS Code + Cline / Kilo Code / Antigravity",
            usageNote: { ar: "يبني السلة الجانبية بالكامل مع شريط الشحن المجاني وأكواد الخصم وتأكيد واتساب.", en: "Builds the complete Bag Drawer, shipping bar, promo engine & WhatsApp confirmation." },
            promptText: `Build a Slide-Over Apple Shopping Bag Drawer supporting Light & Dark modes:
1. Live Free Shipping progress bar showing exact remaining amount and percentage in the selected currency.
2. Cart item rows with photo, color/size badges, +/- quantity, and remove button.
3. Promo code box validating "ELGARHY10" for instant 10% discount with live subtotal/discount/shipping/total calculation.
4. In-drawer 4-field Express Checkout (Name, Phone/WhatsApp, City/Address, Payment: COD / Card & Apple Pay / Installments).
5. Order confirmation view generating a unique #AURA-XXXX reference ID with a pre-filled 1-click WhatsApp confirmation link.`,
          },
        ],
      },
      {
        id: "ec-ep-04",
        slug: "inventory-database-and-merchant-admin",
        access: "web_free",
        durationMinutes: 4,
        videoUrl: "https://media.ahmedelgarhy.com/courses/turnkey-ecommerce-stores/ep4.mp4",
        videoPoster: "https://media.ahmedelgarhy.com/courses/turnkey-ecommerce-stores/ep4-poster.jpg",
        episodeLabel: { ar: "الحلقة الرابعة (3:33)", en: "Episode 4 (3:33)" },
        title: {
          ar: "قاعدة بيانات المنتجات والمخزون والطلبات + لوحة تحكم التاجر (/admin)",
          en: "5-Table Inventory Database, Atomic Stock Decrement & Merchant /admin",
        },
        summary: {
          ar: "هيكلة 5 جداول أساسية في Firestore أو Supabase، تطبيق الخصم التلقائي الفوري من المخزون لكل مقاس (Atomic Transaction)، وبناء لوحة تحكم التاجر من 4 شاشات لإدارة المبيعات والطلبات والمنتجات والكوبونات.",
          en: "Design 5 core tables in Firestore/Supabase, implement atomic per-size stock decrement, and build a 4-tab /admin Merchant Dashboard for analytics, orders, catalog, and coupons.",
        },
        outcome: {
          ar: "متجر تجاري حيّ بمخزون لحظي ولوحة تحكم تاجر جاهزة للتسليم للعملاء.",
          en: "A real-time inventory-backed store with a complete merchant admin dashboard.",
        },
        chapters: [
          { time: "00:00", label: { ar: "الـ 5 جداول الأساسية لقاعدة بيانات المتجر", en: "5 core e-commerce tables" } },
          { time: "01:08", label: { ar: "الخصم التلقائي من المخزون (Atomic Stock Decrement)", en: "Atomic stock decrement" } },
          { time: "01:54", label: { ar: "بناء لوحة تحكم التاجر /admin (4 شاشات)", en: "4-tab /admin merchant dashboard" } },
        ],
        setupChecklist: [
          { ar: "اختبر شراء آخر قطعة من مقاس معين وتأكد من تحوله إلى «غير متوفر» تلقائياً", en: "Verify last-unit purchase marks the size out of stock atomically" },
        ],
        tools: FREE_CORE_TOOLS.filter((t) => ["vscode", "openrouter", "gemini-cli"].includes(t.id)),
        prompts: [
          {
            id: "ec-ep4-db-merchant-prompt",
            title: { ar: "برومبت الحلقة 4: قاعدة بيانات المتجر (5 جداول) + المخزون التلقائي + لوحة التاجر", en: "Episode 4 Prompt: 5-Table DB + Atomic Inventory + /admin Merchant Panel" },
            targetTool: "VS Code + Cline / Kilo Code / Antigravity",
            usageNote: { ar: "ينشئ قاعدة البيانات والخصم التلقائي للمخزون ولوحة تحكم التاجر الكاملة.", en: "Wires Firestore/Supabase, atomic stock transactions & /admin dashboard." },
            promptText: `Connect this e-commerce store to Firebase Firestore (or Supabase) via .env.local with 5 collections:
1. products (title, department, images, priceUsd, compareAtUsd, colors, stockBySize: Record<string, number>, active)
2. orders (orderId, customer, items, couponCode, paymentMethod, total, status: 'new'|'processing'|'shipped'|'delivered'|'cancelled', createdAt)
3. coupons (code, percentOff, expiresAt, active)
4. customers (uid, name, phone, city, orderCount)
5. store_settings (freeShippingThresholdUsd, shippingRatesByCity)
Use an Atomic Transaction on order creation to verify and decrement stockBySize[size] safely.
Build an Arabic RTL Merchant Dashboard at /admin with 4 views: Sales & Low-Stock KPIs, Orders Manager (status switcher + invoice print + WhatsApp CTA), Products & Stock Editor, and Coupons & Shipping Settings.`,
          },
        ],
      },
      {
        id: "ec-ep-05",
        slug: "payment-gateways-and-six-layer-security",
        access: "web_free",
        durationMinutes: 4,
        videoUrl: "https://media.ahmedelgarhy.com/courses/turnkey-ecommerce-stores/ep5.mp4",
        videoPoster: "https://media.ahmedelgarhy.com/courses/turnkey-ecommerce-stores/ep5-poster.jpg",
        episodeLabel: { ar: "الحلقة الخامسة (3:27)", en: "Episode 5 (3:27)" },
        title: {
          ar: "ربط بوابات الدفع الإلكتروني وتأمين المتجر بـ 6 طبقات ضد الاختراق والتلاعب",
          en: "Egypt & GCC Payment Gateways + 6-Layer Zero-Trust Store Security",
        },
        summary: {
          ar: "ربط Paymob وFawry وMoyasar وTap وStripe وApple Pay وتابي وتمارا بأمان، حساب الأسعار على السيرفر فقط، التحقق من توقيع Webhook الرقمي، وتأمين المتجر بـ 6 طبقات حماية ومراجعة أمنية بالـ AI.",
          en: "Integrate Paymob, Fawry, Moyasar, Tap, Stripe, Apple Pay & Tabby/Tamara with server-side pricing, HMAC webhook verification, 6-layer Zero-Trust rules, and AI Security Audit.",
        },
        outcome: {
          ar: "متجر إلكتروني محصّن 100% ضد التلاعب بالأسعار وبوتات الطلبات الوهمية وتسريب البيانات.",
          en: "A tamper-proof, enterprise-secured e-commerce backend ready for real transactions.",
        },
        chapters: [
          { time: "00:00", label: { ar: "بوابات الدفع في مصر والخليج (Paymob / Tap / Tabby)", en: "Egypt & GCC payment gateways" } },
          { time: "00:44", label: { ar: "حساب الأسعار على السيرفر + التحقق من HMAC Webhook", en: "Server-side pricing & HMAC webhooks" } },
          { time: "01:44", label: { ar: "خطة الأمان من 6 طبقات + AI Security Audit", en: "6-layer security & AI audit" } },
        ],
        setupChecklist: [
          { ar: "تأكد أن السيرفر يحسب السعر الإجمالي من قاعدة البيانات ولا يثق أبداً بسعر المتصفح", en: "Verify server computes prices strictly from DB" },
          { ar: "شغّل مراجعة الأمان AI Security Audit في شات جديد قبل ربط الدفع الحقيقي", en: "Run AI Security Audit before enabling live payments" },
        ],
        tools: FREE_CORE_TOOLS.filter((t) => ["vscode", "openrouter", "gemini-cli"].includes(t.id)),
        prompts: [
          {
            id: "ec-ep5-payments-security-prompt",
            title: { ar: "برومبت الحلقة 5: بوابات الدفع الآمنة (Server Pricing) + الـ 6 طبقات الأمنية", en: "Episode 5 Prompt: Server-Side Checkout + HMAC Webhook + 6-Layer Security" },
            targetTool: "VS Code + Cline / Kilo Code / Antigravity",
            usageNote: { ar: "يمنع التلاعب في الأسعار ويحصّن قاعدة البيانات ونماذج الطلبات بالكامل.", en: "Secures payments, webhooks, Zero-Trust DB rules, rate limiting & headers." },
            promptText: `Implement secure server-side payment checkout and 6-layer e-commerce security:
1. Create POST /api/checkout accepting ONLY { items: [{ productId, size, qty }], couponCode, customer }. Fetch official prices from DB on the server, compute total/discount/shipping server-side, and create the Paymob/Stripe/Tap session using secret keys in .env.local only.
2. Create POST /api/webhooks/payment verifying the gateway HMAC signature BEFORE marking an order as "paid".
3. Enforce Zero-Trust Firestore Rules / Supabase RLS: products public read / admin write; orders validated create, read only by admin or owning user, update/delete admin-only.
4. Add Honeypot + IP Rate Limiting on checkout & coupon endpoints to block fake-order bots.
5. Add Next.js Security Headers (poweredByHeader: false, HSTS, X-Frame-Options, nosniff, Referrer-Policy) and run a full AI Security Audit.`,
          },
        ],
      },
      {
        id: "ec-ep-06",
        slug: "pixel-capi-seo-and-client-pricing",
        access: "web_free",
        durationMinutes: 4,
        videoUrl: "https://media.ahmedelgarhy.com/courses/turnkey-ecommerce-stores/ep6.mp4",
        videoPoster: "https://media.ahmedelgarhy.com/courses/turnkey-ecommerce-stores/ep6-poster.jpg",
        episodeLabel: { ar: "الحلقة السادسة والختامية (3:28)", en: "Episode 6 Finale (3:28)" },
        title: {
          ar: "ربط التتبع والإعلانات (Pixel + CAPI + GA4) + سيو المنتجات + خطة البيع والتسعير",
          en: "Meta Pixel + CAPI + GA4, Product SEO/GEO & 3-Tier Client Sales Plan",
        },
        summary: {
          ar: "ربط أحداث التجارة الإلكترونية الـ 4 (ViewContent / AddToCart / InitiateCheckout / Purchase) عبر المتصفح والسيرفر، إضافة Product JSON-LD وllms.txt، وخطة الـ 3 باقات لبيع المتاجر للبراندات في مصر والخليج.",
          en: "Wire all 4 e-commerce events across Pixel, CAPI & GA4, add Product JSON-LD & llms.txt, and pitch 3 profitable store packages to Egypt & GCC brands.",
        },
        outcome: {
          ar: "متجر جاهز للإعلانات الممولة والسيو + خطة تسعير وبيع عملية لبدء دخلك فوراً.",
          en: "An ad-ready, AI-indexed store plus a proven 3-tier agency sales blueprint.",
        },
        chapters: [
          { time: "00:00", label: { ar: "ربط Meta Pixel + Server CAPI + GA4 + TikTok", en: "Meta Pixel, CAPI & GA4 events" } },
          { time: "00:54", label: { ar: "سيو المنتجات (Product Schema + GEO/AEO + llms.txt)", en: "Product JSON-LD & GEO/AEO" } },
          { time: "01:38", label: { ar: "الباقات الـ 3 لتسعير وبيع المتاجر للعملاء", en: "3-tier client pricing & outreach" } },
        ],
        setupChecklist: [
          { ar: "تحقق من وصول أحداث ViewContent وAddToCart وPurchase في Meta Events Manager", en: "Verify ViewContent, AddToCart & Purchase in Meta Events Manager" },
          { ar: "جهّز 3 متاجر تجريبية حية (ملابس، عطور، إلكترونيات) لعرضها على البراندات", en: "Prepare 3 live demo stores to pitch Instagram & TikTok brands" },
        ],
        tools: FREE_CORE_TOOLS.filter((t) => ["vscode", "gemini-cli"].includes(t.id)),
        prompts: [
          {
            id: "ec-ep6-tracking-seo-prompt",
            title: { ar: "برومبت الحلقة 6: التتبع الإعلاني (Pixel + CAPI + GA4) + سيو المنتجات (Product Schema)", en: "Episode 6 Prompt: Deduplicated Pixel/CAPI/GA4 + Product JSON-LD & llms.txt" },
            targetTool: "VS Code + Cline / Kilo Code / Antigravity",
            usageNote: { ar: "يربط أحداث الإعلانات الممولة بدقة ويهيّئ منتجات المتجر للظهور في جوجل وChatGPT.", en: "Wires ad conversion tracking and Product SEO/GEO/AEO schemas." },
            promptText: `Add production e-commerce conversion tracking and modern Product SEO/GEO/AEO:
1. Fire ViewContent, AddToCart, InitiateCheckout, and Purchase events with matching event_id across Meta Pixel (browser), Meta Conversions API (server route /api/meta-capi), GA4, and TikTok Pixel.
2. Embed valid JSON-LD Product & Offer schema (price, currency, availability, image, SKU) for every product.
3. Configure dynamic sitemap.xml, robots.txt (welcoming Googlebot, GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot; blocking /admin and /api), and public/llms.txt listing all store departments, flagship products, and direct checkout links.`,
          },
        ],
      },
    ],
  },
  {
    slug: "ai-games-mobile-apps",
    categoryId: "web-ecommerce",
    iconSrc: "/brand/hero-icons/design.png",
    relatedServiceSlug: "mobile-apps",
    relatedServiceLabel: {
      ar: "خدمة برمجة تطبيقات الموبايل",
      en: "Mobile App Development",
    },
    title: {
      ar: "كورس تطوير الألعاب وتطبيقات Android و iOS عبر Capacitor",
      en: "AI Games & Native Android/iOS Apps with Capacitor Course",
    },
    shortTitle: {
      ar: "الألعاب وتطبيقات الموبايل",
      en: "Games & Mobile Apps",
    },
    seoTitle: {
      ar: "كورس صناعة الألعاب وبرمجة تطبيقات Android و iOS بالذكاء الاصطناعي | أحمد الجارحي",
      en: "AI Game Development & Capacitor Mobile Apps Course | Ahmed Elgarhy",
    },
    summary: {
      ar: "من برمجة أول لعبة ويب وموبايل ثلاثية الأبعاد إلى تحويل موقعك لتطبيق حقيقي بـ Capacitor مع Widgets وإعلانات AdMob واشتراك $0.99.",
      en: "Go from a playable HTML5/Three.js game to a native iOS & Android app with Capacitor, widgets, safe AdMob & $0.99 subscriptions.",
    },
    metaDescription: {
      ar: "تعلم صناعة الألعاب وبرمجة تطبيقات Android و iOS باستخدام الذكاء الاصطناعي وCapacitor 8، مع إعداد ويدجت الشاشة الرئيسية واجتياز مراجعة Apple Guideline 4.2 وربط AdMob وRevenueCat.",
      en: "Learn to build playable games and package native Android & iOS apps using Capacitor 8, home-screen widgets, policy-safe AdMob, and RevenueCat in-app subscriptions.",
    },
    keywords: [
      "كورس برمجة تطبيقات بالذكاء الاصطناعي",
      "شرح Capacitor بالعربي",
      "صناعة العاب بالذكاء الاصطناعي مجانا",
      "نشر تطبيق في App Store و Google Play",
      "تفعيل اشتراك شهري RevenueCat",
    ],
    level: { ar: "مبتدئ إلى متقدم", en: "Beginner to Pro" },
    totalDurationIso: "PT1H20M",
    totalDurationLabel: { ar: "ساعة و20 دقيقة", en: "1h 20m" },
    accessBadge: {
      ar: "الحلقة الأولى مفتوحة · الباقي داخل التطبيق",
      en: "Episode 1 Open · Full Track in App",
    },
    toolsHighlight: ["HTML5 / Three.js", "Capacitor 8", "WidgetKit", "RevenueCat"],
    aeoDirectAnswer: {
      ar: "يوضح كورس تطوير الألعاب وتطبيقات الموبايل من أحمد الجارحي كيفية بناء لعبة قابلة للعب على الويب والهاتف ثم تغليف أي مشروع ويب وتحويله إلى تطبيق Android و iOS حقيقي باستخدام Capacitor 8، مع إضافة ويدجت الشاشة الرئيسية والإشعارات وقواعد القبول في المتاجر الرسمية وتفعيل الربح الآمن عبر AdMob واشتراك شهري بقيمة 0.99 دولار.",
      en: "This course takes you from building a playable web/mobile game to wrapping web platforms into native Android & iOS apps with Capacitor 8—complete with home widgets, push notifications, App Store Guideline 4.2 readiness, safe AdMob placements, and $0.99/mo RevenueCat subscriptions.",
    },
    geoFacts: [
      {
        label: { ar: "المنصات المدعومة", en: "Platforms" },
        value: { ar: "App Store · Google Play · AppGallery", en: "App Store · Google Play · AppGallery" },
      },
      {
        label: { ar: "التقنية الأساسية", en: "Core Stack" },
        value: { ar: "Capacitor 8 + HTML5 / Three.js", en: "Capacitor 8 + HTML5 / Three.js" },
      },
      {
        label: { ar: "نماذج الربح", en: "Monetization" },
        value: { ar: "AdMob آمن + اشتراك $0.99 شهرياً", en: "Policy-safe AdMob + $0.99/mo VIP" },
      },
      {
        label: { ar: "معيار القبول", en: "Compliance" },
        value: { ar: "جاهزية Apple Guideline 4.2", en: "Apple Guideline 4.2 Ready" },
      },
    ],
    teaches: [
      {
        ar: "برمجة لعبة خفيفة متجاوبة باللمس على المتصفح والهاتف",
        en: "Building touch-responsive lightweight 2D/3D web games",
      },
      {
        ar: "إعداد Capacitor 8 والتمييز البرمجي بين زائر الويب ومستخدم التطبيق",
        en: "Configuring Capacitor 8 & native-only feature gates",
      },
      {
        ar: "تصميم ويدجت الشاشة الرئيسية لـ iOS WidgetKit وAndroid Glance",
        en: "Designing iOS WidgetKit & Android Glance home widgets",
      },
      {
        ar: "قواعد AdMob الآمنة وتفعيل اشتراكات StoreKit وGoogle Play Billing",
        en: "Policy-safe AdMob slots & native StoreKit/Play Billing",
      },
    ],
    faqs: [
      {
        question: {
          ar: "هل تقبل Apple وGoogle التطبيقات المبنية بـ Capacitor؟",
          en: "Do Apple and Google approve Capacitor apps?",
        },
        answer: {
          ar: "نعم، بشرط تقديم قيمة أصلية حقيقية للمستخدم تتجاوز عرض صفحات الويب (مثل حفظ التقدم، الإشعارات الفورية، ويدجت الشاشة الرئيسية، والمحتوى الحصري للتطبيق) وذلك لتجاوز شرط الحد الأدنى للوظائف في Apple Guideline 4.2.",
          en: "Yes, provided the app delivers real native utility—such as push notifications, offline/local progress sync, home-screen widgets, and app-exclusive experiences—to pass Apple Guideline 4.2.",
        },
      },
      {
        question: {
          ar: "أين يُسمح بوضع إعلانات AdMob داخل تطبيق كورسات؟",
          en: "Where is it policy-safe to place AdMob ads inside a course app?",
        },
        answer: {
          ar: "يُمنع تماماً وضع إعلانات AdMob فوق مشغّل يوتيوب المضمّن. الموضع الآمن هو في قوائم الكورسات أو صفحة خزنة البرومبتات بعيداً عن مشغل الفيديو، مع إخفائها تلقائياً لمشتركي VIP.",
          en: "Never overlay AdMob ads on embedded YouTube players. Place banners strictly outside players (such as catalog or prompt screens) and hide them automatically for VIP subscribers.",
        },
      },
      {
        question: {
          ar: "هل يمكنني استخدام رابط دفع خارجي لاشتراك $0.99 داخل التطبيق؟",
          en: "Can I use an external web checkout for the $0.99/mo in-app subscription?",
        },
        answer: {
          ar: "للمحتوى الرقمي وإزالة الإعلانات داخل التطبيق، تشترط Apple وGoogle استخدام أنظمة الدفع الأصلية (StoreKit وGoogle Play Billing)، ويمكنك ربطهما بسهولة عبر RevenueCat بعمولة مخفضة 15% للبرامج الصغيرة.",
          en: "For digital unlocks and ad-free tiers inside native apps, Apple and Google require StoreKit and Google Play Billing—easily unified via RevenueCat.",
        },
      },
      {
        question: {
          ar: "هل أحتاج جهاز Mac لنشر التطبيق؟",
          en: "Do I need a Mac to publish?",
        },
        answer: {
          ar: "لتطبيق Android يمكنك البناء والنشر من Windows مباشرة عبر Android Studio، بينما لتطبيق iOS على App Store تحتاج Xcode على جهاز Mac أو خدمة بناء سحابية.",
          en: "Android builds run directly on Windows via Android Studio; iOS App Store builds require macOS/Xcode or a cloud build runner.",
        },
      },
    ],
    lessons: [
      {
        id: "gm-ep-01",
        slug: "playable-2d-3d-game",
        access: "web_free",
        durationMinutes: 18,
        episodeLabel: { ar: "الدرس الافتتاحي", en: "Opening Lesson" },
        title: {
          ar: "برمجة أول لعبة ويب وموبايل قابلة للعب مجاناً",
          en: "Build Your First Playable Web & Mobile Game for Free",
        },
        summary: {
          ar: "إنشاء لعبة سريعة بـ HTML5 / Three.js مع نظام نقاط وتجاوب كامل مع اللمس على الهاتف.",
          en: "Build a responsive touch-enabled HTML5/Three.js game with scoring and audio cues.",
        },
        outcome: {
          ar: "لعبة شغالة قابلة للمشاركة والتطوير إلى تطبيق متاجر.",
          en: "A playable live game ready to package as a mobile app.",
        },
        chapters: [
          { time: "00:00", label: { ar: "ميكانيكا اللعبة الأساسية (Core Loop)", en: "Core game loop design" } },
          { time: "10:15", label: { ar: "ضبط اللمس ومعدل الإطارات على الموبايل", en: "Mobile touch controls & FPS polish" } },
        ],
        setupChecklist: [
          { ar: "اختبار استجابة اللمس وسرعة اللعبة على شاشة الهاتف", en: "Verify smooth touch response on mobile" },
        ],
        tools: FREE_CORE_TOOLS.filter((t) => ["vscode", "kilo-code", "openrouter"].includes(t.id)),
        prompts: [
          {
            id: "gm-starter-prompt",
            title: { ar: "برومبت بناء لعبة أركيد خفيفة متجاوبة", en: "Lightweight Arcade Web Game Prompt" },
            targetTool: "VS Code + Kilo Code",
            usageNote: { ar: "يولّد لعبة سريعة تعمل داخل متصفح الهاتف والكمبيوتر في ملف واحد.", en: "Creates a smooth single-file responsive game." },
            promptText: `Build a polished mobile-first HTML5 Canvas arcade game with crisp Royal Navy (#071F49) and brushed platinum (#C8D4E6) visuals, zero gold, smooth 60fps requestAnimationFrame loop, touch + keyboard controls, score tracking with localStorage best score, and clean start/restart overlays.`,
          },
        ],
      },
      {
        id: "gm-ep-02",
        slug: "capacitor-packaging",
        access: "app_free",
        durationMinutes: 20,
        episodeLabel: { ar: "درس عملي", en: "Hands-On Lesson" },
        title: {
          ar: "تحويل أي موقع إلى تطبيق Android و iOS عبر Capacitor 8",
          en: "Package Any Web App into Android & iOS with Capacitor 8",
        },
        summary: {
          ar: "ضبط ملف الإعدادات، أيقونات التطبيق، شاشة البداية، واكتشاف بيئة التطبيق الأصلي.",
          en: "Configure Capacitor, splash screens, app icons & native runtime detection.",
        },
        outcome: {
          ar: "مشروع تطبيق جاهز للفتح في Android Studio وXcode.",
          en: "A native-ready Android Studio & Xcode workspace.",
        },
        chapters: [],
        setupChecklist: [],
        tools: [],
        prompts: [],
      },
      {
        id: "gm-ep-03",
        slug: "widgets-and-push",
        access: "app_free",
        durationMinutes: 20,
        episodeLabel: { ar: "درس عملي", en: "Hands-On Lesson" },
        title: {
          ar: "بناء ويدجت الشاشة الرئيسية والإشعارات الفورية لتثبيت المستخدمين",
          en: "Home Screen Widgets & Push Notifications Architecture",
        },
        summary: {
          ar: "عرض برومبت اليوم ونسبة التقدم مباشرة على شاشة الهاتف لرفع عودة المستخدمين يومياً.",
          en: "Surface daily prompts & progress bars on user home screens to boost retention.",
        },
        outcome: {
          ar: "هيكل ويدجت وإشعارات جاهز للربط مع Firebase Cloud Messaging.",
          en: "Retention-focused widget & push blueprint.",
        },
        chapters: [],
        setupChecklist: [],
        tools: [],
        prompts: [],
      },
      {
        id: "gm-ep-04",
        slug: "store-approval-vip",
        access: "vip_exclusive",
        durationMinutes: 22,
        episodeLabel: { ar: "ماستر كلاس VIP", en: "VIP Masterclass" },
        title: {
          ar: "قبول المتاجر وتفعيل إعلانات AdMob الآمنة واشتراك VIP بـ $0.99",
          en: "Store Approval, Safe AdMob & RevenueCat $0.99 Subscriptions",
        },
        summary: {
          ar: "اجتياز مراجعة Apple وGoogle من أول مرة وبناء دخل اشتراكات متكرر داخل تطبيقك.",
          en: "Pass review smoothly and monetize ethically with native billing & compliant ads.",
        },
        outcome: {
          ar: "خطة نشر وربح قانونية وآمنة 100%.",
          en: "Compliant publishing & monetization playbook.",
        },
        chapters: [],
        setupChecklist: [],
        tools: [],
        prompts: [],
      },
    ],
  },
  {
    slug: "media-buying-performance",
    categoryId: "marketing-tracking",
    iconSrc: "/brand/hero-icons/media-buying.png",
    relatedServiceSlug: "media-buying",
    relatedServiceLabel: {
      ar: "خدمة الميديا باينج وإدارة الحملات",
      en: "Media Buying Service",
    },
    title: {
      ar: "كورس الميديا باينج وإدارة الإعلانات الممولة في مصر والخليج",
      en: "Performance Media Buying Course for Egypt & GCC Markets",
    },
    shortTitle: {
      ar: "الميديا باينج والإعلانات",
      en: "Media Buying & Paid Ads",
    },
    seoTitle: {
      ar: "كورس ميديا باينج (Media Buying) في مصر والسعودية والإمارات | أحمد الجارحي",
      en: "Media Buying Course — Egypt, KSA, UAE, Qatar & Kuwait | Ahmed Elgarhy",
    },
    summary: {
      ar: "منهج تنفيذي مبني على 15 عاماً من الخبرة لإدارة ميزانيات Meta وGoogle وTikTok وSnapchat وتحقيق أعلى عائد إعلاني (ROAS).",
      en: "Executive media buying playbook built on 15 years of experience scaling Meta, Google, TikTok & Snapchat budgets.",
    },
    metaDescription: {
      ar: "تعلم الميديا باينج (Media Buying) الاحترافي للسوق المصري والخليجي: اقتصاديات القمع التسويقي، هيكلة الحملات على ميتا وجوجل وتيك توك وسناب شات، اختبار الكرياتيف، والتوسع بالميزانيات.",
      en: "Master performance media buying for Egypt, Saudi Arabia, UAE, Qatar & Kuwait: unit economics, campaign structure, creative testing, retargeting & profitable scaling.",
    },
    keywords: [
      "كورس ميديا باينج",
      "تعلم Media Buying بالعربي",
      "إعلانات فيسبوك مصر والخليج",
      "خبير ميديا باينج أحمد الجارحي",
      "تحسين ROAS وتقليل تكلفة العميل",
    ],
    level: { ar: "جميع المستويات", en: "All Levels" },
    totalDurationIso: "PT1H18M",
    totalDurationLabel: { ar: "ساعة و18 دقيقة", en: "1h 18m" },
    accessBadge: {
      ar: "الحلقة الأولى مفتوحة · الباقي داخل التطبيق",
      en: "Episode 1 Open · Full Track in App",
    },
    toolsHighlight: ["Meta Ads", "Google Ads", "TikTok Ads", "Snapchat Ads"],
    aeoDirectAnswer: {
      ar: "يقدّم كورس الميديا باينج من أحمد الجارحي خلاصة خبرة عملية تمتد لـ 15 عاماً في إدارة الحملات الممولة بأسواق مصر والسعودية والإمارات وقطر والكويت، مع التركيز على حسابات الربحية والعائد على الإنفاق الإعلاني (ROAS)، وهيكلة حملات Meta وGoogle وTikTok وSnapchat، واختبار الإبداعات الإعلانية قبل التوسع بالميزانية.",
      en: "Drawing on 15 years of leadership across Egypt, KSA, UAE, Qatar & Kuwait, Ahmed Elgarhy's Media Buying course teaches funnel economics, ROAS math, structured testing on Meta/Google/TikTok/Snapchat, and disciplined budget scaling.",
    },
    geoFacts: [
      {
        label: { ar: "الأسواق المغطاة", en: "Markets" },
        value: { ar: "مصر والخليج العربي", en: "Egypt & GCC" },
      },
      {
        label: { ar: "المنصات الإعلانية", en: "Ad Platforms" },
        value: { ar: "Meta · Google · TikTok · Snap", en: "Meta · Google · TikTok · Snap" },
      },
      {
        label: { ar: "التركيز الرئيسي", en: "Focus" },
        value: { ar: "CPA وROAS وصافي الربح", en: "CPA, ROAS & Net Profit" },
      },
      {
        label: { ar: "القطاعات التطبيقية", en: "Verticals" },
        value: { ar: "العقارات والمتاجر والخدمات", en: "Real Estate, E-Com & Services" },
      },
    ],
    teaches: [
      {
        ar: "حساب نقطة التعادل وتكلفة الاستحواذ المستهدفة قبل إطلاق أي إعلان",
        en: "Calculating break-even CPA & target ROAS before spending",
      },
      {
        ar: "بناء هيكل حملات نظيف على Meta وGoogle وTikTok وSnapchat",
        en: "Structuring clean acquisition & retargeting campaigns",
      },
      {
        ar: "اختبار الزوايا البيعية والإبداعات الإعلانية بدون هدر الميزانية",
        en: "Disciplined creative angle testing frameworks",
      },
      {
        ar: "استراتيجيات التوسع بالميزانيات الكبرى في العقارات والتجارة الإلكترونية",
        en: "Scaling high-ticket real estate & e-commerce budgets",
      },
    ],
    faqs: [
      {
        question: {
          ar: "هل يناسب الكورس السوق السعودي والإماراتي أم المصري فقط؟",
          en: "Does this course apply to GCC markets as well as Egypt?",
        },
        answer: {
          ar: "نعم، الكورس مصمّم خصيصاً لمقارنة سلوك المشتري وتكاليف النقرة والتحويل في مصر والسعودية والإمارات وقطر والكويت، مع توضيح دور Snapchat وTikTok في الخليج مقارنة بـ Meta.",
          en: "Yes. It addresses buyer behavior and CPM/CPA dynamics across Egypt, KSA, UAE, Qatar & Kuwait, including Snapchat & TikTok strength in GCC.",
        },
      },
      {
        question: {
          ar: "ما الفرق بين التسويق الإلكتروني والميديا باينج؟",
          en: "What is the difference between digital marketing and media buying?",
        },
        answer: {
          ar: "التسويق الإلكتروني يشمل الاستراتيجية الكاملة والمحتوى والسيو وبناء القمع، بينما الميديا باينج (Media Buying) هو التخصص الدقيق في شراء وتوزيع الميزانيات الإعلانية المدفوعة لتحقيق أعلى مبيعات بأقل تكلفة استحواذ.",
          en: "Digital marketing spans strategy, content, SEO, and funnels; media buying focuses specifically on allocating and optimizing paid ad budgets for profitable conversions.",
        },
      },
      {
        question: {
          ar: "هل يشرح الكورس تتبع التحويلات وربط Pixel وCAPI؟",
          en: "Does it cover conversion tracking?",
        },
        answer: {
          ar: "نعم، يشمل قراءة بيانات GA4 وPixel وConversions API لاتخاذ قرارات إيقاف أو زيادة الميزانية بناءً على المبيعات الفعلية وليس النقرات فقط.",
          en: "Yes, tying budget decisions directly to verified conversion events across GA4, Pixel, and CAPI.",
        },
      },
      {
        question: {
          ar: "هل يمكن طلب إدارة حملاتي مباشرة من أحمد الجارحي؟",
          en: "Can I hire Ahmed Elgarhy to manage my campaigns directly?",
        },
        answer: {
          ar: "بالتأكيد، يمكنك زيارة صفحة /services/media-buying للاطلاع على نطاق الخدمة وحجز استشارة تنفيذية مباشرة.",
          en: "Yes, visit /services/media-buying for full campaign management details.",
        },
      },
    ],
    lessons: [
      {
        id: "mb-ep-01",
        slug: "media-buying-economics",
        access: "web_free",
        durationMinutes: 16,
        episodeLabel: { ar: "الدرس الافتتاحي", en: "Opening Lesson" },
        title: {
          ar: "معادلات الربح والـ ROAS قبل صرف أول دولار في الإعلانات",
          en: "Media Buying Unit Economics & ROAS Math",
        },
        summary: {
          ar: "تعلم حساب هامش الربح وتكلفة الاستحواذ المسموح بها (Max CPA) حتى لا تخسر مع زيادة الإنفاق.",
          en: "Know your exact break-even CPA and target ROAS before launching campaigns.",
        },
        outcome: {
          ar: "جدول قرار واضح يخبرك متى تُوقف الإعلان ومتى تضاعف ميزانيته.",
          en: "A disciplined scaling and kill-switch formula.",
        },
        chapters: [
          { time: "00:00", label: { ar: "الفرق بين ROAS الوهمي وصافي الربح الفعلي", en: "Vanity ROAS vs real net profit" } },
          { time: "08:40", label: { ar: "تطبيق عملي على منتج في مصر والخليج", en: "Egypt & GCC example breakdown" } },
        ],
        setupChecklist: [
          { ar: "حساب هامش الربح وتكلفة الشحن والمرتجعات لمنتجك", en: "Document margin, shipping & return rate before ads" },
        ],
        tools: [],
        prompts: [
          {
            id: "mb-angle-prompt",
            title: { ar: "برومبت استخراج 10 زوايا إعلانية عالية التحويل", en: "10 High-Converting Ad Angles Prompt" },
            targetTool: "Google AI Studio / OpenRouter :free",
            usageNote: { ar: "اكتب اسم منتجك والبلد المستهدف للحصول على زوايا اختبار جاهزة.", en: "Input product & country for testable ad angles." },
            promptText: `بصفتك خبير ميديا باينج في السوق المصري والخليجي، اقترح 10 زوايا إعلانية مختلفة لمنتج [اسم المنتج] في دولة [مصر/السعودية/الإمارات]. لكل زاوية اكتب: الهوك في أول 3 ثوانٍ، نقطة الألم، الإثبات، والدعوة لاتخاذ إجراء (CTA) مناسبة لمنصة Meta وTikTok وSnapchat.`,
          },
        ],
      },
      {
        id: "mb-ep-02",
        slug: "campaign-architecture",
        access: "app_free",
        durationMinutes: 20,
        episodeLabel: { ar: "درس عملي", en: "Hands-On Lesson" },
        title: {
          ar: "هيكلة حملات Meta وGoogle وTikTok وSnapchat بشكل نظيف",
          en: "Clean Campaign Architecture Across Major Platforms",
        },
        summary: {
          ar: "بناء طبقات الاستكشاف وإعادة الاستهداف وتجنب تشتيت الميزانية في مجموعات إعلانية زائدة.",
          en: "Structure prospecting and retargeting without fragmenting budget.",
        },
        outcome: {
          ar: "هيكل حملات منظم يسرّع مرحلة التعلّم ويخفض تكلفة النتائج.",
          en: "Structured ad accounts that exit learning faster.",
        },
        chapters: [],
        setupChecklist: [],
        tools: [],
        prompts: [],
      },
      {
        id: "mb-ep-03",
        slug: "creative-testing-capi",
        access: "app_free",
        durationMinutes: 20,
        episodeLabel: { ar: "درس عملي", en: "Hands-On Lesson" },
        title: {
          ar: "منهجية اختبار الكرياتيف وإعادة الاستهداف الذكي",
          en: "Creative Testing & Smart Retargeting Workflows",
        },
        summary: {
          ar: "كيف تصنع وتختبر الإعلانات الفائزة وتقرأ مؤشرات الاحتفاظ بالمشاهدة والنقر.",
          en: "Read thumbstop, hold rate & CTR to isolate winning ad creatives.",
        },
        outcome: {
          ar: "إطار أسبوعي ثابت لتحديث الإبداعات الإعلانية دون إرهاق الجمهور.",
          en: "A weekly creative testing cadence.",
        },
        chapters: [],
        setupChecklist: [],
        tools: [],
        prompts: [],
      },
      {
        id: "mb-ep-04",
        slug: "high-budget-scaling",
        access: "vip_exclusive",
        durationMinutes: 22,
        episodeLabel: { ar: "ماستر كلاس VIP", en: "VIP Masterclass" },
        title: {
          ar: "التوسع بالميزانيات الكبرى في العقارات والتجارة الإلكترونية",
          en: "High-Budget Scaling Blueprint for Real Estate & E-Commerce",
        },
        summary: {
          ar: "قواعد التوسع الأفقي والرأسي وحماية جودة العملاء المحتملين في المشاريع العقارية.",
          en: "Horizontal vs vertical scaling while protecting real estate lead quality.",
        },
        outcome: {
          ar: "خطة تشغيل شهرية قابلة للتطبيق مع فرق المبيعات والميزانيات الكبيرة.",
          en: "Scalable account governance aligned with sales teams.",
        },
        chapters: [],
        setupChecklist: [],
        tools: [],
        prompts: [],
      },
    ],
  },
  {
    slug: "ai-automation-online-income",
    categoryId: "career-leadership",
    iconSrc: "/brand/hero-icons/ai.png",
    relatedServiceSlug: "ai-solutions",
    relatedServiceLabel: {
      ar: "حلول الذكاء الاصطناعي والأتمتة للشركات",
      en: "AI & Automation Solutions",
    },
    title: {
      ar: "كورس الأتمتة بالذكاء الاصطناعي وبناء أول دخل أونلاين",
      en: "AI Workflow Automation & First Online Income Course",
    },
    shortTitle: {
      ar: "الأتمتة والربح أونلاين",
      en: "AI Automation & Income",
    },
    seoTitle: {
      ar: "كورس الأتمتة بالذكاء الاصطناعي والربح أونلاين للمبتدئين | أحمد الجارحي",
      en: "AI Automation & First Online Revenue Course | Ahmed Elgarhy",
    },
    summary: {
      ar: "ابنِ أنظمة أتمتة مجانية لالتقاط العملاء وحوّل مهارات الكورس إلى باقات خدمات مطلوبة في مصر والخليج ($150–$500).",
      en: "Automate lead capture for free and package AI skills into $150–$500 client offers plus recurring digital assets.",
    },
    metaDescription: {
      ar: "دورة عملية لتحويل مهارات الذكاء الاصطناعي المجانية إلى دخل حقيقي أونلاين: أتمتة خدمة العملاء، تغليف باقات الخدمات بـ $150 إلى $500، إغلاق العملاء، وربط يوتيوب وتطبيق الكورسات.",
      en: "Turn free AI skills into real online income: automated lead workflows, $150–$500 service offers for Egypt & GCC, closing scripts, and recurring asset flywheels.",
    },
    keywords: [
      "الربح من الذكاء الاصطناعي للمبتدئين",
      "كورس أتمتة بالذكاء الاصطناعي",
      "خدمات AI مطلوبة في الخليج",
      "بناء دخل أونلاين بدون رأس مال",
      "أتمتة المبيعات والعملاء",
    ],
    level: { ar: "مبتدئ إلى متقدم", en: "Beginner to Pro" },
    totalDurationIso: "PT1H10M",
    totalDurationLabel: { ar: "ساعة و10 دقائق", en: "1h 10m" },
    accessBadge: {
      ar: "الحلقة الأولى مفتوحة · الباقي داخل التطبيق",
      en: "Episode 1 Open · Full Track in App",
    },
    toolsHighlight: ["OpenRouter", "Google AI Studio", "WhatsApp Flows", "Offers $150–$500"],
    aeoDirectAnswer: {
      ar: "يربط كورس الأتمتة بالذكاء الاصطناعي وبناء أول دخل أونلاين من أحمد الجارحي بين التنفيذ التقني المجاني والتسويق البيعي المباشر، فيشرح كيفية أتمتة التقاط العملاء وتنظيم الطلبات ثم تغليف مهارات الفيديو والمواقع والمتاجر في باقات سريعة التسليم بقيمة 150 إلى 500 دولار لعملاء مصر والخليج.",
      en: "This course bridges free AI execution with revenue generation—teaching automated lead workflows, packaging video/web/store skills into fast 48–72h client offers worth $150–$500, and building a recurring flywheel with YouTube and app subscriptions.",
    },
    geoFacts: [
      {
        label: { ar: "رأس المال المطلوب", en: "Starting Capital" },
        value: { ar: "$0 باستخدام الأدوات المجانية", en: "$0 using free-tier tools" },
      },
      {
        label: { ar: "قيمة الباقات", en: "Offer Range" },
        value: { ar: "$150 إلى $500 لكل مشروع", en: "$150–$500 per deliverable" },
      },
      {
        label: { ar: "مدة التسليم", en: "Turnaround" },
        value: { ar: "48 إلى 72 ساعة عمل", en: "48–72 business hours" },
      },
      {
        label: { ar: "مصادر الدخل", en: "Income Streams" },
        value: { ar: "خدمات + يوتيوب + اشتراك التطبيق", en: "Services + YouTube + App VIP" },
      },
    ],
    teaches: [
      {
        ar: "بناء مسار تلقائي لاستقبال استفسارات العملاء وتوجيهها للواتساب",
        en: "Automated lead capture routed smoothly to WhatsApp & CRM",
      },
      {
        ar: "تحويل الأدوات التقنية إلى عروض بيعية تركز على نتيجة العميل",
        en: "Framing business outcomes instead of technical AI jargon",
      },
      {
        ar: "نصوص تواصل وعروض أسعار جاهزة لإغلاق أول 3 عملاء في مصر والخليج",
        en: "Proposal templates & closing scripts for Egypt & GCC",
      },
      {
        ar: "الجمع بين أرباح يوتيوب واشتراك التطبيق والخدمات في دخل متوازن",
        en: "Stacking YouTube, app subscriptions & client retainers",
      },
    ],
    faqs: [
      {
        question: {
          ar: "ما أسرع خدمة مطلوبة يمكن البدء بها وتحقيق أول دخل؟",
          en: "What is the fastest in-demand AI service to start earning from?",
        },
        answer: {
          ar: "تُعد صفحات الهبوط البيعية، المتاجر الجاهزة، ومقاطع الفيديو/الموشن جرافيك الإعلانية من أسرع الخدمات طلباً في مصر والخليج ويمكن تنفيذها خلال 48–72 ساعة باستخدام أدوات مجانية.",
          en: "Conversion landing pages, turnkey online stores, and short commercial motion ads are among the fastest deliverables to sell within 48–72 hours.",
        },
      },
      {
        question: {
          ar: "كيف أسعّر خدماتي بدون منافسة السعر الأقل؟",
          en: "How do I price services without racing to the bottom?",
        },
        answer: {
          ar: "بِيع النتيجة التجارية وسرعة التسليم وربط التتبع الإعلاني (Pixel/GA4)، واعرض نموذجاً حياً جاهزاً للمعاينة بدلاً من الاكتفاء بوصف الخدمة كتابياً.",
          en: "Sell measurable outcomes, rapid delivery, and ad-ready tracking paired with a live interactive demo.",
        },
      },
      {
        question: {
          ar: "هل يشرح الكورس كيف أحوّل قناة يوتيوب إلى مصدر دخل متعدد؟",
          en: "Does this cover turning a YouTube channel into multiple income streams?",
        },
        answer: {
          ar: "نعم، عبر توجيه المشاهد المجاني إلى أكاديمية تطبيقك للاستفادة من الإعلانات والاشتراك الشهري $0.99 وطلبات الخدمات التنفيذية.",
          en: "Yes—converting free viewers into app users, $0.99/mo VIP members, and direct service inquiries.",
        },
      },
      {
        question: {
          ar: "هل أحتاج خبرة تسويقية سابقة لتطبيق هذه الاستراتيجية؟",
          en: "Do I need prior sales or marketing experience?",
        },
        answer: {
          ar: "لا، يبدأ الكورس من قوالب رسائل جاهزة وخارطة بسيطة لبناء أول نموذجين عمليين في ملف أعمالك قبل التواصل مع أي عميل.",
          en: "No—you get plug-and-play outreach templates and a 2-demo portfolio checklist.",
        },
      },
    ],
    lessons: [
      {
        id: "ai-ep-01",
        slug: "free-lead-automation",
        access: "web_free",
        durationMinutes: 17,
        episodeLabel: { ar: "الدرس الافتتاحي", en: "Opening Lesson" },
        title: {
          ar: "بناء أنظمة أتمتة مجانية لالتقاط العملاء والرد السريع",
          en: "Free AI Workflow Automation for Leads & Operations",
        },
        summary: {
          ar: "ربط النماذج الذكية وتنبيهات الاستفسارات ومتابعة العملاء تلقائياً بأقل تكلفة تشغيلية.",
          en: "Connect forms, notifications & instant lead follow-up without expensive SaaS bills.",
        },
        outcome: {
          ar: "منظومة استقبال عملاء تعمل على مدار الساعة جاهزة لأي نشاط تجاري.",
          en: "A 24/7 automated lead triage flow.",
        },
        chapters: [
          { time: "00:00", label: { ar: "مسار التحويل من الإعلان إلى المحادثة", en: "Ad-to-conversation automation flow" } },
          { time: "09:10", label: { ar: "تصنيف الطلبات وتلخيصها تلقائياً", en: "Automated lead summarization" } },
        ],
        setupChecklist: [
          { ar: "إعداد نموذج طلب بيانات مختصر مع خيار واتساب مباشر", en: "Build a frictionless lead form with WhatsApp CTA" },
        ],
        tools: FREE_CORE_TOOLS.filter((t) => ["openrouter", "google-ai-studio", "gemini-cli"].includes(t.id)),
        prompts: [
          {
            id: "ai-offer-prompt",
            title: { ar: "برومبت صياغة عرض خدمة تجاري للعميل", en: "Client Service Proposal Prompt" },
            targetTool: "Google AI Studio / OpenRouter :free",
            usageNote: { ar: "يركّز على النتيجة وسرعة التسليم خلال 48 ساعة.", en: "Frames outcomes and 48h delivery clearly." },
            promptText: `اكتب عرض سعر احترافي ومختصر باللغة العربية لخدمة [اسم الخدمة: متجر إلكتروني / فيديو موشن / صفحة هبوط] موجّه لصاحب شركة في [مصر/السعودية/الإمارات]. وضّح المشكلة، النتيجة التجارية، مدة التسليم (48–72 ساعة)، وما يشمله العرض في نقاط واضحة بدون حشو أو لغة مبالغ فيها.`,
          },
        ],
      },
      {
        id: "ai-ep-02",
        slug: "service-offers-gcc",
        access: "app_free",
        durationMinutes: 18,
        episodeLabel: { ar: "درس عملي", en: "Hands-On Lesson" },
        title: {
          ar: "تغليف مهاراتك في باقات خدمات بـ $150 إلى $500 لمصر والخليج",
          en: "Structuring $150–$500 Service Offers for Egypt & GCC",
        },
        summary: {
          ar: "كيف تحدد نطاق العمل وموعد التسليم وتجهّز ثلاث باقات واضحة تسهل على العميل قرار الشراء.",
          en: "Clear 3-tier pricing and tight scope boundaries for rapid approvals.",
        },
        outcome: {
          ar: "صفحة عرض خدمات جاهزة للمشاركة مع العملاء المحتملين.",
          en: "A high-trust offer sheet ready to pitch.",
        },
        chapters: [],
        setupChecklist: [],
        tools: [],
        prompts: [],
      },
      {
        id: "ai-ep-03",
        slug: "closing-scripts-vip",
        access: "vip_exclusive",
        durationMinutes: 16,
        episodeLabel: { ar: "ماستر كلاس VIP", en: "VIP Masterclass" },
        title: {
          ar: "بناء ملف الأعمال التنفيذي وإغلاق أول 3 عملاء باحترافية",
          en: "Executive Portfolio Positioning & Closing Your First 3 Clients",
        },
        summary: {
          ar: "كيف تعرض أعمالك الحقيقية وترد على اعتراضات السعر بثقة واحترافية.",
          en: "Show real outcomes and handle pricing objections confidently.",
        },
        outcome: {
          ar: "قوالب محادثات وإغلاق صفقات جاهزة للتطبيق اليومي.",
          en: "Battle-tested closing scripts.",
        },
        chapters: [],
        setupChecklist: [],
        tools: [],
        prompts: [],
      },
      {
        id: "ai-ep-04",
        slug: "recurring-flywheel-vip",
        access: "vip_exclusive",
        durationMinutes: 19,
        episodeLabel: { ar: "ماستر كلاس VIP", en: "VIP Masterclass" },
        title: {
          ar: "دمج يوتيوب وتطبيق الكورسات واشتراك $0.99 في منظومة دخل مستمر",
          en: "Combining YouTube, Mobile App & $0.99/mo VIP Flywheel",
        },
        summary: {
          ar: "خطة تشغيل شهرية تجمع بين الإعلانات والاشتراكات والخدمات لتحقيق استقرار مالي طويل المدى.",
          en: "Unite content, app retention & high-ticket services into predictable revenue.",
        },
        outcome: {
          ar: "خريطة نمو ربع سنوية قابلة للتنفيذ بخطوات ثابتة.",
          en: "A quarterly growth roadmap across all channels.",
        },
        chapters: [],
        setupChecklist: [],
        tools: [],
        prompts: [],
      },
    ],
  },
];

export const COURSES_CATALOG: CourseDetail[] = [
  ...CORE_COURSES,
  ...EXTENDED_COURSES,
  ...MARKETING_DESIGN_COURSES,
];

export const CATALOG_AEO_FAQS: CourseFaqItem[] = [
  {
    question: {
      ar: "ما هي أكاديمية كورسات أحمد الجارحي وماذا تقدم؟",
      en: "What is Ahmed Elgarhy's Courses Academy?",
    },
    answer: {
      ar: "هي منصة تعليمية عملية مقسّمة إلى 4 أقسام و22 كورساً متخصصاً تشمل: الذكاء الاصطناعي والفيديو والموشن جرافيك الاحترافي والتصميم الجرافيكي وUI/UX ويوتيوب بدون وجه وReels، البرمجة والمتاجر الجاهزة والألعاب وتطبيقات الموبايل وMicro-SaaS، التسويق الإلكتروني الشامل وإعلانات ميتا وجوجل ويوتيوب وتيك توك وسناب شات والميديا باينج والتسويق العقاري وSEO/GEO/AEO والتتبع Pixel/CAPI/GA4، بالإضافة إلى الأتمتة والسيرة الذاتية والإنتاجية وإغلاق المبيعات.",
      en: "It is a practical academy organized into 4 departments and 22 dedicated courses spanning free AI video, graphic/UI-UX design & pro motion graphics, web/stores/apps & Micro-SaaS, full-funnel digital marketing, Meta/Google/YouTube/TikTok/Snapchat ads, real estate, SEO/GEO/AEO & tracking, plus automation, CVs, productivity & sales closing.",
    },
  },
  {
    question: {
      ar: "هل لكل كورس صفحة مستقلة ومنهج كامل خاص به؟",
      en: "Does every course have its own dedicated page and curriculum?",
    },
    answer: {
      ar: "نعم، كل كورس يمتلك رابطاً مستقلاً مهيأً لمحركات البحث ومحركات الإجابة بالذكاء الاصطناعي (SEO, GEO & AEO)، ويعرض ملخصاً تنفيذياً مباشراً، الدروس، الأدوات المجانية، البرومبتات الجاهزة، والأسئلة الشائعة.",
      en: "Yes. Every course has a dedicated URL optimized for SEO, GEO & AEO with a quick direct-answer summary, full syllabus, free tools, prompt vault, and structured FAQs.",
    },
  },
  {
    question: {
      ar: "هل الكورسات مجانية بالكامل أم تتطلب اشتراكاً؟",
      en: "Are the courses free or paid?",
    },
    answer: {
      ar: "الدرس الافتتاحي من كل كورس متاح مجاناً مباشرة على الويب بدون تسجيل، والدروس التطبيقية الأساسية متاحة مجاناً داخل تطبيق Android و iOS الرسمي (بدعم إعلانات AdMob غير مزعجة خارج الفيديو)، بينما تتوفر باقة VIP اختيارية بقيمة $0.99 شهرياً لإزالة الإعلانات وفتح الماستر كلاس المتقدم.",
      en: "The opening lesson of each course is free on the web. Core lessons unlock free inside the official iOS & Android app (supported by non-intrusive ads outside players), with an optional $0.99/mo ad-free VIP tier for advanced masterclasses.",
    },
  },
  {
    question: {
      ar: "هل أحتاج بطاقة بنكية أو اشتراكات مدفوعة في الأدوات للتطبيق؟",
      en: "Do I need paid AI tool subscriptions to follow along?",
    },
    answer: {
      ar: "لا، الكورسات العملية تعتمد على أدوات مجانية 100% مثل VS Code وKilo Code/Cline وموديلات OpenRouter المجانية (:free) وGoogle AI Studio وRemotion وOBS Studio وDaVinci Resolve Free.",
      en: "No. Our practical tracks prioritize 100% free starter tools including VS Code, Kilo Code/Cline, OpenRouter :free models, Google AI Studio, Remotion, OBS Studio, and DaVinci Resolve Free.",
    },
  },
  {
    question: {
      ar: "ما الدول والأسواق التي تغطيها أمثلة الميديا باينج والمتاجر؟",
      en: "Which regional markets do the marketing & store examples target?",
    },
    answer: {
      ar: "جميع التطبيقات العملية في التسويق والميديا باينج والمتاجر الإلكترونية والخدمات موجهة خصيصاً لأسواق مصر، السعودية، الإمارات، قطر، والكويت.",
      en: "Practical marketing, media buying, store, and pricing workflows are tailored specifically for Egypt, Saudi Arabia, UAE, Qatar, and Kuwait.",
    },
  },
];

export const COURSE_PLANS: CourseSubscriptionPlan[] = [
  {
    id: "app_free",
    name: { ar: "نسخة التطبيق المجانية", en: "Free App Edition" },
    priceMonthly: { ar: "$0 / شهرياً", en: "$0 / month" },
    tagline: {
      ar: "افتح الدروس التطبيقية الأساسية مجاناً داخل تطبيق Android و iOS.",
      en: "Unlock core app-exclusive episodes free on Android & iOS.",
    },
    ctaLabel: { ar: "سجّل لتحميل التطبيق", en: "Get App Launch Alert" },
    highlighted: false,
    features: [
      {
        ar: "مشاهدة الحلقات الأساسية الحصرية داخل التطبيق مجاناً",
        en: "Unlock all core app-exclusive lessons free",
      },
      {
        ar: "قائمة الأدوات المجانية ونسخ برومبتات الدروس بضغطة واحدة",
        en: "Free tool checklists & 1-click prompt copy",
      },
      {
        ar: "حفظ التقدم والمفضلة + ويدجت الشاشة الرئيسية",
        en: "Progress tracking, bookmarks & home-screen widget",
      },
      {
        ar: "مدعوم بإعلانات AdMob غير مزعجة خارج مشغل الفيديو",
        en: "Non-intrusive AdMob slots strictly outside video players",
      },
    ],
  },
  {
    id: "vip_ad_free",
    name: { ar: "باقة VIP بدون إعلانات", en: "VIP Ad-Free Pass" },
    priceMonthly: { ar: "$0.99 / شهرياً", en: "$0.99 / month" },
    priceYearly: {
      ar: "أو $7.99 سنوياً (توفير 33%)",
      en: "Or $7.99/year (Save 33%)",
    },
    tagline: {
      ar: "إزالة كاملة للإعلانات وفتح كل الماستر كلاس والملفات المتقدمة.",
      en: "Zero ads, full masterclass vault & downloadable templates.",
    },
    ctaLabel: { ar: "معاينة تجربة VIP", en: "Preview VIP Experience" },
    highlighted: true,
    features: [
      {
        ar: "إزالة كاملة لجميع إعلانات التطبيق نهائياً",
        en: "100% ad-free focused learning",
      },
      {
        ar: "فتح جميع حلقات الماستر كلاس في كل الكورسات",
        en: "Unlock every VIP masterclass across all courses",
      },
      {
        ar: "مكتبة قوالب Remotion وملفات البرومبت الكاملة",
        en: "Extended Remotion templates & prompt vault",
      },
      {
        ar: "دفع آمن عبر App Store وGoogle Play Billing",
        en: "Native App Store & Google Play Billing — cancel anytime",
      },
    ],
  },
];

export const NATIVE_WIDGET_CARDS: AcademyWidgetCard[] = [
  {
    id: "daily-prompt",
    platform: "iOS WidgetKit · Android Glance",
    title: { ar: "برومبت اليوم", en: "Daily Prompt" },
    metric: { ar: "جاهز للنسخ", en: "Ready to Copy" },
    detail: {
      ar: "برومبت يومي متجدد لموديلات OpenRouter المجانية أو Remotion مباشرة على شاشة هاتفك.",
      en: "Fresh daily prompt for OpenRouter :free or Remotion straight on your home screen.",
    },
    accentNote: { ar: "يتجدد كل صباح تلقائياً", en: "Auto-refreshes daily" },
  },
  {
    id: "progress-ring",
    platform: "iOS WidgetKit · Android Glance",
    title: { ar: "متابعة تقدمك", en: "Course Progress" },
    metric: { ar: "تابع الدرس التالي", en: "Resume Next Lesson" },
    detail: {
      ar: "يعرض نسبة إنجازك ويفتح آخر درس توقفت عنده بلمسة واحدة.",
      en: "Tracks your progress and resumes your last lesson in one tap.",
    },
    accentNote: { ar: "متزامن مع حسابك", en: "Synced with your profile" },
  },
  {
    id: "free-tool-radar",
    platform: "iOS WidgetKit · Android Glance",
    title: { ar: "رادار الأدوات المجانية", en: "Free Tool Radar" },
    metric: { ar: "تحديثات أسبوعية", en: "Weekly Updates" },
    detail: {
      ar: "تنبيه سريع عند إضافة موديل مجاني جديد أو أداة فيديو بدون علامة مائية.",
      en: "Instant alerts when new free AI models or watermark-free tools launch.",
    },
    accentNote: { ar: "بدون اشتراكات إضافية", en: "Zero extra subscriptions" },
  },
];

export function getCourseBySlug(slug: string): CourseDetail | undefined {
  return COURSES_CATALOG.find((course) => course.slug === slug);
}

export function getRelatedCourses(slug: string, limit = 3): CourseDetail[] {
  const current = getCourseBySlug(slug);
  const others = COURSES_CATALOG.filter((course) => course.slug !== slug);
  if (!current) return others.slice(0, limit);
  const sameCategory = others.filter((c) => c.categoryId === current.categoryId);
  const differentCategory = others.filter((c) => c.categoryId !== current.categoryId);
  return [...sameCategory, ...differentCategory].slice(0, limit);
}

export function getCategoryById(categoryId: CourseCategoryId): CourseCategory | undefined {
  return COURSE_CATEGORIES.find((cat) => cat.id === categoryId);
}
