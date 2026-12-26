export type AuraCategory = "all" | "coats" | "tops" | "footwear";

export interface AuraColorOption {
  id: string;
  label: { ar: string; en: string };
  hex: string;
  cssFilter: string;
}

export interface AuraProduct {
  id: string;
  sku: string;
  category: Exclude<AuraCategory, "all">;
  title: { ar: string; en: string };
  subtitle: { ar: string; en: string };
  fabricNote: { ar: string; en: string };
  careNote: { ar: string; en: string };
  priceUsd: number;
  compareAtUsd?: number;
  stockCount: number;
  tryOnEligible?: boolean;
  tryOnImages?: {
    man: string;
    woman: string;
  };
  image: string;
  badge?: { ar: string; en: string };
  colors: AuraColorOption[];
  sizes: string[];
}

export interface AuraOrderItemSummary {
  title: string;
  size: string;
  color: string;
  qty: number;
}

export interface AuraOrder {
  id: string;
  customerName: string;
  phone: string;
  city: string;
  paymentMethod: "cod" | "apple_mada" | "tabby";
  totalUsd: number;
  status: "new" | "confirmed" | "shipped";
  createdAt: string;
  items: AuraOrderItemSummary[];
}

export interface AuraTelemetryEvent {
  id: string;
  event: string;
  channel: string;
  detail: string;
  timestamp: string;
}

export const AURA_CATEGORIES: Array<{
  id: AuraCategory;
  label: { ar: string; en: string };
}> = [
  { id: "all", label: { ar: "الكبسولة الكاملة", en: "ALL CAPSULE" } },
  { id: "coats", label: { ar: "معاطف وبليزرات", en: "OUTERWEAR" } },
  { id: "tops", label: { ar: "تريكو وقمصان", en: "KNIT & SHIRTS" } },
  { id: "footwear", label: { ar: "أحذية وحقائب", en: "FOOTWEAR & BAGS" } },
];

