export type StoreDemoNiche = "perfumes" | "fashion" | "electronics";

export type DemoCurrency = "SAR" | "EGP" | "AED" | "USD";

export interface StoreDemoProduct {
  id: string;
  sku: string;
  category: string;
  title: { ar: string; en: string };
  subtitle: { ar: string; en: string };
  priceUsd: number;
  compareAtUsd?: number;
  badge?: { ar: string; en: string };
  variants: string[];
  accentTone: "navy" | "slate" | "platinum";
}

export interface StoreDemoConfig {
  niche: StoreDemoNiche;
  label: { ar: string; en: string };
  brandName: { ar: string; en: string };
  tagline: { ar: string; en: string };
  heroHeadline: { ar: string; en: string };
  heroSubheadline: { ar: string; en: string };
  trustStrip: { ar: string[]; en: string[] };
  variantLabel: { ar: string; en: string };
  categories: Array<{ id: string; label: { ar: string; en: string } }>;
  products: StoreDemoProduct[];
}

export const DEMO_CURRENCY_RATES: Record<
  DemoCurrency,
  { symbol: { ar: string; en: string }; rate: number }
> = {
  SAR: { symbol: { ar: "ر.س", en: "SAR" }, rate: 3.75 },
  EGP: { symbol: { ar: "ج.م", en: "EGP" }, rate: 49.5 },
  AED: { symbol: { ar: "د.إ", en: "AED" }, rate: 3.67 },
  USD: { symbol: { ar: "$", en: "USD" }, rate: 1 },
};

export function formatDemoPrice(
  usd: number,
  currency: DemoCurrency,
  locale: "ar" | "en"
): string {
  const cfg = DEMO_CURRENCY_RATES[currency];
  const converted = Math.round(usd * cfg.rate);
  if (currency === "USD") {
    return `$${converted}`;
  }
  return locale === "ar"
    ? `${converted.toLocaleString("en-US")} ${cfg.symbol.ar}`
    : `${cfg.symbol.en} ${converted.toLocaleString("en-US")}`;
}

