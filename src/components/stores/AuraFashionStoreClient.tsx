"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  Eye,
  Heart,
  Home,
  LayoutGrid,
  Minus,
  Moon,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Ruler,
  Search,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Store,
  Sun,
  Tag,
  Trash2,
  Truck,
  X,
} from "lucide-react";

type CurrencyCode = "EGP" | "SAR" | "AED" | "USD";
type DepartmentId = "all" | "outerwear" | "knitwear" | "trousers" | "accessories";
type SortOption = "featured" | "price-asc" | "price-desc" | "newest";
type PaymentMethod = "cod" | "card" | "installments";

interface ProductColor {
  name: string;
  hex: string;
}

interface FashionProduct {
  id: string;
  sku: string;
  department: Exclude<DepartmentId, "all">;
  departmentLabel: string;
  title: string;
  subtitle: string;
  description: string;
  fabric: string;
  care: string;
  priceUsd: number;
  compareAtUsd?: number;
  badge?: string;
  image: string;
  colors: ProductColor[];
  sizes: string[];
  isNew?: boolean;
  isFeatured?: boolean;
}

interface CartItem {
  key: string;
  product: FashionProduct;
  color: string;
  size: string;
  qty: number;
}

const CURRENCIES: Record<CurrencyCode, { label: string; symbol: string; rate: number }> = {
  EGP: { label: "ج.م", symbol: "ج.م", rate: 49.5 },
  SAR: { label: "ر.س", symbol: "ر.س", rate: 3.75 },
  AED: { label: "د.إ", symbol: "د.إ", rate: 3.67 },
  USD: { label: "$", symbol: "$", rate: 1 },
};

const FREE_SHIPPING_USD = 180;

function formatPrice(usd: number, currency: CurrencyCode): string {
  const cfg = CURRENCIES[currency];
  const amount = Math.round(usd * cfg.rate);
  if (currency === "USD") return `$${amount.toLocaleString("en-US")}`;
  return `${amount.toLocaleString("en-US")} ${cfg.symbol}`;
}

const HERO_SLIDES = [
  {
    id: "winter-2027",
    eyebrow: "مجموعة الشتاء المعماري 2027",
    title: "بساطة فائقة.\nتفصيل بدقة لا تُضاهى.",
    subtitle:
      "قطع مصممة من الصوف الكشميري والقطن العضوي بخطوط نظيفة مستوحاة من العمارة الحديثة — لتبقى خالدة في خزانتك.",
    image: "/demo/fashion/hero-editorial-1.jpg",
    ctaLabel: "تسوّق المجموعة الآن",
    secondaryLabel: "معاينة المعطف الرئيسي",
    featuredProductId: "aura-obsidian-overcoat",
    department: "outerwear" as DepartmentId,
  },
  {
    id: "linen-capsule",
    eyebrow: "كبسولة الكتان الإيطالي · إصدار محدود",
    title: "خفة استثنائية.\nأناقة كل يوم.",
    subtitle:
      "أقمشة طبيعية مسامية مقصوصة بانسيابية مدروسة تمنحك حضوراً راقياً من اجتماعات الصباح حتى أمسيات المدينة.",
    image: "/demo/fashion/hero-editorial-2.jpg",
    ctaLabel: "استكشف التريكو والبناطيل",
    secondaryLabel: "معاينة البنطلون المفصّل",
    featuredProductId: "aura-pleated-trousers",
    department: "trousers" as DepartmentId,
  },
];

const DEPARTMENTS: Array<{
  id: Exclude<DepartmentId, "all">;
  title: string;
  subtitle: string;
  countLabel: string;
  image: string;
}> = [
  {
    id: "outerwear",
    title: "معاطف وجواكت",
    subtitle: "صوف كشميري وتصميم معماري مقاوم للرياح",
    countLabel: "قطعتان مميزتان",
    image: "/demo/fashion/prod-coat.jpg",
  },
  {
    id: "knitwear",
    title: "تريكو وقمصان",
    subtitle: "صوف ميرينو ناعم وحياكة مضلّعة فاخرة",
    countLabel: "قطعة مميزة",
    image: "/demo/fashion/prod-knit.jpg",
  },
  {
    id: "trousers",
    title: "بناطيل مفصّلة",
    subtitle: "قصّات واسعة انسيابية بثنيات كلاسيكية",
    countLabel: "قطعة مميزة",
    image: "/demo/fashion/prod-trousers.jpg",
  },
  {
    id: "accessories",
    title: "أحذية وحقائب جلدية",
    subtitle: "جلد إيطالي طبيعي 100% بتشطيب يدوي",
    countLabel: "قطعتان مميزتان",
    image: "/demo/fashion/prod-sneaker.jpg",
  },
];

const PRODUCTS: FashionProduct[] = [
  {
    id: "aura-obsidian-overcoat",
    sku: "AU-OW-01",
    department: "outerwear",
    departmentLabel: "معاطف وجواكت",
    title: "معطف أوبسيديان صوف كشميري مزدوج",
    subtitle: "قصّة معمارية مستقيمة · 80% صوف طبيعي + 20% كشمير",
    description:
      "معطف طويل مزدوج الوجه مُحاك يدوياً بدون بطانة ثقيلة ليمنحك دفئاً متوازناً ووزناً خفيفاً على الكتفين، مع أزرار مخفية وجيوب جانبية مائلة.",
    fabric: "80% صوف ميرينو أسترالي · 20% كشمير طبيعي (520 GSM)",
    care: "تنظيف جاف متخصص فقط · يُحفظ على شماعة عريضة",
    priceUsd: 240,
    compareAtUsd: 295,
    badge: "الأكثر طلباً",
    image: "/demo/fashion/prod-coat.jpg",
    colors: [
      { name: "فحمي داكن", hex: "#1C1C1E" },
      { name: "رمادي حجري", hex: "#6E6E73" },
      { name: "أخضر صنوبري", hex: "#1B3B3A" },
    ],
    sizes: ["S", "M", "L", "XL"],
    isFeatured: true,
    isNew: true,
  },
  {
    id: "aura-pine-bomber",
    sku: "AU-OW-02",
    department: "outerwear",
    departmentLabel: "معاطف وجواكت",
    title: "جاكيت بومبر تقني مطفأ",
    subtitle: "نسيج مقاوم للماء · سحاب مخفي · ملمس حريري مطفأ",
    description:
      "جاكيت عصري بخطوط هندسية نظيفة وياقة منخفضة، مصنوع من نسيج ياباني تقني مقاوم للرذاذ مع بطانة مسامية لراحة طوال اليوم.",
    fabric: "100% نسيج تقني ياباني مطفأ مقاوم للماء",
    care: "غسيل بارد على برنامج لطيف · لا يُكوى بدرجة عالية",
    priceUsd: 165,
    badge: "إصدار جديد",
    image: "/demo/fashion/prod-jacket.jpg",
    colors: [
      { name: "أخضر صخري", hex: "#1D2F2F" },
      { name: "أسود مطفأ", hex: "#111113" },
    ],
    sizes: ["S", "M", "L", "XL"],
    isFeatured: true,
    isNew: true,
  },
  {
    id: "aura-merino-knit",
    sku: "AU-KN-01",
    department: "knitwear",
    departmentLabel: "تريكو وقمصان",
    title: "سويتر ميرينو بياقة مرتفعة مضلّعة",
    subtitle: "حياكة دقيقة ناعمة على البشرة · مثالي للتنسيق أسفل المعاطف",
    description:
      "قطعة أساسية لا غنى عنها في أي خزانة راقية، مصنوعة من خيوط صوف ميرينو فائقة النعومة بمرونة طبيعية تحافظ على شكلها بعد كل غسلة.",
    fabric: "100% صوف ميرينو إيطالي فائق النعومة (Extra-Fine)",
    care: "غسيل يدوي بماء بارد · يُجفف مفروداً بعيداً عن الشمس",
    priceUsd: 115,
    compareAtUsd: 140,
    badge: "خصم 18%",
    image: "/demo/fashion/prod-knit.jpg",
    colors: [
      { name: "إسبريسو داكن", hex: "#3A322E" },
      { name: "عاجي نقي", hex: "#EAE6DF" },
      { name: "أسود نقي", hex: "#141416" },
    ],
    sizes: ["S", "M", "L", "XL"],
    isFeatured: true,
  },
  {
    id: "aura-pleated-trousers",
    sku: "AU-TR-01",
    department: "trousers",
    departmentLabel: "بناطيل مفصّلة",
    title: "بنطلون صوف مفصّل بثنيات مزدوجة",
    subtitle: "قصّة واسعة انسيابية · كسرة وسطية حادة وثابتة",
    description:
      "بنطلون بتفصيل كلاسيكي حديث يمنحك طولاً وانسيابية في الحركة، مع خصر مريح وسحاب مخفي يناسب الإطلالات الرسمية والكاجوال الفاخر.",
    fabric: "96% صوف بارد مسامي · 4% إيلاستان للمرونة",
    care: "تنظيف جاف أو بخار لطيف للحفاظ على الكسرة",
    priceUsd: 130,
    badge: "الأكثر مبيعاً",
    image: "/demo/fashion/prod-trousers.jpg",
    colors: [
      { name: "رمادي حجري", hex: "#8E8E93" },
      { name: "فحمي", hex: "#2C2C2E" },
      { name: "رملي فاتح", hex: "#D1C7B7" },
    ],
    sizes: ["30", "32", "34", "36"],
    isFeatured: true,
  },
  {
    id: "aura-chalk-sneaker",
    sku: "AU-AC-01",
    department: "accessories",
    departmentLabel: "أحذية وحقائب جلدية",
    title: "سنيكرز جلد إيطالي طبيعي — طباشيري نقي",
    subtitle: "جلد طبيعي كامل الحبيبات · نعل مرن مبطن للراحة اليومية",
    description:
      "حذاء مينيمال خالٍ من الشعارات المزعجة، مصنوع يدوياً من جلد العجل الإيطالي الطبيعي ببطانة جلدية داخلية ونعل متين عالي الامتصاص.",
    fabric: "100% جلد عجل إيطالي طبيعي · نعل مطاطي مصبوب",
    care: "يُمسح بقطعة قماش رطبة وكريم عناية بالجلد الأبيض",
    priceUsd: 175,
    badge: "صناعة يدوية",
    image: "/demo/fashion/prod-sneaker.jpg",
    colors: [
      { name: "أبيض طباشيري", hex: "#F5F5F7" },
      { name: "رمادي فاتح", hex: "#D2D2D7" },
    ],
    sizes: ["40", "41", "42", "43", "44"],
    isFeatured: true,
    isNew: true,
  },
  {
    id: "aura-weekender-tote",
    sku: "AU-AC-02",
    department: "accessories",
    departmentLabel: "أحذية وحقائب جلدية",
    title: "حقيبة توت جلدية مهيكلة للعمل والسفر",
    subtitle: "تتسع للابتوب 16 بوصة · جلد محبب أسود مطفأ · إكسسوارات فضية",
    description:
      "حقيبة يومية وسفرية مصممة لتحفظ شكلها الهندسي الأنيق، مزودة بجيب مبطن للابتوب وجيوب داخلية منظمة وإغلاق مغناطيسي صامت.",
    fabric: "100% جلد إيطالي محبب طبيعي · بطانة قطنية داكنة",
    care: "تُحفظ داخل كيس القماش المرفق مع حشوة ورقية",
    priceUsd: 210,
    compareAtUsd: 250,
    badge: "إصدار محدود",
    image: "/demo/fashion/prod-bag.jpg",
    colors: [{ name: "أسود محبب", hex: "#141416" }],
    sizes: ["مقاس واحد"],
    isFeatured: true,
  },
];