export const AURA_PRODUCTS: AuraProduct[] = [
  {
    id: "aura-coat-tailored",
    sku: "AUR-2035-CT",
    category: "coats",
    title: {
      ar: "معطف ألاباستر المعماري",
      en: "Tailored Alabaster Coat",
    },
    subtitle: {
      ar: "قصّة منحوتة من الصوف الخفيف الممشّط ببطانة حريرية متماسكة",
      en: "Sculptural double-faced virgin wool coat with concealed horn closure",
    },
    fabricNote: {
      ar: "85% صوف بكر فاخر · 15% كشمير تقني خفيف الوزن",
      en: "85% Virgin Merino Wool · 15% Cashmere Technical Blend",
    },
    careNote: {
      ar: "تنظيف جاف متخصص — ضمان ثبات القصّة والأكتاف لمدة 3 سنوات",
      en: "Dry clean only — 3-year architectural shoulder shape warranty",
    },
    priceUsd: 240,
    compareAtUsd: 310,
    stockCount: 18,
    tryOnEligible: true,
    tryOnImages: {
      man: "/demos/aura/model-man-coat.jpg",
      woman: "/demos/aura/model-woman-coat.jpg",
    },
    image: "/demos/aura/coat-tailored.jpg",
    badge: { ar: "القطعة الأيقونية", en: "SIGNATURE EDITION" },
    colors: [
      {
        id: "alabaster",
        label: { ar: "ألاباستر", en: "Alabaster" },
        hex: "#EAE7E1",
        cssFilter: "none",
      },
      {
        id: "obsidian",
        label: { ar: "أوبسيديان", en: "Obsidian" },
        hex: "#141519",
        cssFilter: "brightness(0.55) contrast(1.38) grayscale(0.9)",
      },
      {
        id: "stone",
        label: { ar: "حجري دافئ", en: "Warm Stone" },
        hex: "#B8B3AA",
        cssFilter: "brightness(0.88) sepia(0.24) contrast(1.06)",
      },
    ],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "aura-knit-arch",
    sku: "AUR-2035-KN",
    category: "tops",
    title: {
      ar: "تريكو معماري مضلّع ثقيل",
      en: "Architectural Ribbed Knit",
    },
    subtitle: {
      ar: "نسيج ثلاثي الأبعاد يحافظ على انسيابيته طوال اليوم دون تجعّد",
      en: "420gsm seamless 3D-knitted pearl merino with structured drape",
    },
    fabricNote: {
      ar: "100% قطن مصري مدمج بألياف الميرينو الباردة",
      en: "100% Combed Egyptian Cotton & Cool-Touch Merino Yarn",
    },
    careNote: {
      ar: "غسيل بارد لطيف — تجفيف مسطّح بعيداً عن الحرارة المباشرة",
      en: "Cold delicate cycle — dry flat to preserve 3D knit rib memory",
    },
    priceUsd: 145,
    stockCount: 24,
    tryOnEligible: true,
    tryOnImages: {
      man: "/demos/aura/model-man-knit.jpg",
      woman: "/demos/aura/model-woman-knit.jpg",
    },
    image: "/demos/aura/knit-architectural.jpg",
    badge: { ar: "إصدار الكبسولة", en: "CAPSULE DROP" },
    colors: [
      {
        id: "pearl",
        label: { ar: "لؤلؤي فضي", en: "Pearl" },
        hex: "#DCDFE4",
        cssFilter: "none",
      },
      {
        id: "carbon",
        label: { ar: "كربون داكن", en: "Carbon" },
        hex: "#1A1C22",
        cssFilter: "brightness(0.48) contrast(1.45) grayscale(1)",
      },
      {
        id: "sand",
        label: { ar: "رملي", en: "Sand" },
        hex: "#C8BFB3",
        cssFilter: "brightness(0.95) sepia(0.28) saturate(1.1)",
      },
    ],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "aura-sneaker-kinetic",
    sku: "AUR-2035-SN",
    category: "footwear",
    title: {
      ar: "سنيكر تيتانيوم مينيمال",
      en: "Kinetic Titanium Sneaker",
    },
    subtitle: {
      ar: "نعل هوائي منحوت وجلد طبيعي ناعم بلمسة معدن التيتانيوم المصقول",
      en: "Full-grain calfskin silhouette over a zero-gravity sculpted TPU sole",
    },
    fabricNote: {
      ar: "جلد طبيعي أملس + نعل مبطن ممتص للصدمات بوزن فائق الخفة",
      en: "Full-grain matte leather + brushed titanium heel stabilizer",
    },
    careNote: {
      ar: "طارد للبقع والرطوبة — مرفق مع كيس حماية قطني مزدوج",
      en: "Hydrophobic matte coating — includes woven cotton dust bag",
    },
    priceUsd: 195,
    compareAtUsd: 245,
    stockCount: 14,
    tryOnEligible: false,
    image: "/demos/aura/sneaker-kinetic.jpg",
    badge: { ar: "الأكثر مبيعاً", en: "MOST DEMANDED" },
    colors: [
      {
        id: "offwhite",
        label: { ar: "أوف وايت", en: "Off-White" },
        hex: "#F0EFEA",
        cssFilter: "none",
      },
      {
        id: "titanium",
        label: { ar: "تيتانيوم", en: "Titanium" },
        hex: "#AEB6C2",
        cssFilter: "brightness(0.84) contrast(1.15) hue-rotate(190deg) saturate(0.45)",
      },
      {
        id: "obsidian",
        label: { ar: "أسود مطفي", en: "Obsidian" },
        hex: "#141519",
        cssFilter: "brightness(0.52) contrast(1.42) grayscale(0.9)",
      },
    ],
    sizes: ["41", "42", "43", "44"],
  },
  {
    id: "aura-trench-obsidian",
    sku: "AUR-2035-TR",
    category: "coats",
    title: {
      ar: "ترنش أوبسيديان مونوليث",
      en: "Obsidian Monolith Trench",
    },
    subtitle: {
      ar: "تصميم مستقبلي مقاوم للمطر والرياح بقصّة طويلة متناغمة",
      en: "Matte storm-repellent gabardine trench with magnetic collar clasp",
    },
    fabricNote: {
      ar: "نسيج جبردين معالج ضد الماء والرياح مع خياطة داخلية مخفية",
      en: "Weather-sealed technical Japanese cotton gabardine, taped seams",
    },
    careNote: {
      ar: "تنظيف بالمسح اللطيف أو جاف — لا يحتاج للكي التقليدي",
      en: "Spot clean or gentle dry clean — wrinkle-recovery finish",
    },
    priceUsd: 290,
    compareAtUsd: 350,
    stockCount: 9,
    tryOnEligible: true,
    tryOnImages: {
      man: "/demos/aura/model-man-trench.jpg",
      woman: "/demos/aura/model-woman-trench.jpg",
    },
    image: "/demos/aura/trench-obsidian.jpg",
    badge: { ar: "إصدار محدود", en: "LIMITED RUN" },
    colors: [
      {
        id: "obsidian",
        label: { ar: "أوبسيديان", en: "Obsidian" },
        hex: "#111216",
        cssFilter: "none",
      },
      {
        id: "slate",
        label: { ar: "رمادي فضائي", en: "Space Slate" },
        hex: "#505660",
        cssFilter: "brightness(1.25) contrast(0.92)",
      },
      {
        id: "stone",
        label: { ar: "كربون دافئ", en: "Warm Charcoal" },
        hex: "#7A746C",
        cssFilter: "brightness(1.18) sepia(0.22)",
      },
    ],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "aura-shirt-linen",
    sku: "AUR-2035-SH",
    category: "tops",
    title: {
      ar: "قميص كتان رملي بأزرار مخفية",
      en: "Sand Linen Mandarin Shirt",
    },
    subtitle: {
      ar: "كتان طبيعي بارد بملمس مهوّى مثالي لأجواء الخليج ومصر",
      en: "Breathable Normandy flax linen tailored with a sleek concealed placket",
    },
    fabricNote: {
      ar: "100% كتان عضوي فاخر معالج لنعومة فائقة وتهوية مستمرة",
      en: "100% Organic Enzyme-Washed Linen built for warm climates",
    },
    careNote: {
      ar: "غسيل بارد لطيف — يزداد نعومة مع كل استخدام",
      en: "Cold gentle machine wash — softens beautifully after each wash",
    },
    priceUsd: 115,
    stockCount: 32,
    tryOnEligible: true,
    tryOnImages: {
      man: "/demos/aura/model-man-shirt.jpg",
      woman: "/demos/aura/model-woman-shirt.jpg",
    },
    image: "/demos/aura/shirt-linen.jpg",
    colors: [
      {
        id: "sand",
        label: { ar: "رملي دافئ", en: "Warm Sand" },
        hex: "#D6CBBF",
        cssFilter: "none",
      },
      {
        id: "pearl",
        label: { ar: "أبيض ناصع", en: "Optic White" },
        hex: "#F4F4F1",
        cssFilter: "brightness(1.14) saturate(0.22) contrast(1.06)",
      },
      {
        id: "carbon",
        label: { ar: "كربون", en: "Carbon" },
        hex: "#141519",
        cssFilter: "brightness(0.45) contrast(1.45) grayscale(1)",
      },
    ],
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "aura-bag-weekender",
    sku: "AUR-2035-BG",
    category: "footwear",
    title: {
      ar: "حقيبة سفر كربون وتيتانيوم",
      en: "Carbon Chrome Weekender",
    },
    subtitle: {
      ar: "جلد طبيعي أسود غير لامع مع مسكات تيتانيوم وجيب لاب توب 16 بوصة",
      en: "Matte pebbled calfskin duffle with brushed chrome hardware & 16-inch sleeve",
    },
    fabricNote: {
      ar: "جلد بقري مطفي مقاوم للخدش + أقفال معدنية من التيتانيوم المصقول",
      en: "Scratch-resistant matte calfskin + anodized titanium zip hardware",
    },
    careNote: {
      ar: "مناسبة لمقصورة الطائرات (Cabin Size) + حزام كتف قابل للإزالة",
      en: "Approved Cabin Carry-On size + detachable ergonomic strap",
    },
    priceUsd: 265,
    compareAtUsd: 320,
    stockCount: 11,
    tryOnEligible: false,
    image: "/demos/aura/bag-weekender.jpg",
    colors: [
      {
        id: "carbon",
        label: { ar: "كربون", en: "Carbon" },
        hex: "#141519",
        cssFilter: "none",
      },
      {
        id: "titanium",
        label: { ar: "تيتانيوم معدني", en: "Titanium" },
        hex: "#7C8490",
        cssFilter: "brightness(1.32) contrast(0.9)",
      },
    ],
    sizes: ["45L Cabin"],
  },
];