export const STORE_DEMOS: StoreDemoConfig[] = [
  {
    niche: "perfumes",
    label: { ar: "العطور والتجميل", en: "Fragrances & Beauty" },
    brandName: { ar: "نُخبة للعطور", en: "NUKHBAH PARFUMS" },
    tagline: {
      ar: "عطور شرقية وفرنسية فاخرة بثبات يدوم 24 ساعة",
      en: "Signature Eastern & French Extrait de Parfum",
    },
    heroHeadline: {
      ar: "توليفات عطرية مصممة للحضور الاستثنائي",
      en: "Bespoke Extrait Fragrances Crafted for Presence",
    },
    heroSubheadline: {
      ar: "نموذج متجر حي لبراندات العطور ومستحضرات التجميل — تجربة سريعة من الجوال مع خيار الأحجام وإتمام الطلب في ثوانٍ.",
      en: "Interactive live demo for perfume & skincare brands — mobile-first browsing, size selectors, and instant COD or card checkout.",
    },
    trustStrip: {
      ar: [
        "ثبات مضمون + عينة مجانية مع كل طلب",
        "الدفع عند الاستلام أو مدى / Apple Pay / Tabby",
        "شحن سريع خلال 24–48 ساعة لمصر والخليج",
      ],
      en: [
        "Guaranteed longevity + complimentary discovery vial",
        "Cash on Delivery or Mada / Apple Pay / Tabby",
        "Express 24–48h delivery across Egypt & GCC",
      ],
    },
    variantLabel: { ar: "الحجم:", en: "Volume:" },
    categories: [
      { id: "all", label: { ar: "الكل", en: "All" } },
      { id: "oud", label: { ar: "عود وشرقي", en: "Oud & Oriental" } },
      { id: "fresh", label: { ar: "فرنسي ومنعش", en: "Fresh & Floral" } },
      { id: "sets", label: { ar: "هدايا وعناية", en: "Gift Sets & Care" } },
    ],
    products: [
      {
        id: "p-oud-royal",
        sku: "NK-OUD-100",
        category: "oud",
        title: { ar: "عود رويال إكستريت", en: "Oud Royal Extrait" },
        subtitle: {
          ar: "خشب العود الكمبودي مع البرغموت والمسك الأبيض",
          en: "Aged Cambodian Oud, Calabrian Bergamot & White Musk",
        },
        priceUsd: 72,
        compareAtUsd: 95,
        badge: { ar: "الأكثر مبيعاً", en: "Bestseller" },
        variants: ["50 ml", "100 ml"],
        accentTone: "navy",
      },
      {
        id: "p-platinum-musk",
        sku: "NK-MSK-100",
        category: "fresh",
        title: { ar: "بلاتينوم مسك إنتنس", en: "Platinum Musk Intense" },
        subtitle: {
          ar: "نفحات نظيفة من السوسن والأخشاب الباردة",
          en: "Crisp Iris, Cedarwood & Clean White Musk",
        },
        priceUsd: 58,
        compareAtUsd: 74,
        badge: { ar: "إصدار جديد", en: "New Arrival" },
        variants: ["50 ml", "100 ml"],
        accentTone: "platinum",
      },
      {
        id: "p-amber-night",
        sku: "NK-AMB-100",
        category: "oud",
        title: { ar: "عنبر نايت ريزيرف", en: "Amber Night Reserve" },
        subtitle: {
          ar: "عنبر رمادي دافئ مع الفلفل الوردي والفانيليا",
          en: "Warm Ambergris, Pink Pepper & Smoked Vanilla",
        },
        priceUsd: 68,
        variants: ["50 ml", "100 ml"],
        accentTone: "slate",
      },
      {
        id: "p-discovery-set",
        sku: "NK-SET-5",
        category: "sets",
        title: { ar: "صندوق الاكتشاف الفاخر (5 عطور)", en: "Executive Discovery Box (5x15ml)" },
        subtitle: {
          ar: "مجموعة هدايا أنيقة تضم أشهر 5 توقيعات عطرية",
          en: "Curated gift box featuring our top 5 signature scents",
        },
        priceUsd: 49,
        compareAtUsd: 65,
        badge: { ar: "مثالي للهدايا", en: "Gift Choice" },
        variants: ["5 × 15 ml", "تغليف هدايا خاص"],
        accentTone: "navy",
      },
      {
        id: "p-vitc-serum",
        sku: "NK-SRM-30",
        category: "sets",
        title: { ar: "سيروم الإشراقة بالنياسيناميد", en: "Hydra Glow Botanical Serum" },
        subtitle: {
          ar: "تركيبة نباتية خفيفة لترطيب وإشراقة البشرة اليومية",
          en: "Lightweight botanical complex for daily hydration & radiance",
        },
        priceUsd: 34,
        variants: ["30 ml", "50 ml"],
        accentTone: "platinum",
      },
      {
        id: "p-azure-breeze",
        sku: "NK-AZR-100",
        category: "fresh",
        title: { ar: "أزور بريز أو دو بارفان", en: "Azure Breeze Eau de Parfum" },
        subtitle: {
          ar: "حمضيات متوسطية وزهر البرتقال للنهار والعمل",
          en: "Mediterranean Neroli, Sea Salt & Crushed Mandarin",
        },
        priceUsd: 54,
        variants: ["50 ml", "100 ml"],
        accentTone: "slate",
      },
    ],
  },
  {
    niche: "fashion",
    label: { ar: "الأزياء والملابس", en: "Modern Fashion" },
    brandName: { ar: "أُفق للأزياء", en: "OFOQ APPAREL" },
    tagline: {
      ar: "قصّات تنفيذية وعملية بخامات قطنية فاخرة",
      en: "Tailored Everyday Menswear & Smart Essentials",
    },
    heroHeadline: {
      ar: "تشكيلة الكاجوال الرسمي — أناقة مريحة طوال اليوم",
      en: "Modern Smart-Casual Essentials Tailored to Fit",
    },
    heroSubheadline: {
      ar: "نموذج متجر حي لبراندات الملابس والأحذية — عرض احترافي للمقاسات والألوان وسلة شراء فورية.",
      en: "Interactive live demo for apparel brands — clean size/color selection, fast cart drawer, and mobile-optimized checkout.",
    },
    trustStrip: {
      ar: [
        "قطن مصري معالج 100% + ضمان ثبات الألوان",
        "استبدال ومقاسات مرن خلال 14 يوماً",
        "الدفع عند الاستلام أو تقسيط Tabby و Tamara",
      ],
      en: [
        "100% Mercerized Cotton + Colorfast Guarantee",
        "Hassle-free 14-day size exchange",
        "COD + Card + Tabby / Tamara Installments",
      ],
    },
    variantLabel: { ar: "المقاس:", en: "Size:" },
    categories: [
      { id: "all", label: { ar: "الكل", en: "All" } },
      { id: "tops", label: { ar: "تيشيرت وقمصان", en: "Tops & Shirts" } },
      { id: "outer", label: { ar: "بليزر وهودي", en: "Outerwear" } },
      { id: "footwear", label: { ar: "أحذية وحقائب", en: "Footwear & Bags" } },
    ],
    products: [
      {
        id: "f-blazer",
        sku: "OF-BLZ-01",
        category: "outer",
        title: { ar: "بليزر كحلي مطاطي (Slim Tailored)", en: "Royal Navy Stretch Blazer" },
        subtitle: {
          ar: "خامة خفيفة لا تتجعد مناسبة للاجتماعات والسفر",
          en: "Wrinkle-resistant structured weave built for work and travel",
        },
        priceUsd: 98,
        compareAtUsd: 129,
        badge: { ar: "الأكثر طلباً", en: "Top Rated" },
        variants: ["S", "M", "L", "XL"],
        accentTone: "navy",
      },
      {
        id: "f-polo",
        sku: "OF-PLO-02",
        category: "tops",
        title: { ar: "تيشيرت بولو قطن ميرسرايزد", en: "Mercerized Pique Polo" },
        subtitle: {
          ar: "ياقة متماسكة وملمس ناعم بارد لصيف الخليج ومصر",
          en: "Structured collar and breathable weave for warm climates",
        },
        priceUsd: 38,
        compareAtUsd: 48,
        badge: { ar: "قطعتان بخصم", en: "Bundle Ready" },
        variants: ["M", "L", "XL", "XXL"],
        accentTone: "slate",
      },
      {
        id: "f-linen",
        sku: "OF-LIN-03",
        category: "tops",
        title: { ar: "قميص كتان ناصع البياض", en: "Crisp Resort Linen Shirt" },
        subtitle: {
          ar: "تهوية طبيعية وخياطة إيطالية عالية المتانة",
          en: "Breathable pure flax linen with reinforced stitching",
        },
        priceUsd: 46,
        variants: ["S", "M", "L", "XL"],
        accentTone: "platinum",
      },
      {
        id: "f-hoodie",
        sku: "OF-HOD-04",
        category: "outer",
        title: { ar: "هودي أوفرسايز قطن ثقيل 420gsm", en: "Heavyweight Box Hoodie 420gsm" },
        subtitle: {
          ar: "قصة حديثة مع طبقة داخلية ناعمة تحافظ على الشكل",
          en: "Structured drop-shoulder silhouette with brushed fleece interior",
        },
        priceUsd: 55,
        badge: { ar: "شتوي مميز", en: "Winter Drop" },
        variants: ["M", "L", "XL"],
        accentTone: "navy",
      },
      {
        id: "f-sneakers",
        sku: "OF-SNK-05",
        category: "footwear",
        title: { ar: "سنيكر جلد طبيعي مينيمال", en: "Minimalist Full-Grain Sneakers" },
        subtitle: {
          ar: "نعل مريح خفيف الوزن للارتداء اليومي الطويل",
          en: "Cushioned lightweight sole crafted for all-day comfort",
        },
        priceUsd: 79,
        compareAtUsd: 99,
        variants: ["41", "42", "43", "44", "45"],
        accentTone: "platinum",
      },
      {
        id: "f-weekender",
        sku: "OF-BAG-06",
        category: "footwear",
        title: { ar: "حقيبة جلد للسفر واللاب توب", en: "Executive Leather Weekender" },
        subtitle: {
          ar: "مبطنة لحماية لاب توب 16 بوصة مع جيب سحري للجواز",
          en: "Padded 16-inch laptop compartment with quick-access travel pocket",
        },
        priceUsd: 89,
        variants: ["كحلي ملكي", "أسود فحمي"],
        accentTone: "slate",
      },
    ],
  },
  {
    niche: "electronics",
    label: { ar: "الإلكترونيات والـ COD", en: "Smart Tech & COD" },
    brandName: { ar: "تِك بلس الذكية", en: "TECHPLUS GADGETS" },
    tagline: {
      ar: "أجهزة ذكية مختارة بعناية — ادفع عند الاستلام بعد المعاينة",
      en: "Curated Smart Accessories — Inspect Before You Pay",
    },
    heroHeadline: {
      ar: "تقنيات يومية أصلية بضمان استبدال فوري سنة كاملة",
      en: "Everyday Smart Hardware Backed by a 1-Year Warranty",
    },
    heroSubheadline: {
      ar: "نموذج متجر عالي التحويل لبيع المنتجات الذكية بنظام الدفع عند الاستلام (COD) وعروض التوفير المجمعة (Bundles).",
      en: "High-converting Cash-on-Delivery (COD) electronics storefront designed around bundle offers and instant mobile order capture.",
    },
    trustStrip: {
      ar: [
        "معاينة المنتج عند الاستلام قبل الدفع",
        "ضمان استبدال فوري 12 شهراً ضد عيوب الصناعة",
        "شحن لجميع المحافظات والمدن خلال 48 ساعة",
      ],
      en: [
        "Inspect on delivery before paying via COD",
        "12-Month instant replacement warranty",
        "48h nationwide courier dispatch",
      ],
    },
    variantLabel: { ar: "العرض:", en: "Pack:" },
    categories: [
      { id: "all", label: { ar: "الكل", en: "All" } },
      { id: "audio", label: { ar: "سماعات وساعات", en: "Audio & Wearables" } },
      { id: "power", label: { ar: "شحن وطاقة", en: "MagSafe & Power" } },
      { id: "lifestyle", label: { ar: "سيارة ومكتب", en: "Auto & Desk" } },
    ],
    products: [
      {
        id: "e-anc-buds",
        sku: "TP-ANC-01",
        category: "audio",
        title: { ar: "سماعة Pro ANC عزل ضوضاء -48dB", en: "Pro Studio ANC Earbuds (-48dB)" },
        subtitle: {
          ar: "40 ساعة تشغيل، شحن لاسلكي، ومكالمات نقية بـ 6 ميكروفونات",
          en: "40h battery, wireless charging & 6-mic crystal clear calls",
        },
        priceUsd: 49,
        compareAtUsd: 69,
        badge: { ar: "عرض التوفير", en: "Flash Deal" },
        variants: ["قطعة واحدة", "قطعتان (-15%)"],
        accentTone: "navy",
      },
      {
        id: "e-watch-ultra",
        sku: "TP-WTC-02",
        category: "audio",
        title: { ar: "ساعة ذكية AMOLED تدعم المكالمات", en: "Horizon AMOLED Call Watch" },
        subtitle: {
          ar: "مقاومة للماء IP68، شاشة 120Hz، وبطارية تصمد 10 أيام",
          en: "IP68 water-resistant, 120Hz crisp display, 10-day battery",
        },
        priceUsd: 64,
        compareAtUsd: 89,
        badge: { ar: "الأكثر مبيعاً", en: "Bestseller" },
        variants: ["قطعة + سوارين", "نسخة Titanium"],
        accentTone: "slate",
      },
      {
        id: "e-magsafe-20k",
        sku: "TP-PWR-03",
        category: "power",
        title: { ar: "باور بانك MagSafe سريع 20,000mAh", en: "20,000mAh MagSafe PD Bank" },
        subtitle: {
          ar: "شحن سريع 45W للآيفون والأندرويد واللاب توب مع شاشة رقمية",
          en: "45W USB-C PD + magnetic snap charge with crisp wattage readout",
        },
        priceUsd: 44,
        compareAtUsd: 59,
        variants: ["كحلي", "أسود"],
        accentTone: "platinum",
      },
      {
        id: "e-dashcam-4k",
        sku: "TP-CAR-04",
        category: "lifestyle",
        title: { ar: "كاميرا سيارة أمامية وخلفية 4K WiFi", en: "Dual-Channel 4K WiFi Dashcam" },
        subtitle: {
          ar: "تصوير ليلي فائق الوضوح مع حساس صدمات ومراقبة التوقف",
          en: "Night-vision optics, G-sensor lock & mobile app instant download",
        },
        priceUsd: 78,
        compareAtUsd: 105,
        badge: { ar: "مطلوب للسيارات", en: "Auto Must-Have" },
        variants: ["كاميرا + كارت 64GB", "كاميرا + توصيل 24h"],
        accentTone: "navy",
      },
      {
        id: "e-espresso",
        sku: "TP-ESP-05",
        category: "lifestyle",
        title: { ar: "صانعة إسبريسو محمولة للسفر والسيارة", en: "Portable Barista 20-Bar Maker" },
        subtitle: {
          ar: "تسخن الماء ذاتياً وتعمل مع الكبسولات والبن المطحون عبر USB-C",
          en: "Self-heating 20-bar pressure compatible with capsules & grounds",
        },
        priceUsd: 69,
        variants: ["مع حقيبة سفر", "الجهاز فقط"],
        accentTone: "slate",
      },
      {
        id: "e-gan-charger",
        sku: "TP-GAN-06",
        category: "power",
        title: { ar: "شاحن GaN بقوة 100W بـ 4 منافذ سريعة", en: "100W 4-Port GaN Wall Hub" },
        subtitle: {
          ar: "يشحن اللاب توب وجهازين موبايل في وقت واحد بأمان حراري",
          en: "Simultaneously fast-charges laptops, tablets, and phones safely",
        },
        priceUsd: 39,
        variants: ["مقبس ثلاثي (خليج)", "مقبس ثنائي (مصر)"],
        accentTone: "platinum",
      },
    ],
  },
];

export function getStoreDemoByNiche(niche: string): StoreDemoConfig | undefined {
  return STORE_DEMOS.find((d) => d.niche === niche);
}