const NAV_TABS = [
  { id: "hero", label: "الرئيسية", icon: Home },
  { id: "departments", label: "الأقسام", icon: LayoutGrid },
  { id: "catalog", label: "المتجر", icon: Store },
  { id: "wishlist", label: "المفضلة", icon: Heart },
  { id: "bag", label: "السلة", icon: ShoppingBag },
] as const;

export function AuraFashionStoreClient() {
  const [dark, setDark] = useState(false);
  const [currency, setCurrency] = useState<CurrencyCode>("EGP");
  const [currencyMenuOpen, setCurrencyMenuOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [activeDepartment, setActiveDepartment] = useState<DepartmentId>("all");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [sortMenuOpen, setSortMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [wishlist, setWishlist] = useState<string[]>(["aura-obsidian-overcoat"]);
  const [showWishlistOnly, setShowWishlistOnly] = useState(false);

  // Per-product selected color on card
  const [cardColors, setCardColors] = useState<Record<string, string>>(() => {
    const map: Record<string, string> = {};
    for (const p of PRODUCTS) map[p.id] = p.colors[0].name;
    return map;
  });

  // Quick View Modal
  const [quickViewProduct, setQuickViewProduct] = useState<FashionProduct | null>(null);
  const [qvColor, setQvColor] = useState("");
  const [qvSize, setQvSize] = useState("");
  const [qvQty, setQvQty] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  // Shopping Bag & Checkout Drawer
  const [bagOpen, setBagOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([
    {
      key: "aura-obsidian-overcoat__فحمي داكن__L",
      product: PRODUCTS[0],
      color: "فحمي داكن",
      size: "L",
      qty: 1,
    },
  ]);
  const [promoInput, setPromoInput] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState("");
  const [checkoutStep, setCheckoutStep] = useState<"bag" | "checkout" | "confirmed">("bag");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerCity, setCustomerCity] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
  const [orderRef, setOrderRef] = useState("");

  // Toast feedback
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  // Mobile 60fps Curved-Notch Bottom Nav
  const [activeNavTab, setActiveNavTab] = useState<(typeof NAV_TABS)[number]["id"]>("hero");
  const scrollLockUntil = useRef<number>(0);

  // Isolate from parent website's global `html.dark` CSS overrides
  useEffect(() => {
    const html = document.documentElement;
    const hadDark = html.classList.contains("dark");
    if (hadDark) html.classList.remove("dark");

    const observer = new MutationObserver(() => {
      if (html.classList.contains("dark")) {
        html.classList.remove("dark");
      }
    });
    observer.observe(html, { attributes: true, attributeFilter: ["class"] });

    return () => {
      observer.disconnect();
      if (hadDark) html.classList.add("dark");
    };
  }, []);

  // Auto-playing editorial hero showcase
  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isAutoPlaying]);

  // Scroll-spy for mobile bottom nav
  useEffect(() => {
    const onScroll = () => {
      if (Date.now() < scrollLockUntil.current) return;
      const catalogEl = document.getElementById("store-catalog");
      const deptEl = document.getElementById("store-departments");
      const y = window.scrollY + 260;
      if (catalogEl && y >= catalogEl.offsetTop) {
        setActiveNavTab(showWishlistOnly ? "wishlist" : "catalog");
      } else if (deptEl && y >= deptEl.offsetTop) {
        setActiveNavTab("departments");
      } else {
        setActiveNavTab("hero");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [showWishlistOnly]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastMsg(null), 2600);
  };

  const openQuickView = (product: FashionProduct) => {
    setQuickViewProduct(product);
    setQvColor(cardColors[product.id] || product.colors[0].name);
    setQvSize(product.sizes[1] || product.sizes[0]);
    setQvQty(1);
    setSizeGuideOpen(false);
  };

  const addToCart = (product: FashionProduct, color: string, size: string, qty = 1) => {
    const key = `${product.id}__${color}__${size}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...prev, { key, product, color, size, qty }];
    });
    setCheckoutStep("bag");
    showToast(`تمت إضافة «${product.title}» (${size}) إلى السلة`);
  };

  const updateCartQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      showToast(exists ? "تمت الإزالة من المفضلة" : "تم الحفظ في المفضلة");
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];
    if (showWishlistOnly) {
      list = list.filter((p) => wishlist.includes(p.id));
    }
    if (activeDepartment !== "all") {
      list = list.filter((p) => p.department === activeDepartment);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.departmentLabel.toLowerCase().includes(q)
      );
    }
    if (sortBy === "price-asc") list.sort((a, b) => a.priceUsd - b.priceUsd);
    if (sortBy === "price-desc") list.sort((a, b) => b.priceUsd - a.priceUsd);
    if (sortBy === "newest") list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    return list;
  }, [activeDepartment, searchQuery, sortBy, showWishlistOnly, wishlist]);

  const cartCount = useMemo(() => cart.reduce((acc, i) => acc + i.qty, 0), [cart]);
  const subtotalUsd = useMemo(
    () => cart.reduce((acc, i) => acc + i.product.priceUsd * i.qty, 0),
    [cart]
  );
  const discountUsd = promoApplied ? subtotalUsd * 0.1 : 0;
  const shippingUsd = subtotalUsd >= FREE_SHIPPING_USD || subtotalUsd === 0 ? 0 : 12;
  const totalUsd = Math.max(0, subtotalUsd - discountUsd + shippingUsd);
  const shippingProgress = Math.min(100, Math.round((subtotalUsd / FREE_SHIPPING_USD) * 100));
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_USD - subtotalUsd);

  const handleApplyPromo = () => {
    if (promoInput.trim().toUpperCase() === "ELGARHY10") {
      setPromoApplied(true);
      setPromoError("");
      showToast("تم تفعيل كود الخصم 10% بنجاح");
    } else {
      setPromoApplied(false);
      setPromoError("جرّب الكود التجريبي: ELGARHY10");
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) return;
    const code = `AURA-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderRef(code);
    setCheckoutStep("confirmed");
  };

  const scrollToSection = (id: string) => {
    scrollLockUntil.current = Date.now() + 750;
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleMobileNavTap = (tabId: (typeof NAV_TABS)[number]["id"]) => {
    setActiveNavTab(tabId);
    if (tabId === "bag") {
      setBagOpen(true);
      return;
    }
    if (tabId === "wishlist") {
      setShowWishlistOnly(true);
      setActiveDepartment("all");
      scrollToSection("store-catalog");
      return;
    }
    setShowWishlistOnly(false);
    if (tabId === "hero") {
      scrollLockUntil.current = Date.now() + 750;
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (tabId === "departments") {
      scrollToSection("store-departments");
    } else if (tabId === "catalog") {
      scrollToSection("store-catalog");
    }
  };

  const activeTabIndex = Math.max(
    0,
    NAV_TABS.findIndex((t) => t.id === activeNavTab)
  );
  // In RTL flex-row, index 0 is on the far right (90% from left), index 4 is on the far left (10% from left)
  const notchPercentFromLeft = 90 - activeTabIndex * 20;

  const currentSlide = HERO_SLIDES[activeSlide];

  // Pure Apple Minimal color tokens
  const pageBg = dark ? "!bg-[#000000] !text-[#F5F5F7]" : "!bg-[#FFFFFF] !text-[#1D1D1F]";
  const surfaceBg = dark ? "!bg-[#111113]" : "!bg-[#F5F5F7]";
  const cardBg = dark ? "!bg-[#161618]" : "!bg-[#F5F5F7]";
  const elevatedBg = dark ? "!bg-[#1C1C1E]" : "!bg-[#FFFFFF]";
  const borderCol = dark ? "!border-white/10" : "!border-black/[0.08]";
  const mutedText = dark ? "!text-[#98989D]" : "!text-[#6E6E73]";
  const accentText = dark ? "!text-[#5EEAD4]" : "!text-[#0F4C4C]";
  const primaryBtn = dark
    ? "!bg-[#F5F5F7] !text-[#000000] hover:!bg-white"
    : "!bg-[#1D1D1F] !text-[#FFFFFF] hover:!bg-[#000000]";
  const secondaryBtn = dark
    ? "!bg-white/10 !text-[#F5F5F7] hover:!bg-white/15 !border !border-white/12"
    : "!bg-[#F5F5F7] !text-[#1D1D1F] hover:!bg-[#E8E8ED] !border !border-black/[0.08]";

  const whatsappSummary = encodeURIComponent(
    `مرحباً دار أورا، أرغب بتأكيد طلبي رقم ${orderRef}\nالاسم: ${customerName}\nالمدينة: ${customerCity || "القاهرة"}\nالإجمالي: ${formatPrice(totalUsd, currency)}\nعدد القطع: ${cartCount}`
  );

  return (
    <div
      dir="rtl"
      className={`min-h-screen antialiased selection:bg-[#0F4C4C] selection:text-white transition-colors duration-300 ${pageBg}`}
      style={{ fontFamily: "'Readex Pro', 'Cairo', system-ui, -apple-system, sans-serif" }}
    >
      {/* Top Minimal Announcement Strip */}
      <div
        className={`border-b text-center text-[12px] font-medium py-2 px-4 ${
          dark
            ? "!bg-[#111113] !text-[#D1D1D6] !border-white/10"
            : "!bg-[#F5F5F7] !text-[#1D1D1F] !border-black/[0.06]"
        }`}
      >
        <div className="mx-auto max-w-[1280px] flex items-center justify-between gap-3">
          <span className="truncate">
            شحن سريع مجاني للطلبات فوق {formatPrice(FREE_SHIPPING_USD, currency)} · استخدم كود{" "}
            <strong className="font-mono tracking-wider">ELGARHY10</strong> لخصم 10%
          </span>
          <Link
            href="/courses/free-ai-coding-websites"
            className={`hidden sm:inline-flex items-center gap-1 shrink-0 text-[12px] font-semibold underline-offset-4 hover:underline ${mutedText}`}
          >
            <span>العودة للمنصة</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Apple-Style Sticky Minimal Navigation Header */}
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur-2xl transition-colors ${
          dark
            ? "!bg-black/80 !border-white/10"
            : "!bg-white/82 !border-black/[0.08]"
        }`}
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Brand Mark */}
          <button
            type="button"
            onClick={() => {
              setShowWishlistOnly(false);
              setActiveDepartment("all");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-2.5 text-right group"
          >
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-black tracking-tighter transition-transform group-hover:scale-105 ${
                dark ? "!bg-[#F5F5F7] !text-black" : "!bg-[#1D1D1F] !text-white"
              }`}
            >
              AU
            </span>
            <div className="leading-tight">
              <div className="text-[15px] font-extrabold tracking-tight">دار أورا للأزياء</div>
              <div className={`text-[10px] font-semibold tracking-[0.16em] uppercase ${mutedText}`}>
                AURA ATELIER
              </div>
            </div>
          </button>

          {/* Desktop Center Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {[
              { id: "all" as DepartmentId, label: "الكل" },
              { id: "outerwear" as DepartmentId, label: "معاطف وجواكت" },
              { id: "knitwear" as DepartmentId, label: "تريكو وقمصان" },
              { id: "trousers" as DepartmentId, label: "بناطيل مفصّلة" },
              { id: "accessories" as DepartmentId, label: "أحذية وحقائب" },
            ].map((item) => {
              const active = !showWishlistOnly && activeDepartment === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setShowWishlistOnly(false);
                    setActiveDepartment(item.id);
                    scrollToSection("store-catalog");
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-[13px] font-semibold transition-all ${
                    active
                      ? dark
                        ? "!bg-[#F5F5F7] !text-black"
                        : "!bg-[#1D1D1F] !text-white"
                      : `${mutedText} hover:opacity-100`
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Controls: Search, Currency, Theme, Wishlist, Bag */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Search Toggle */}
            <button
              type="button"
              aria-label="بحث في المتجر"
              onClick={() => setSearchOpen((v) => !v)}
              className={`h-9 w-9 rounded-full flex items-center justify-center transition-colors ${secondaryBtn}`}
            >
              <Search className="h-4 w-4" />
            </button>

            {/* Custom Apple-Style Currency Dropdown (Zero native select arrows!) */}
            <div className="relative">
              <button
                type="button"
                aria-label="العملة"
                onClick={() => setCurrencyMenuOpen((v) => !v)}
                className={`h-9 px-3 rounded-full inline-flex items-center gap-1.5 text-[12px] font-bold transition-colors ${secondaryBtn}`}
              >
                <span>{CURRENCIES[currency].label}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${mutedText} ${
                    currencyMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {currencyMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setCurrencyMenuOpen(false)}
                  />
                  <div
                    className={`absolute left-0 mt-2 z-50 w-28 rounded-2xl p-1.5 border shadow-2xl ${elevatedBg} ${borderCol}`}
                  >
                    {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => {
                      const active = currency === code;
                      return (
                        <button
                          key={code}
                          type="button"
                          onClick={() => {
                            setCurrency(code);
                            setCurrencyMenuOpen(false);
                          }}
                          className={`w-full h-8 px-3 rounded-xl text-[12px] font-bold flex items-center justify-between transition-colors ${
                            active
                              ? primaryBtn
                              : dark
                                ? "!text-[#F5F5F7] hover:!bg-white/10"
                                : "!text-[#1D1D1F] hover:!bg-black/5"
                          }`}
                        >
                          <span>{CURRENCIES[code].label}</span>
                          {active && <Check className="h-3.5 w-3.5" />}
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>

            {/* Light / Dark Toggle */}
            <button
              type="button"
              aria-label="تبديل الوضع الليلي والنهاري"
              onClick={() => setDark((d) => !d)}
              className={`h-9 w-9 rounded-full flex items-center justify-center transition-colors ${secondaryBtn}`}
            >
              {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* Wishlist Button (Desktop) */}
            <button
              type="button"
              aria-label="المفضلة"
              onClick={() => {
                setShowWishlistOnly((v) => !v);
                scrollToSection("store-catalog");
              }}
              className={`hidden sm:flex relative h-9 w-9 rounded-full items-center justify-center transition-colors ${
                showWishlistOnly ? primaryBtn : secondaryBtn
              }`}
            >
              <Heart className={`h-4 w-4 ${showWishlistOnly ? "fill-current" : ""}`} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -left-1 h-4 min-w-4 px-1 rounded-full bg-[#0F4C4C] text-white text-[10px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Shopping Bag Button */}
            <button
              type="button"
              onClick={() => {
                setCheckoutStep("bag");
                setBagOpen(true);
              }}
              className={`h-9 px-3.5 rounded-full flex items-center gap-2 text-[13px] font-bold transition-all ${primaryBtn}`}
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">السلة</span>
              <span
                className={`h-5 min-w-5 px-1.5 rounded-full text-[11px] font-extrabold flex items-center justify-center ${
                  dark ? "!bg-black !text-white" : "!bg-white !text-[#1D1D1F]"
                }`}
              >
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Expandable Instant Search Bar */}
        {searchOpen && (
          <div className={`border-t px-4 py-3 ${borderCol} ${elevatedBg}`}>
            <div className="mx-auto max-w-[720px] relative flex items-center">
              <Search className={`absolute right-4 h-4 w-4 ${mutedText}`} />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowWishlistOnly(false);
                }}
                placeholder="ابحث عن: معطف، كشمير، بومبر، بنطلون، سنيكرز، حقيبة..."
                className={`w-full h-11 rounded-full pr-11 pl-11 text-[14px] font-medium focus:outline-none border ${borderCol} ${
                  dark
                    ? "!bg-[#111113] !text-[#F5F5F7] placeholder:!text-[#98989D]"
                    : "!bg-[#F5F5F7] !text-[#1D1D1F] placeholder:!text-[#6E6E73]"
                }`}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className={`absolute left-3.5 p-1 rounded-full ${mutedText}`}
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* 1. AUTO-PLAYING EDITORIAL APPLE-GRADE HERO SHOWCASE */}
      <section className="mx-auto max-w-[1280px] px-4 sm:px-6 pt-5 sm:pt-7 pb-10">
        <div
          className={`relative overflow-hidden rounded-[28px] sm:rounded-[36px] min-h-[520px] sm:min-h-[600px] flex items-end border ${borderCol}`}
        >
          {/* Cross-fading 8K Lookbook Images */}
          {HERO_SLIDES.map((slide, idx) => (
            <img
              key={slide.id}
              src={slide.image}
              alt={slide.eyebrow}
              className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-1000 ease-out ${
                idx === activeSlide
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-[1.03] pointer-events-none"
              }`}
            />
          ))}

          {/* Clean Subtle Architectural Scrim (Not an AI gradient — pure neutral cinema legibility) */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(270deg, rgba(10,10,12,0.78) 0%, rgba(10,10,12,0.42) 48%, rgba(10,10,12,0.12) 100%)",
            }}
          />

          {/* Top Floating Slide Controls (Play/Pause + Counter) */}
          <div className="absolute top-5 left-5 right-5 z-10 flex items-center justify-between">
            <span className="inline-flex items-center gap-2 rounded-full bg-black/45 backdrop-blur-md border border-white/15 px-3.5 py-1.5 text-[12px] font-semibold text-white">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>{currentSlide.eyebrow}</span>
            </span>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label={isAutoPlaying ? "إيقاف العرض التلقائي" : "تشغيل العرض التلقائي"}
                onClick={() => setIsAutoPlaying((v) => !v)}
                className="h-9 w-9 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-white flex items-center justify-center hover:bg-black/65 transition-colors"
              >
                {isAutoPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                aria-label="الشريحة السابقة"
                onClick={() =>
                  setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                }
                className="h-9 w-9 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-white flex items-center justify-center hover:bg-black/65 transition-colors"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="الشريحة التالية"
                onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
                className="h-9 w-9 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-white flex items-center justify-center hover:bg-black/65 transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Editorial Copy + CTAs */}
          <div className="relative z-10 w-full p-6 sm:p-12 md:p-14 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <div className="max-w-xl text-white">
              <h1 className="text-[34px] sm:text-[52px] font-black leading-[1.12] tracking-tight whitespace-pre-line">
                {currentSlide.title}
              </h1>
              <p className="mt-4 text-[15px] sm:text-[17px] leading-relaxed text-white/85 font-normal">
                {currentSlide.subtitle}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowWishlistOnly(false);
                    setActiveDepartment(currentSlide.department);
                    scrollToSection("store-catalog");
                  }}
                  className="h-12 px-6 rounded-full !bg-white !text-[#1D1D1F] text-[14px] font-extrabold inline-flex items-center gap-2.5 hover:!bg-[#F5F5F7] transition-all"
                >
                  <span>{currentSlide.ctaLabel}</span>
                  <span className="h-6 w-6 rounded-full bg-[#1D1D1F] text-white flex items-center justify-center">
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const p = PRODUCTS.find((item) => item.id === currentSlide.featuredProductId);
                    if (p) openQuickView(p);
                  }}
                  className="h-12 px-5 rounded-full !bg-white/15 backdrop-blur-md !border !border-white/25 !text-white text-[14px] font-bold hover:!bg-white/25 transition-all"
                >
                  {currentSlide.secondaryLabel}
                </button>
              </div>
            </div>

            {/* Minimal Progress Bars */}
            <div className="flex items-center gap-2.5 self-start md:self-end">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`عرض ${s.eyebrow}`}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    idx === activeSlide ? "w-12 !bg-white" : "w-5 !bg-white/40 hover:!bg-white/70"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* 4-Column Radiant Photo-Backed Luxury E-Commerce Feature Cards */}
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[
            {
              tag: "EXPRESS 48H",
              title: "توصيل سريع خلال 48 ساعة",
              sub: "تغليف فاخر لمصر والسعودية والإمارات",
              image: "/demo/fashion/feat-delivery.jpg",
            },
            {
              tag: "14-DAY FIT",
              title: "استبدال مجاني خلال 14 يوماً",
              sub: "تجربة مقاس مريحة بدون أي قلق",
              image: "/demo/fashion/feat-exchange.jpg",
            },
            {
              tag: "PURE CRAFT",
              title: "خامات طبيعية معتمدة 100%",
              sub: "صوف كشمير أسترالي وجلد إيطالي",
              image: "/demo/fashion/feat-materials.jpg",
            },
            {
              tag: "SECURE PAY",
              title: "دفع مرن ومشفّر بالكامل",
              sub: "عند الاستلام أو بطاقة أو تقسيط",
              image: "/demo/fashion/feat-payment.jpg",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className={`group relative overflow-hidden rounded-[22px] sm:rounded-[26px] min-h-[155px] sm:min-h-[175px] border flex items-end ${borderCol}`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(10,10,12,0.10) 0%, rgba(10,10,12,0.55) 55%, rgba(10,10,12,0.88) 100%)",
                }}
              />
              <div className="relative z-10 p-3.5 sm:p-4 text-white w-full">
                <span className="inline-block rounded-full bg-white/18 backdrop-blur-md border border-white/20 px-2.5 py-0.5 text-[9px] font-bold tracking-[0.14em] uppercase text-white/95">
                  {item.tag}
                </span>
                <div className="mt-1.5 text-[13px] sm:text-[14px] font-black leading-snug text-white">
                  {item.title}
                </div>
                <div className="mt-0.5 text-[11px] leading-snug text-white/85">
                  {item.sub}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. EDITORIAL VISUAL DEPARTMENTS BENTO (تقسيم المتجر باحترافية) */}
      <section id="store-departments" className="mx-auto max-w-[1280px] px-4 sm:px-6 py-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div>
            <p className={`text-[12px] font-bold tracking-[0.14em] uppercase ${accentText}`}>
              CURATED DEPARTMENTS
            </p>
            <h2 className="mt-1 text-[28px] sm:text-[36px] font-black tracking-tight">
              تسوّق حسب القسم.
            </h2>
          </div>
          <p className={`text-[14px] max-w-md ${mutedText}`}>
            تنقل سلس بين أقسام المتجر — اضغط على أي قسم لعرض قطعه وتنسيقاته فوراً.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {DEPARTMENTS.map((dept) => {
            const isSelected = !showWishlistOnly && activeDepartment === dept.id;
            return (
              <button
                key={dept.id}
                type="button"
                onClick={() => {
                  setShowWishlistOnly(false);
                  setActiveDepartment(dept.id);
                  scrollToSection("store-catalog");
                }}
                className={`group relative overflow-hidden rounded-[26px] aspect-[4/5] text-right border transition-all duration-300 ${
                  isSelected
                    ? "ring-2 ring-[#0F4C4C] border-[#0F4C4C]"
                    : `${borderCol} hover:-translate-y-1`
                }`}
              >
                <img
                  src={dept.image}
                  alt={dept.title}
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(0,0,0,0.02) 40%, rgba(0,0,0,0.76) 100%)",
                  }}
                />
                <div className="absolute top-4 right-4">
                  <span className="rounded-full !bg-white/92 backdrop-blur-md px-3 py-1 text-[11px] font-bold !text-[#1D1D1F]">
                    {dept.countLabel}
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3 text-white">
                  <div>
                    <h3 className="text-[20px] font-black leading-tight">{dept.title}</h3>
                    <p className="mt-1 text-[12px] text-white/80 line-clamp-2">{dept.subtitle}</p>
                  </div>
                  <span className="h-9 w-9 shrink-0 rounded-full !bg-white !text-[#1D1D1F] flex items-center justify-center transition-transform group-hover:-translate-x-1">
                    <ArrowLeft className="h-4 w-4" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. FULL INTERACTIVE STORE CATALOG (عرض المنتجات + فلترة + إضافة سريعة) */}
      <section id="store-catalog" className="mx-auto max-w-[1280px] px-4 sm:px-6 py-10 pb-28 sm:pb-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
          <div>
            <p className={`text-[12px] font-bold tracking-[0.14em] uppercase ${accentText}`}>
              {showWishlistOnly ? "SAVED WISHLIST" : "THE COLLECTION"}
            </p>
            <h2 className="mt-1 text-[28px] sm:text-[36px] font-black tracking-tight">
              {showWishlistOnly ? "القطع المحفوظة في مفضلتك." : "كل القطع المختارة."}
            </h2>
          </div>

          {/* Filter Pills + Sort */}
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "all", label: "الكل" },
                { id: "outerwear", label: "معاطف وجواكت" },
                { id: "knitwear", label: "تريكو" },
                { id: "trousers", label: "بناطيل" },
                { id: "accessories", label: "أحذية وحقائب" },
              ] as Array<{ id: DepartmentId; label: string }>
            ).map((tab) => {
              const active = !showWishlistOnly && activeDepartment === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setShowWishlistOnly(false);
                    setActiveDepartment(tab.id);
                  }}
                  className={`h-9 px-4 rounded-full text-[13px] font-bold transition-all ${
                    active ? primaryBtn : secondaryBtn
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}

            {/* Custom Apple Sort Dropdown (Zero native select arrows!) */}
            <div className="relative mr-auto sm:mr-0">
              <button
                type="button"
                aria-label="ترتيب المنتجات"
                onClick={() => setSortMenuOpen((v) => !v)}
                className={`h-9 px-3.5 rounded-full inline-flex items-center gap-2 text-[12px] font-bold transition-colors ${secondaryBtn}`}
              >
                <SlidersHorizontal className={`h-3.5 w-3.5 ${mutedText}`} />
                <span>
                  {sortBy === "featured"
                    ? "الأكثر تميزاً"
                    : sortBy === "newest"
                      ? "الأحدث وصولاً"
                      : sortBy === "price-asc"
                        ? "الأقل سعراً"
                        : "الأعلى سعراً"}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${mutedText} ${
                    sortMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {sortMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setSortMenuOpen(false)}
                  />
                  <div
                    className={`absolute left-0 mt-2 z-50 w-44 rounded-2xl p-1.5 border shadow-2xl ${elevatedBg} ${borderCol}`}
                  >
                    {(
                      [
                        { id: "featured", label: "الأكثر تميزاً" },
                        { id: "newest", label: "الأحدث وصولاً" },
                        { id: "price-asc", label: "السعر: من الأقل للأعلى" },
                        { id: "price-desc", label: "السعر: من الأعلى للأقل" },
                      ] as Array<{ id: SortOption; label: string }>
                    ).map((opt) => {
                      const active = sortBy === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setSortBy(opt.id);
                            setSortMenuOpen(false);
                          }}
                          className={`w-full h-9 px-3 rounded-xl text-[12px] font-bold flex items-center justify-between transition-colors ${
                            active
                              ? primaryBtn
                              : dark
                                ? "!text-[#F5F5F7] hover:!bg-white/10"
                                : "!text-[#1D1D1F] hover:!bg-black/5"
                          }`}
                        >
                          <span>{opt.label}</span>
                          {active && <Check className="h-3.5 w-3.5" />}
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className={`rounded-[28px] p-12 text-center border ${surfaceBg} ${borderCol}`}>
            <p className="text-[18px] font-bold">لا توجد قطع مطابقة لبحثك حالياً.</p>
            <button
              type="button"
              onClick={() => {
                setShowWishlistOnly(false);
                setActiveDepartment("all");
                setSearchQuery("");
              }}
              className={`mt-4 h-10 px-6 rounded-full text-[13px] font-bold ${primaryBtn}`}
            >
              عرض جميع القطع
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => {
              const isWished = wishlist.includes(product.id);
              const selectedColor = cardColors[product.id] || product.colors[0].name;

              return (
                <article
                  key={product.id}
                  className={`group rounded-[28px] overflow-hidden border transition-all duration-300 flex flex-col ${elevatedBg} ${borderCol} hover:shadow-xl`}
                >
                  {/* 4:5 Studio Image Container */}
                  <div className={`relative aspect-[4/5] overflow-hidden ${cardBg}`}>
                    <img
                      src={product.image}
                      alt={product.title}
                      onClick={() => openQuickView(product)}
                      className="h-full w-full object-cover object-center cursor-pointer transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Top Row: Badge + Wishlist */}
                    <div className="absolute top-3.5 right-3.5 left-3.5 flex items-center justify-between">
                      {product.badge ? (
                        <span className="rounded-full bg-[#1D1D1F]/88 backdrop-blur-md px-3 py-1 text-[11px] font-bold text-white">
                          {product.badge}
                        </span>
                      ) : (
                        <span />
                      )}
                      <button
                        type="button"
                        aria-label="حفظ في المفضلة"
                        onClick={() => toggleWishlist(product.id)}
                        className={`h-9 w-9 rounded-full backdrop-blur-md flex items-center justify-center transition-all ${
                          isWished
                            ? "!bg-[#1D1D1F] !text-white"
                            : "!bg-white/88 !text-[#1D1D1F] hover:!bg-white"
                        }`}
                      >
                        <Heart className={`h-4 w-4 ${isWished ? "fill-current" : ""}`} />
                      </button>
                    </div>

                    {/* Hover/Touch Quick-Add Size Bar (100% immune to parent dark CSS) */}
                    <div
                      className={`absolute inset-x-3 bottom-3 rounded-2xl backdrop-blur-xl p-2.5 shadow-lg border translate-y-0 sm:translate-y-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 transition-all duration-300 ${
                        dark
                          ? "!bg-[#1C1C1E]/95 !border-white/15"
                          : "!bg-white/95 !border-black/[0.08]"
                      }`}
                    >
                      <div className="flex items-center justify-between px-1 mb-1.5">
                        <span
                          className={`text-[11px] font-bold ${
                            dark ? "!text-[#F5F5F7]" : "!text-[#1D1D1F]"
                          }`}
                        >
                          إضافة سريعة بالمقاس:
                        </span>
                        <button
                          type="button"
                          onClick={() => openQuickView(product)}
                          className={`inline-flex items-center gap-1 text-[11px] font-bold hover:underline ${accentText}`}
                        >
                          <Eye className="h-3 w-3" />
                          <span>تفاصيل</span>
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {product.sizes.map((size) => (
                          <button
                            key={size}
                            type="button"
                            onClick={() => addToCart(product, selectedColor, size, 1)}
                            className={`flex-1 min-w-[38px] h-8 rounded-xl text-[12px] font-bold transition-colors ${
                              dark
                                ? "!bg-[#2C2C2E] !text-[#F5F5F7] hover:!bg-[#F5F5F7] hover:!text-[#000000]"
                                : "!bg-[#F5F5F7] !text-[#1D1D1F] hover:!bg-[#1D1D1F] hover:!text-[#FFFFFF]"
                            }`}
                          >
                            {size}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-[11px] font-bold ${mutedText}`}>
                        {product.departmentLabel}
                      </span>
                      {/* Interactive Color Swatches */}
                      <div className="flex items-center gap-1.5">
                        {product.colors.map((c) => {
                          const activeColor = selectedColor === c.name;
                          return (
                            <button
                              key={c.name}
                              type="button"
                              title={c.name}
                              onClick={() =>
                                setCardColors((prev) => ({ ...prev, [product.id]: c.name }))
                              }
                              className={`h-4 w-4 rounded-full border transition-transform ${
                                activeColor
                                  ? "scale-110 ring-2 ring-[#0F4C4C] ring-offset-1"
                                  : "border-black/20"
                              }`}
                              style={{ backgroundColor: c.hex }}
                            />
                          );
                        })}
                      </div>
                    </div>

                    <h3
                      onClick={() => openQuickView(product)}
                      className="mt-2 text-[17px] font-extrabold leading-snug cursor-pointer hover:opacity-80"
                    >
                      {product.title}
                    </h3>
                    <p className={`mt-1 text-[13px] line-clamp-2 ${mutedText}`}>
                      {product.subtitle}
                    </p>

                    <div className="mt-auto pt-4 flex items-center justify-between gap-3">
                      <div className="flex items-baseline gap-2">
                        <span className="text-[18px] font-black">
                          {formatPrice(product.priceUsd, currency)}
                        </span>
                        {product.compareAtUsd && (
                          <span className={`text-[13px] line-through ${mutedText}`}>
                            {formatPrice(product.compareAtUsd, currency)}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => openQuickView(product)}
                        className={`h-9 px-4 rounded-full text-[12px] font-bold transition-colors ${secondaryBtn}`}
                      >
                        معاينة وشراء
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Clean Minimal Footer */}
      <footer className={`border-t py-10 pb-28 sm:pb-12 ${borderCol} ${surfaceBg}`}>
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px]">
          <div className="flex items-center gap-2.5">
            <span
              className={`h-8 w-8 rounded-full flex items-center justify-center text-[11px] font-black ${
                dark ? "!bg-[#F5F5F7] !text-black" : "!bg-[#1D1D1F] !text-white"
              }`}
            >
              AU
            </span>
            <span className="font-bold">دار أورا للأزياء — نموذج متجر إلكتروني حيّ</span>
          </div>
          <div className={`flex items-center gap-4 ${mutedText}`}>
            <span>مصمم ضمن أكاديمية أحمد الجارحي</span>
            <Link
              href="/courses"
              className="font-bold text-[#0F4C4C] hover:underline inline-flex items-center gap-1"
            >
              <span>تصفح الكورسات المجانية</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </footer>

      {/* 4. QUICK VIEW PRODUCT MODAL (معاينة تفصيلية + جدول مقاسات) */}
      {quickViewProduct && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-4"
          onClick={() => setQuickViewProduct(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-[920px] max-h-[92vh] overflow-y-auto rounded-t-[32px] sm:rounded-[32px] border shadow-2xl grid grid-cols-1 md:grid-cols-2 ${elevatedBg} ${borderCol}`}
          >
            {/* Left/Top Studio Photo */}
            <div className={`relative aspect-[4/5] md:aspect-auto ${cardBg}`}>
              <img
                src={quickViewProduct.image}
                alt={quickViewProduct.title}
                className="h-full w-full object-cover object-center"
              />
              <button
                type="button"
                aria-label="إغلاق"
                onClick={() => setQuickViewProduct(null)}
                className="absolute top-4 left-4 h-9 w-9 rounded-full !bg-white/95 !text-[#1D1D1F] flex items-center justify-center shadow-md md:hidden"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Right Details Panel */}
            <div className="p-6 sm:p-8 flex flex-col">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className={`text-[11px] font-bold tracking-wider uppercase ${accentText}`}>
                    {quickViewProduct.departmentLabel} · {quickViewProduct.sku}
                  </span>
                  <h3 className="mt-1 text-[22px] font-black leading-snug">
                    {quickViewProduct.title}
                  </h3>
                </div>
                <button
                  type="button"
                  aria-label="إغلاق"
                  onClick={() => setQuickViewProduct(null)}
                  className={`hidden md:flex h-9 w-9 rounded-full items-center justify-center shrink-0 ${secondaryBtn}`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-3 flex items-baseline gap-2.5">
                <span className="text-[24px] font-black">
                  {formatPrice(quickViewProduct.priceUsd, currency)}
                </span>
                {quickViewProduct.compareAtUsd && (
                  <span className={`text-[14px] line-through ${mutedText}`}>
                    {formatPrice(quickViewProduct.compareAtUsd, currency)}
                  </span>
                )}
              </div>

              <p className={`mt-3 text-[14px] leading-relaxed ${mutedText}`}>
                {quickViewProduct.description}
              </p>

              {/* Color Picker */}
              <div className="mt-5">
                <div className="text-[12px] font-bold mb-2">
                  اللون المختار: <span className={mutedText}>{qvColor}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {quickViewProduct.colors.map((c) => {
                    const active = qvColor === c.name;
                    return (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setQvColor(c.name)}
                        className={`h-9 px-3 rounded-full border text-[12px] font-bold inline-flex items-center gap-2 transition-all ${
                          active ? "border-[#0F4C4C] ring-1 ring-[#0F4C4C]" : borderCol
                        }`}
                      >
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-black/15"
                          style={{ backgroundColor: c.hex }}
                        />
                        <span>{c.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Size Picker + Size Guide */}
              <div className="mt-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[12px] font-bold">المقاس:</span>
                  <button
                    type="button"
                    onClick={() => setSizeGuideOpen((v) => !v)}
                    className={`inline-flex items-center gap-1 text-[12px] font-bold hover:underline ${accentText}`}
                  >
                    <Ruler className="h-3.5 w-3.5" />
                    <span>دليل المقاسات</span>
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {quickViewProduct.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setQvSize(size)}
                      className={`h-10 min-w-[52px] px-3.5 rounded-xl text-[13px] font-bold transition-all ${
                        qvSize === size ? primaryBtn : secondaryBtn
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>

                {sizeGuideOpen && (
                  <div className={`mt-3 rounded-2xl p-3 text-[12px] border ${surfaceBg} ${borderCol}`}>
                    <div className="font-bold mb-1">دليل المقاسات السريع (الوزن التقريبي):</div>
                    <div className={`grid grid-cols-4 gap-2 text-center ${mutedText}`}>
                      <div><strong>S:</strong> 55–68 كجم</div>
                      <div><strong>M:</strong> 69–78 كجم</div>
                      <div><strong>L:</strong> 79–89 كجم</div>
                      <div><strong>XL:</strong> 90–102 كجم</div>
                    </div>
                  </div>
                )}
              </div>

              {/* Fabric & Care Specs */}
              <div className={`mt-5 rounded-2xl p-3.5 text-[12px] space-y-1.5 border ${surfaceBg} ${borderCol}`}>
                <div>
                  <strong>الخامة:</strong> <span className={mutedText}>{quickViewProduct.fabric}</span>
                </div>
                <div>
                  <strong>العناية:</strong> <span className={mutedText}>{quickViewProduct.care}</span>
                </div>
              </div>

              {/* Quantity + Add to Bag CTA */}
              <div className="mt-6 flex items-center gap-3">
                <div
                  className={`h-12 rounded-full border px-2 flex items-center gap-2 ${borderCol} ${surfaceBg}`}
                >
                  <button
                    type="button"
                    aria-label="زيادة الكمية"
                    onClick={() => setQvQty((q) => q + 1)}
                    className="h-8 w-8 rounded-full flex items-center justify-center hover:bg-black/5"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-6 text-center text-[14px] font-extrabold">{qvQty}</span>
                  <button
                    type="button"
                    aria-label="تقليل الكمية"
                    onClick={() => setQvQty((q) => Math.max(1, q - 1))}
                    className="h-8 w-8 rounded-full flex items-center justify-center hover:bg-black/5"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    addToCart(quickViewProduct, qvColor, qvSize, qvQty);
                    setQuickViewProduct(null);
                    setBagOpen(true);
                  }}
                  className="flex-1 h-12 rounded-full !bg-[#0F4C4C] !text-white text-[14px] font-extrabold inline-flex items-center justify-center gap-2.5 hover:!bg-[#0B3B3B] transition-colors"
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>أضف إلى السلة — {formatPrice(quickViewProduct.priceUsd * qvQty, currency)}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. SLIDE-OVER APPLE SHOPPING BAG & CHECKOUT DRAWER */}
      {bagOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-sm"
          onClick={() => setBagOpen(false)}
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-[440px] h-full flex flex-col border-r shadow-2xl ${elevatedBg} ${borderCol}`}
          >
            {/* Drawer Header */}
            <div className={`px-5 py-4 border-b flex items-center justify-between ${borderCol}`}>
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#0F4C4C]" />
                <div>
                  <h3 className="text-[16px] font-black">
                    {checkoutStep === "bag"
                      ? `سلة المشتريات (${cartCount})`
                      : checkoutStep === "checkout"
                        ? "إتمام الطلب السريع"
                        : "تم تأكيد طلبك بنجاح"}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                aria-label="إغلاق السلة"
                onClick={() => setBagOpen(false)}
                className={`h-9 w-9 rounded-full flex items-center justify-center ${secondaryBtn}`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Free Shipping Progress Bar */}
            {checkoutStep === "bag" && cart.length > 0 && (
              <div className={`px-5 py-3 border-b ${borderCol} ${surfaceBg}`}>
                <div className="flex items-center justify-between text-[12px] font-bold mb-1.5">
                  <span className="inline-flex items-center gap-1.5">
                    <Truck className={`h-3.5 w-3.5 ${accentText}`} />
                    {remainingForFreeShipping === 0
                      ? "مبروك! حصلت على شحن سريع مجاني"
                      : `أضف ${formatPrice(remainingForFreeShipping, currency)} للشحن المجاني`}
                  </span>
                  <span className={accentText}>{shippingProgress}%</span>
                </div>
                <div className={`h-1.5 w-full rounded-full overflow-hidden ${dark ? "!bg-white/15" : "!bg-black/10"}`}>
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${dark ? "!bg-[#5EEAD4]" : "!bg-[#0F4C4C]"}`}
                    style={{ width: `${shippingProgress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {checkoutStep === "confirmed" ? (
                <div className="py-8 text-center space-y-4">
                  <div className="mx-auto h-16 w-16 rounded-full bg-[#0F4C4C]/12 text-[#0F4C4C] flex items-center justify-center">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h4 className="text-[22px] font-black">شكراً لك، {customerName}!</h4>
                  <p className={`text-[14px] leading-relaxed ${mutedText}`}>
                    تم استلام طلبك بنجاح وجارٍ تجهيزه للشحن السريع.
                  </p>
                  <div className={`rounded-2xl p-4 border text-right space-y-2 text-[13px] ${surfaceBg} ${borderCol}`}>
                    <div className="flex justify-between">
                      <span className={mutedText}>رقم الطلب المرجعي:</span>
                      <strong className="font-mono text-[#0F4C4C]">{orderRef}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className={mutedText}>الإجمالي:</span>
                      <strong>{formatPrice(totalUsd, currency)}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className={mutedText}>طريقة الدفع:</span>
                      <strong>
                        {paymentMethod === "cod"
                          ? "الدفع عند الاستلام"
                          : paymentMethod === "card"
                            ? "بطاقة بنكية / Apple Pay"
                            : "تقسيط بدون فوائد"}
                      </strong>
                    </div>
                  </div>

                  <a
                    href={`https://wa.me/mrelgarhy?text=${whatsappSummary}`}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full h-12 rounded-full !bg-[#0F4C4C] !text-white text-[14px] font-extrabold inline-flex items-center justify-center gap-2 hover:!bg-[#0B3B3B]"
                  >
                    <span>تأكيد الطلب فوراً عبر واتساب</span>
                    <ArrowLeft className="h-4 w-4" />
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setCart([]);
                      setCheckoutStep("bag");
                      setBagOpen(false);
                    }}
                    className={`w-full h-11 rounded-full text-[13px] font-bold ${secondaryBtn}`}
                  >
                    متابعة التسوق
                  </button>
                </div>
              ) : checkoutStep === "checkout" ? (
                <form id="aura-checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
                  <button
                    type="button"
                    onClick={() => setCheckoutStep("bag")}
                    className={`text-[12px] font-bold inline-flex items-center gap-1 ${mutedText} hover:underline`}
                  >
                    <ChevronRight className="h-4 w-4" />
                    <span>العودة لمراجعة السلة</span>
                  </button>

                  <div>
                    <label className="block text-[12px] font-bold mb-1.5">الاسم الكامل *</label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="مثال: أحمد الجارحي"
                      className={`w-full h-11 rounded-xl px-4 text-[14px] border focus:outline-none focus:border-[#0F4C4C] ${borderCol} ${
                        dark ? "!bg-[#111113] !text-white" : "!bg-[#F5F5F7] !text-[#1D1D1F]"
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-[12px] font-bold mb-1.5">رقم الهاتف / واتساب *</label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="01xxxxxxxxx"
                      className={`w-full h-11 rounded-xl px-4 text-[14px] border focus:outline-none focus:border-[#0F4C4C] ${borderCol} ${
                        dark ? "!bg-[#111113] !text-white" : "!bg-[#F5F5F7] !text-[#1D1D1F]"
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-[12px] font-bold mb-1.5">المدينة والعنوان</label>
                    <input
                      type="text"
                      value={customerCity}
                      onChange={(e) => setCustomerCity(e.target.value)}
                      placeholder="القاهرة — التجمع الخامس / الرياض"
                      className={`w-full h-11 rounded-xl px-4 text-[14px] border focus:outline-none focus:border-[#0F4C4C] ${borderCol} ${
                        dark ? "!bg-[#111113] !text-white" : "!bg-[#F5F5F7] !text-[#1D1D1F]"
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-[12px] font-bold mb-2">طريقة الدفع</label>
                    <div className="grid grid-cols-1 gap-2">
                      {[
                        { id: "cod" as PaymentMethod, label: "الدفع نقداً عند الاستلام" },
                        { id: "card" as PaymentMethod, label: "بطاقة بنكية / Apple Pay" },
                        { id: "installments" as PaymentMethod, label: "تقسيط 4 دفعات بدون فوائد" },
                      ].map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setPaymentMethod(m.id)}
                          className={`h-11 px-4 rounded-xl border text-[13px] font-bold flex items-center justify-between transition-all ${
                            paymentMethod === m.id
                              ? "border-[#0F4C4C] bg-[#0F4C4C]/10 text-[#0F4C4C]"
                              : `${borderCol} ${surfaceBg}`
                          }`}
                        >
                          <span>{m.label}</span>
                          {paymentMethod === m.id && <Check className="h-4 w-4" />}
                        </button>
                      ))}
                    </div>
                  </div>
                </form>
              ) : cart.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <ShoppingBag className={`mx-auto h-10 w-10 ${mutedText}`} />
                  <p className="text-[16px] font-bold">سلة المشتريات فارغة حالياً</p>
                  <p className={`text-[13px] ${mutedText}`}>
                    اختر قطعك المفضلة وأضفها للسلة لتجربة الدفع السريع.
                  </p>
                </div>
              ) : (
                <>
                  {cart.map((item) => (
                    <div
                      key={item.key}
                      className={`rounded-2xl p-3 border flex gap-3.5 ${surfaceBg} ${borderCol}`}
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.title}
                        className="h-24 w-20 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0 flex flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-[13px] font-extrabold leading-snug line-clamp-2">
                            {item.product.title}
                          </h4>
                          <button
                            type="button"
                            aria-label="حذف"
                            onClick={() => removeFromCart(item.key)}
                            className={`p-1 hover:text-red-500 ${mutedText}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <div className={`mt-1 text-[11px] font-medium ${mutedText}`}>
                          {item.color} · المقاس: {item.size}
                        </div>
                        <div className="mt-auto pt-2 flex items-center justify-between">
                          <span className="text-[14px] font-black">
                            {formatPrice(item.product.priceUsd * item.qty, currency)}
                          </span>
                          <div className={`flex items-center gap-1 rounded-full border px-1.5 py-0.5 ${elevatedBg} ${borderCol}`}>
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.key, 1)}
                              className="h-6 w-6 rounded-full flex items-center justify-center"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                            <span className="w-5 text-center text-[12px] font-bold">{item.qty}</span>
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.key, -1)}
                              className="h-6 w-6 rounded-full flex items-center justify-center"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Promo Code Input */}
                  <div className={`rounded-2xl p-3.5 border ${surfaceBg} ${borderCol}`}>
                    <div className="flex items-center gap-2">
                      <Tag className={`h-4 w-4 shrink-0 ${mutedText}`} />
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="كود الخصم (جرّب ELGARHY10)"
                        className={`flex-1 !bg-transparent !border-0 !shadow-none text-[13px] font-semibold focus:outline-none ${
                          dark ? "!text-white placeholder:!text-[#98989D]" : "!text-[#1D1D1F] placeholder:!text-[#6E6E73]"
                        }`}
                      />
                      <button
                        type="button"
                        onClick={handleApplyPromo}
                        className={`h-8 px-3.5 rounded-full text-[12px] font-bold ${primaryBtn}`}
                      >
                        تطبيق
                      </button>
                    </div>
                    {promoApplied && (
                      <p className={`mt-1.5 text-[11px] font-bold ${accentText}`}>
                        ✓ تم تطبيق خصم 10% (ELGARHY10)
                      </p>
                    )}
                    {promoError && (
                      <p className="mt-1.5 text-[11px] font-semibold text-amber-600">{promoError}</p>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Drawer Footer Summary & CTA */}
            {checkoutStep !== "confirmed" && cart.length > 0 && (
              <div className={`p-5 border-t space-y-3 ${borderCol} ${surfaceBg}`}>
                <div className="space-y-1.5 text-[13px]">
                  <div className="flex justify-between">
                    <span className={mutedText}>المجموع الفرعي</span>
                    <span className="font-bold">{formatPrice(subtotalUsd, currency)}</span>
                  </div>
                  {promoApplied && (
                    <div className={`flex justify-between font-bold ${accentText}`}>
                      <span>خصم كود ELGARHY10 (10%)</span>
                      <span>− {formatPrice(discountUsd, currency)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className={mutedText}>الشحن السريع</span>
                    <span className={`font-bold ${accentText}`}>
                      {shippingUsd === 0 ? "مجاني" : formatPrice(shippingUsd, currency)}
                    </span>
                  </div>
                  <div className={`pt-2 border-t flex justify-between text-[16px] font-black ${borderCol}`}>
                    <span>الإجمالي</span>
                    <span>{formatPrice(totalUsd, currency)}</span>
                  </div>
                </div>

                {checkoutStep === "bag" ? (
                  <button
                    type="button"
                    onClick={() => setCheckoutStep("checkout")}
                    className="w-full h-12 rounded-full !bg-[#0F4C4C] !text-white text-[14px] font-extrabold flex items-center justify-between px-5 hover:!bg-[#0B3B3B] transition-colors"
                  >
                    <span>المتابعة لإتمام الطلب</span>
                    <span className="h-7 w-7 rounded-full !bg-white !text-[#0F4C4C] flex items-center justify-center">
                      <ArrowLeft className="h-4 w-4" />
                    </span>
                  </button>
                ) : (
                  <button
                    type="submit"
                    form="aura-checkout-form"
                    className="w-full h-12 rounded-full !bg-[#0F4C4C] !text-white text-[14px] font-extrabold flex items-center justify-center gap-2 hover:!bg-[#0B3B3B] transition-colors"
                  >
                    <span>تأكيد الطلب الآن — {formatPrice(totalUsd, currency)}</span>
                  </button>
                )}
              </div>
            )}
          </aside>
        </div>
      )}

      {/* Floating Toast Notification */}
      {toastMsg && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 rounded-full !bg-[#1D1D1F] !text-white px-5 py-2.5 text-[13px] font-bold shadow-2xl border border-white/15 flex items-center gap-2">
          <Check className="h-4 w-4 text-emerald-400" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* 6. 60FPS CURVED-NOTCH FROSTED GLASS MOBILE BOTTOM NAVBAR */}
      <nav
        aria-label="تنقل المتجر السريع"
        className="sm:hidden fixed bottom-4 left-3 right-3 z-40 h-[72px] select-none"
      >
        {/* 3-Part GPU-Sliding Frosted Glass Track with Real Concave U-Cutout */}
        <div className="absolute inset-0 rounded-[28px] overflow-hidden shadow-[0_14px_40px_rgba(0,0,0,0.22)] pointer-events-none">
          <div
            className="absolute inset-y-0 flex items-stretch will-change-transform"
            style={{
              width: "240%",
              left: `${notchPercentFromLeft}%`,
              transform: "translate3d(-50%, 0, 0)",
              transition: "left 260ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            {/* Left Frosted Wing */}
            <div
              className="flex-1 backdrop-blur-2xl"
              style={{
                background: dark ? "rgba(28, 28, 30, 0.86)" : "rgba(255, 255, 255, 0.86)",
                borderTop: dark ? "1px solid rgba(255,255,255,0.12)" : "1px solid rgba(0,0,0,0.08)",
              }}
            />
            {/* 96px True Concave U-Cutout SVG */}
            <svg width="96" height="72" viewBox="0 0 96 72" className="shrink-0">
              <path
                d="M0,0 L10,0 C22,0 24,34 48,34 C72,34 74,0 86,0 L96,0 L96,72 L0,72 Z"
                fill={dark ? "rgba(28, 28, 30, 0.86)" : "rgba(255, 255, 255, 0.86)"}
              />
            </svg>
            {/* Right Frosted Wing */}
            <div
              className="flex-1 backdrop-blur-2xl"
              style={{
                background: dark ? "rgba(28, 28, 30, 0.86)" : "rgba(255, 255, 255, 0.86)",
                borderTop: dark ? "1px solid rgba(255,255,255,0.12)" : "1px solid rgba(0,0,0,0.08)",
              }}
            />
          </div>
        </div>

        {/* Elevated Active Floating Circle */}
        <div
          className="absolute -top-[22px] z-20 pointer-events-none will-change-transform"
          style={{
            left: `${notchPercentFromLeft}%`,
            transform: "translate3d(-50%, 0, 0)",
            transition: "left 260ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <div
            className={`h-[50px] w-[50px] rounded-full flex items-center justify-center shadow-[0_10px_24px_rgba(0,0,0,0.28)] ${
              dark ? "!bg-[#F5F5F7] !text-[#000000]" : "!bg-[#1D1D1F] !text-[#FFFFFF]"
            }`}
          >
            {React.createElement(NAV_TABS[activeTabIndex].icon, { className: "h-5 w-5" })}
          </div>
        </div>

        {/* 5 Interactive Tab Buttons */}
        <div className="relative z-10 grid grid-cols-5 h-full">
          {NAV_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeNavTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleMobileNavTap(tab.id)}
                className="flex flex-col items-center justify-end pb-2.5 gap-1 relative"
              >
                <span
                  className={`relative transition-all duration-200 ${
                    isActive ? "opacity-0 scale-75" : `opacity-100 ${mutedText}`
                  }`}
                >
                  <Icon className="h-[19px] w-[19px]" />
                  {tab.id === "bag" && cartCount > 0 && (
                    <span className="absolute -top-1.5 -left-2 h-4 min-w-4 px-1 rounded-full bg-[#0F4C4C] text-white text-[9px] font-black flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </span>
                <span
                  className={`text-[10px] font-bold ${
                    isActive
                      ? dark
                        ? "!text-[#F5F5F7]"
                        : "!text-[#1D1D1F]"
                      : mutedText
                  }`}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