export const INITIAL_DEMO_ORDERS: AuraOrder[] = [
  {
    id: "AUR-904218",
    customerName: "فيصل القحطاني",
    phone: "+966 55 842 1904",
    city: "الرياض — حي الملقا",
    paymentMethod: "apple_mada",
    totalUsd: 510,
    status: "confirmed",
    createdAt: "منذ 18 دقيقة",
    items: [
      { title: "ترنش أوبسيديان مونوليث", size: "L", color: "أوبسيديان", qty: 1 },
      { title: "سنيكر تيتانيوم مينيمال", size: "43", color: "أوف وايت", qty: 1 },
    ],
  },
  {
    id: "AUR-904195",
    customerName: "سارة المنصوري",
    phone: "+971 50 319 4820",
    city: "دبي — داون تاون",
    paymentMethod: "tabby",
    totalUsd: 385,
    status: "new",
    createdAt: "منذ 42 دقيقة",
    items: [
      { title: "معطف ألاباستر المعماري", size: "M", color: "ألاباستر", qty: 1 },
      { title: "تريكو معماري مضلّع ثقيل", size: "M", color: "لؤلؤي فضي", qty: 1 },
    ],
  },
  {
    id: "AUR-904140",
    customerName: "كريم الشناوي",
    phone: "+20 100 648 9123",
    city: "القاهرة — التجمع الخامس",
    paymentMethod: "cod",
    totalUsd: 380,
    status: "shipped",
    createdAt: "منذ 3 ساعات",
    items: [
      { title: "قميص كتان رملي بأزرار مخفية", size: "L", color: "رملي دافئ", qty: 1 },
      { title: "حقيبة سفر كربون وتيتانيوم", size: "45L Cabin", color: "كربون", qty: 1 },
    ],
  },
];
