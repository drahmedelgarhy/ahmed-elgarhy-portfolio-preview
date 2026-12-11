import {
  DEFAULT_CERTIFICATIONS,
  DEFAULT_EXPERIENCES,
  DEFAULT_EXPERTISE,
  DEFAULT_OWNER_PROFILE,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_SKILLS,
  DEFAULT_TRAINING_PROGRAMS,
  OWNER_ADMIN_EMAIL,
} from "@/data/verified-content";
import { arDictionary } from "@/i18n/dictionaries/ar";
import { enDictionary } from "@/i18n/dictionaries/en";
import {
  getPublicProfile,
  getPublicSettings,
  getPublishedCertifications,
  getPublishedExperiences,
  getPublishedExpertise,
  getPublishedProjects,
  getPublishedSkills,
  getPublishedTraining,
} from "@/lib/firebase/firestore-service";
import type {
  BilingualList,
  BilingualText,
  CertificationItem,
  ExperienceItem,
  ExpertiseItem,
  Locale,
  OwnerProfile,
  ProjectItem,
  SiteSettings,
  SkillCategory,
  SkillItem,
  TrainingProgram,
} from "@/types/ecosystem";

export interface RawExecutiveCvDataset {
  profile: OwnerProfile;
  settings: SiteSettings;
  experiences: ExperienceItem[];
  expertise: ExpertiseItem[];
  skills: SkillItem[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  training: TrainingProgram[];
  fetchedAtIso: string;
}

export interface LocalizedSkillGroup {
  key: SkillCategory;
  label: string;
  items: {
    id: string;
    name: string;
    level: number;
    description: string;
    tools: string[];
  }[];
}

export interface LocalizedToolGroup {
  id: string;
  title: string;
  items: string[];
}

export interface LocalizedContactLink {
  id: string;
  label: string;
  value: string;
  href: string;
}

export interface LocalizedProjectEntry {
  id: string;
  title: string;
  category: string;
  summary: string;
  role: string;
  technologies: string[];
  results: string[];
  url: string;
}

export interface ExecutiveCvViewModel {
  locale: Locale;
  dir: "rtl" | "ltr";
  generatedDateLabel: string;
  domain: string;
  email: string;
  namePrimary: string;
  nameSecondary: string;
  headline: string;
  subHeadline: string;
  yearsBadge: string;
  executiveSummary: string;
  aboutStory: string;
  workPhilosophy: string;
  leadershipNote: string;
  stats: { id: string; value: string; label: string }[];
  administrativeHighlights: string[];
  strengths: string[];
  experiences: {
    id: string;
    categoryLabel: string;
    title: string;
    organization: string;
    period: string;
    summary: string;
    responsibilities: string[];
    industries: string[];
  }[];
  skillGroups: LocalizedSkillGroup[];
  specializations: {
    id: string;
    slug: string;
    title: string;
    tagline: string;
    href: string;
  }[];
  projects: LocalizedProjectEntry[];
  operatingModel: { step: string; title: string; description: string }[];
  certifications: {
    id: string;
    title: string;
    issuer: string;
    issueDate: string;
    typeLabel: string;
    description: string;
  }[];
  training: {
    id: string;
    title: string;
    category: string;
    institution: string;
    format: string;
    duration: string;
    description: string;
    topics: string[];
  }[];
  languages: { id: string; name: string; level: string; proficiency: number }[];
  toolGroups: LocalizedToolGroup[];
  contacts: LocalizedContactLink[];
}

function pickText(text: BilingualText | undefined | null, locale: Locale): string {
  if (!text) return "";
  return (text[locale] || text.ar || text.en || "").trim();
}

function pickList(list: BilingualList | undefined | null, locale: Locale): string[] {
  if (!list) return [];
  const chosen = list[locale];
  if (Array.isArray(chosen) && chosen.length > 0) return chosen.filter(Boolean);
  return (list.ar?.length ? list.ar : list.en || []).filter(Boolean);
}

function normalizeUrl(rawDomain: string): string {
  const trimmed = (rawDomain || "https://ahmedelgarhy.com").trim().replace(/\/+$/, "");
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export async function loadLiveExecutiveCvDataset(): Promise<RawExecutiveCvDataset> {
  const [
    profile,
    settings,
    experiences,
    expertise,
    skills,
    projects,
    certifications,
    training,
  ] = await Promise.all([
    getPublicProfile().catch(() => DEFAULT_OWNER_PROFILE),
    getPublicSettings().catch(() => DEFAULT_SITE_SETTINGS),
    getPublishedExperiences().catch(() => DEFAULT_EXPERIENCES),
    getPublishedExpertise().catch(() => DEFAULT_EXPERTISE),
    getPublishedSkills().catch(() => DEFAULT_SKILLS),
    getPublishedProjects().catch(() => [] as ProjectItem[]),
    getPublishedCertifications().catch(() => DEFAULT_CERTIFICATIONS),
    getPublishedTraining().catch(() => DEFAULT_TRAINING_PROGRAMS),
  ]);

  return {
    profile,
    settings,
    experiences,
    expertise,
    skills,
    projects,
    certifications,
    training,
    fetchedAtIso: new Date().toISOString(),
  };
}

export function buildExecutiveCvViewModel(
  raw: RawExecutiveCvDataset,
  locale: Locale
): ExecutiveCvViewModel {
  const dict = locale === "ar" ? arDictionary : enDictionary;
  const domain = normalizeUrl(raw.settings.domain);
  const email = (raw.settings.contactEmail || "").trim() || OWNER_ADMIN_EMAIL;

  const formattedDate = new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(raw.fetchedAtIso));

  const skillOrder: SkillCategory[] = [
    "marketing",
    "leadership",
    "programming",
    "design",
    "creative",
    "infrastructure",
    "ai-automation",
  ];

  const skillGroups: LocalizedSkillGroup[] = skillOrder
    .map((key) => {
      const items = raw.skills
        .filter((s) => s.category === key && s.visible !== false)
        .sort((a, b) => a.order - b.order)
        .map((s) => ({
          id: s.id,
          name: pickText(s.name, locale),
          level: s.level,
          description: pickText(s.description, locale),
          tools: Array.isArray(s.tools) ? s.tools : [],
        }));
      return {
        key,
        label: dict.skillCategories[key] || key,
        items,
      };
    })
    .filter((group) => group.items.length > 0);

  // Deduplicate verified tools across skills & expertise categories
  const deduplicateTools = (matcher: (slug: string, cat: SkillCategory | undefined) => boolean) => {
    const set = new Set<string>();
    for (const sk of raw.skills) {
      if (matcher("", sk.category)) {
        for (const t of sk.tools || []) set.add(t.trim());
      }
    }
    for (const ex of raw.expertise) {
      if (matcher(ex.slug, undefined)) {
        for (const t of ex.tools || []) set.add(t.trim());
      }
    }
    return Array.from(set).filter(Boolean);
  };

  const toolGroups: LocalizedToolGroup[] = [
    {
      id: "stack-software",
      title:
        locale === "ar"
          ? "هندسة البرمجيات وتطوير الويب والموبايل"
          : "Software, Web & Mobile Engineering",
      items: deduplicateTools(
        (slug, cat) =>
          cat === "programming" ||
          slug.includes("software") ||
          slug.includes("full-stack") ||
          slug.includes("mobile") ||
          slug.includes("ecommerce")
      ),
    },
    {
      id: "stack-marketing",
      title:
        locale === "ar"
          ? "التسويق الرقمي والقياس الإعلاني"
          : "Digital Marketing, Media Buying & Analytics",
      items: deduplicateTools(
        (slug, cat) =>
          cat === "marketing" ||
          slug.includes("marketing") ||
          slug.includes("media-buying") ||
          slug.includes("seo")
      ),
    },
    {
      id: "stack-design-creative",
      title:
        locale === "ar"
          ? "التصميم الجرافيكي وتجربة المستخدم والإنتاج"
          : "UI/UX, Brand Design & Video Production",
      items: deduplicateTools(
        (slug, cat) =>
          cat === "design" ||
          cat === "creative" ||
          slug.includes("ui-ux") ||
          slug.includes("graphic") ||
          slug.includes("video") ||
          slug.includes("photo")
      ),
    },
    {
      id: "stack-cloud-ai",
      title:
        locale === "ar"
          ? "السحابة وقواعد البيانات والذكاء الاصطناعي"
          : "Cloud Infrastructure, Databases & AI",
      items: deduplicateTools(
        (slug, cat) =>
          cat === "infrastructure" ||
          cat === "ai-automation" ||
          slug.includes("coaching") ||
          slug.includes("business")
      ),
    },
  ].filter((g) => g.items.length > 0);

  const projects: LocalizedProjectEntry[] = raw.projects.map((p) => ({
    id: p.id,
    title: pickText(p.title, locale),
    category: dict.projectCategories[p.category] || p.category,
    summary: pickText(p.summary, locale),
    role: pickText(p.role, locale),
    technologies: Array.isArray(p.technologies) ? p.technologies : [],
    results: pickList(p.results, locale),
    url: (p.liveUrl || "").trim() || `${domain}/portfolio/${p.slug}`,
  }));

  const certTypeMap: Record<CertificationItem["credentialType"], { ar: string; en: string }> = {
    degree: { ar: "مؤهل جامعي", en: "Academic Degree" },
    certification: { ar: "اعتماد مهني", en: "Accredited Certification" },
    training: { ar: "برنامج تخصصي", en: "Executive Program" },
  };

  const contacts: LocalizedContactLink[] = [
    {
      id: "contact-email",
      label: locale === "ar" ? "البريد الإلكتروني المباشر" : "Direct Email",
      value: email,
      href: `mailto:${email}`,
    },
    {
      id: "contact-site",
      label: locale === "ar" ? "المنصة الرسمية" : "Official Digital Platform",
      value: domain.replace(/^https?:\/\//, ""),
      href: domain,
    },
    {
      id: "contact-portfolio",
      label: locale === "ar" ? "معرض الأعمال التفاعلي" : "Portfolio & Case Studies",
      value: `${domain.replace(/^https?:\/\//, "")}/portfolio`,
      href: `${domain}/portfolio`,
    },
    {
      id: "contact-experience",
      label: locale === "ar" ? "السجل المهني الكامل" : "Complete Experience Timeline",
      value: `${domain.replace(/^https?:\/\//, "")}/experience`,
      href: `${domain}/experience`,
    },
    {
      id: "contact-direct",
      label: locale === "ar" ? "صفحة التواصل وطلب التعاون" : "Collaboration & Direct Inquiry",
      value: `${domain.replace(/^https?:\/\//, "")}/contact`,
      href: `${domain}/contact`,
    },
  ];

  if (raw.settings.contactPhone?.trim()) {
    const cleanPhone = raw.settings.contactPhone.trim();
    contacts.splice(1, 0, {
      id: "contact-phone",
      label: locale === "ar" ? "رقم التواصل" : "Phone",
      value: cleanPhone,
      href: `tel:${cleanPhone.replace(/\s+/g, "")}`,
    });
  }

  if (raw.settings.whatsappUrl?.trim()) {
    contacts.push({
      id: "contact-whatsapp",
      label: "WhatsApp",
      value: raw.settings.whatsappUrl.trim(),
      href: raw.settings.whatsappUrl.trim(),
    });
  }

  const SOCIAL_LABELS: Record<string, string> = {
    facebook: "Facebook",
    instagram: "Instagram",
    youtube: "YouTube",
    telegram: "Telegram",
    snapchat: "Snapchat",
    linkedin: "LinkedIn",
    github: "GitHub",
    x: "X",
    behance: "Behance",
  };

  const socialEntries = Object.entries(raw.settings.socialLinks || {});
  for (const [network, url] of socialEntries) {
    if (url && url.trim().startsWith("http")) {
      contacts.push({
        id: `social-${network}`,
        label: SOCIAL_LABELS[network] || network.charAt(0).toUpperCase() + network.slice(1),
        value: url.trim().replace(/^https?:\/\//, ""),
        href: url.trim(),
      });
    }
  }

  return {
    locale,
    dir: locale === "ar" ? "rtl" : "ltr",
    generatedDateLabel: formattedDate,
    domain,
    email,
    namePrimary: locale === "ar" ? raw.profile.nameAr : raw.profile.nameEn,
    nameSecondary: locale === "ar" ? raw.profile.nameEn : raw.profile.nameAr,
    headline: pickText(raw.profile.headline, locale),
    subHeadline: pickText(raw.profile.subHeadline, locale),
    yearsBadge:
      locale === "ar"
        ? `${raw.profile.yearsOfExperience}+ عامًا من الخبرة العملية`
        : `${raw.profile.yearsOfExperience}+ Years Executive Experience`,
    executiveSummary: pickText(raw.profile.executiveSummary, locale),
    aboutStory: pickText(raw.profile.aboutStory, locale),
    workPhilosophy: pickText(raw.profile.workPhilosophy, locale),
    leadershipNote: pickText(raw.profile.leadershipNote, locale),
    stats: (raw.profile.stats || [])
      .filter((s) => s.visible !== false)
      .map((s) => ({
        id: s.id,
        value: s.value,
        label: pickText(s.label, locale),
      })),
    administrativeHighlights: pickList(raw.profile.administrativeHighlights, locale),
    strengths: pickList(raw.profile.strengths, locale),
    experiences: [...raw.experiences]
      .sort((a, b) => a.order - b.order)
      .map((exp) => ({
        id: exp.id,
        categoryLabel: dict.experienceCategories[exp.category] || exp.category,
        title: pickText(exp.title, locale),
        organization: pickText(exp.organization, locale),
        period: pickText(exp.period, locale),
        summary: pickText(exp.summary, locale),
        responsibilities: pickList(exp.responsibilities, locale),
        industries: pickList(exp.industries, locale),
      })),
    skillGroups,
    specializations: [...raw.expertise]
      .sort((a, b) => a.order - b.order)
      .map((ex) => ({
        id: ex.id,
        slug: ex.slug,
        title: pickText(ex.title, locale),
        tagline: pickText(ex.tagline, locale),
        href: `${domain}/expertise/${ex.slug}`,
      })),
    projects,
    operatingModel: (raw.profile.howIWork || []).map((phase) => ({
      step: phase.step,
      title: pickText(phase.title, locale),
      description: pickText(phase.description, locale),
    })),
    certifications: [...raw.certifications]
      .sort((a, b) => a.order - b.order)
      .map((cert) => ({
        id: cert.id,
        title: pickText(cert.title, locale),
        issuer: pickText(cert.issuer, locale),
        issueDate: cert.issueDate?.trim() || "",
        typeLabel: pickText(certTypeMap[cert.credentialType], locale),
        description: pickText(cert.description, locale),
      })),
    training: [...raw.training]
      .sort((a, b) => a.order - b.order)
      .map((prog) => ({
        id: prog.id,
        title: pickText(prog.title, locale),
        category: pickText(prog.category, locale),
        institution: pickText(prog.institution, locale),
        format: pickText(prog.format, locale),
        duration: pickText(prog.duration, locale),
        description: pickText(prog.description, locale),
        topics: pickList(prog.topics, locale),
      })),
    languages: (raw.profile.languages || []).map((lang) => ({
      id: lang.id,
      name: pickText(lang.name, locale),
      level: pickText(lang.level, locale),
      proficiency: lang.proficiency,
    })),
    toolGroups,
    contacts,
  };
}
