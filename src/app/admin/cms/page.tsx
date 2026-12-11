"use client";

import React, { useEffect, useState } from "react";
import { Plus, Save, Trash2 } from "lucide-react";
import {
  DEFAULT_CERTIFICATIONS,
  DEFAULT_EXPERIENCES,
  DEFAULT_EXPERTISE,
  DEFAULT_OWNER_PROFILE,
  DEFAULT_SKILLS,
  DEFAULT_TRAINING_PROGRAMS,
} from "@/data/verified-content";
import { useLocale } from "@/i18n/LocaleContext";
import { useAuth } from "@/lib/firebase/auth-context";
import {
  adminCreateDocument,
  adminDeleteDocument,
  adminListCollection,
  adminSaveDocument,
  getPublicProfile,
} from "@/lib/firebase/firestore-service";
import type {
  ArticleCategory,
  ArticleItem,
  CertificationItem,
  ExperienceCategory,
  ExperienceItem,
  ExpertiseItem,
  OwnerProfile,
  PublishStatus,
  SkillCategory,
  SkillItem,
  TestimonialItem,
  TrainingProgram,
} from "@/types/ecosystem";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { FileUploader } from "@/components/ui/FileUploader";
import { GlassCard } from "@/components/ui/GlassCard";
import { useToast } from "@/components/ui/ToastProvider";
import { slugify } from "@/lib/utils";

type CmsTab =
  | "profile"
  | "experiences"
  | "expertise"
  | "skills"
  | "certifications"
  | "training"
  | "articles"
  | "testimonials";

export default function AdminCmsPage() {
  const { locale, dict, tText } = useLocale();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [tab, setTab] = useState<CmsTab>("profile");
  const [profile, setProfile] = useState<OwnerProfile>(DEFAULT_OWNER_PROFILE);
  const [experiences, setExperiences] = useState<ExperienceItem[]>(DEFAULT_EXPERIENCES);
  const [expertise, setExpertise] = useState<ExpertiseItem[]>(DEFAULT_EXPERTISE);
  const [skills, setSkills] = useState<SkillItem[]>(DEFAULT_SKILLS);
  const [certifications, setCertifications] = useState<CertificationItem[]>(DEFAULT_CERTIFICATIONS);
  const [training, setTraining] = useState<TrainingProgram[]>(DEFAULT_TRAINING_PROGRAMS);
  const [articles, setArticles] = useState<ArticleItem[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);

  // Experience quick create/edit
  const [expTitleAr, setExpTitleAr] = useState("");
  const [expTitleEn, setExpTitleEn] = useState("");
  const [expOrgAr, setExpOrgAr] = useState("");
  const [expOrgEn, setExpOrgEn] = useState("");
  const [expPeriodAr, setExpPeriodAr] = useState("");
  const [expCat, setExpCat] = useState<ExperienceCategory>("marketing-management");
  const [expSummaryAr, setExpSummaryAr] = useState("");
  const [expSummaryEn, setExpSummaryEn] = useState("");

  // Skill quick create
  const [skNameAr, setSkNameAr] = useState("");
  const [skNameEn, setSkNameEn] = useState("");
  const [skCat, setSkCat] = useState<SkillCategory>("marketing");
  const [skLevel, setSkLevel] = useState(90);
  const [skDescAr, setSkDescAr] = useState("");
  const [skDescEn, setSkDescEn] = useState("");

  // Certification quick create
  const [certTitleAr, setCertTitleAr] = useState("");
  const [certTitleEn, setCertTitleEn] = useState("");
  const [certIssuerAr, setCertIssuerAr] = useState("");
  const [certIssuerEn, setCertIssuerEn] = useState("");
  const [certDate, setCertDate] = useState("");
  const [certImg, setCertImg] = useState("");
  const [certPdf, setCertPdf] = useState("");

  // Article editor
  const [artTitleAr, setArtTitleAr] = useState("");
  const [artTitleEn, setArtTitleEn] = useState("");
  const [artSlug, setArtSlug] = useState("");
  const [artCat, setArtCat] = useState<ArticleCategory>("marketing");
  const [artExcerptAr, setArtExcerptAr] = useState("");
  const [artExcerptEn, setArtExcerptEn] = useState("");
  const [artContentAr, setArtContentAr] = useState("");
  const [artContentEn, setArtContentEn] = useState("");
  const [artTags, setArtTags] = useState("");
  const [artCover, setArtCover] = useState("");
  const [artStatus, setArtStatus] = useState<PublishStatus>("draft");

  // Testimonial quick create
  const [tstNameAr, setTstNameAr] = useState("");
  const [tstNameEn, setTstNameEn] = useState("");
  const [tstRoleAr, setTstRoleAr] = useState("");
  const [tstRoleEn, setTstRoleEn] = useState("");
  const [tstQuoteAr, setTstQuoteAr] = useState("");
  const [tstQuoteEn, setTstQuoteEn] = useState("");

  const reload = async () => {
    const [p, exps, expt, sks, certs, trn, arts, tsts] = await Promise.all([
      getPublicProfile(),
      adminListCollection<ExperienceItem>("experiences", 100),
      adminListCollection<ExpertiseItem>("expertise", 50),
      adminListCollection<SkillItem>("skills", 100),
      adminListCollection<CertificationItem>("certifications", 50),
      adminListCollection<TrainingProgram>("training", 50),
      adminListCollection<ArticleItem>("articles", 100),
      adminListCollection<TestimonialItem>("testimonials", 50),
    ]);
    setProfile(p);
    if (exps.length) setExperiences(exps.sort((a, b) => a.order - b.order));
    if (expt.length) setExpertise(expt.sort((a, b) => a.order - b.order));
    if (sks.length) setSkills(sks.sort((a, b) => a.order - b.order));
    if (certs.length) setCertifications(certs.sort((a, b) => a.order - b.order));
    if (trn.length) setTraining(trn.sort((a, b) => a.order - b.order));
    setArticles(arts);
    setTestimonials(tsts);
  };

  useEffect(() => {
    reload().catch(() => undefined);
  }, []);

  const actor = { uid: user?.uid || "", email: user?.email || "" };

  const saveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const { id: _id, ...rest } = profile;
    await adminSaveDocument("profiles", "owner", { id: "owner", ...rest }, actor, "Updated owner profile");
    showToast("Profile updated.", "success");
  };

  const addExperience = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    await adminCreateDocument(
      "experiences",
      {
        title: { ar: expTitleAr, en: expTitleEn || expTitleAr },
        organization: { ar: expOrgAr, en: expOrgEn || expOrgAr },
        period: { ar: expPeriodAr, en: expPeriodAr },
        category: expCat,
        summary: { ar: expSummaryAr, en: expSummaryEn || expSummaryAr },
        responsibilities: { ar: [], en: [] },
        order: experiences.length + 1,
        status: "published",
      },
      actor,
      `Added experience ${expTitleEn || expTitleAr}`
    );
    setExpTitleAr("");
    setExpTitleEn("");
    setExpOrgAr("");
    setExpOrgEn("");
    setExpSummaryAr("");
    setExpSummaryEn("");
    showToast("Experience added.", "success");
    await reload();
  };

  const addSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    await adminCreateDocument(
      "skills",
      {
        name: { ar: skNameAr, en: skNameEn || skNameAr },
        category: skCat,
        level: Number(skLevel) || 85,
        description: { ar: skDescAr, en: skDescEn || skDescAr },
        visible: true,
        order: skills.length + 1,
      },
      actor,
      `Added skill ${skNameEn || skNameAr}`
    );
    setSkNameAr("");
    setSkNameEn("");
    setSkDescAr("");
    setSkDescEn("");
    showToast("Skill added.", "success");
    await reload();
  };

  const addCertification = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    await adminCreateDocument(
      "certifications",
      {
        title: { ar: certTitleAr, en: certTitleEn || certTitleAr },
        issuer: { ar: certIssuerAr, en: certIssuerEn || certIssuerAr },
        issueDate: certDate,
        credentialType: "certification",
        description: { ar: certTitleAr, en: certTitleEn || certTitleAr },
        imageUrl: certImg,
        pdfUrl: certPdf,
        order: certifications.length + 1,
        status: "published",
      },
      actor,
      `Added certification ${certTitleEn || certTitleAr}`
    );
    setCertTitleAr("");
    setCertTitleEn("");
    setCertIssuerAr("");
    setCertIssuerEn("");
    setCertDate("");
    setCertImg("");
    setCertPdf("");
    showToast("Certification added.", "success");
    await reload();
  };

  const addArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const slug = artSlug.trim() || slugify(artTitleEn || artTitleAr || `article-${Date.now()}`);
    await adminCreateDocument(
      "articles",
      {
        slug,
        title: { ar: artTitleAr, en: artTitleEn || artTitleAr },
        excerpt: { ar: artExcerptAr, en: artExcerptEn || artExcerptAr },
        content: { ar: artContentAr, en: artContentEn || artContentAr },
        category: artCat,
        tags: artTags.split(",").map((t) => t.trim()).filter(Boolean),
        coverImage: artCover,
        readingTimeMinutes: 4,
        status: artStatus,
        publishedAt: new Date().toISOString(),
      },
      actor,
      `Created article ${slug}`
    );
    setArtTitleAr("");
    setArtTitleEn("");
    setArtSlug("");
    setArtExcerptAr("");
    setArtExcerptEn("");
    setArtContentAr("");
    setArtContentEn("");
    setArtTags("");
    setArtCover("");
    showToast("Article saved.", "success");
    await reload();
  };

  const addTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    await adminCreateDocument(
      "testimonials",
      {
        authorName: { ar: tstNameAr, en: tstNameEn || tstNameAr },
        authorRole: { ar: tstRoleAr, en: tstRoleEn || tstRoleAr },
        quote: { ar: tstQuoteAr, en: tstQuoteEn || tstQuoteAr },
        rating: 5,
        order: testimonials.length + 1,
        status: "published",
      },
      actor,
      `Added testimonial from ${tstNameEn || tstNameAr}`
    );
    setTstNameAr("");
    setTstNameEn("");
    setTstRoleAr("");
    setTstRoleEn("");
    setTstQuoteAr("");
    setTstQuoteEn("");
    showToast("Testimonial added.", "success");
    await reload();
  };

  const tabs: { key: CmsTab; label: string }[] = [
    { key: "profile", label: locale === "ar" ? "الرئيسية ومن أنا" : "Home & About" },
    { key: "experiences", label: dict.nav.experience },
    { key: "expertise", label: dict.nav.expertise },
    { key: "skills", label: dict.nav.skills },
    { key: "certifications", label: dict.nav.certifications },
    { key: "training", label: dict.nav.training },
    { key: "articles", label: dict.nav.articles },
    { key: "testimonials", label: locale === "ar" ? "التوصيات" : "Testimonials" },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold text-[#071F49]">{dict.admin.cms}</h1>

      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => setTab(t.key)}
            className={`rounded-xl border px-3.5 py-2 text-xs font-bold cursor-pointer ${
              tab === t.key
                ? "border-[#071F49] bg-[#071F49] text-white"
                : "border-[#DCE2EA] bg-white text-[#17243A]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "profile" && (
        <GlassCard strong>
          <form onSubmit={saveProfile} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                value={profile.headline.ar}
                onChange={(e) =>
                  setProfile({ ...profile, headline: { ...profile.headline, ar: e.target.value } })
                }
                placeholder="Headline (AR)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
              <input
                type="text"
                value={profile.headline.en}
                onChange={(e) =>
                  setProfile({ ...profile, headline: { ...profile.headline, en: e.target.value } })
                }
                placeholder="Headline (EN)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
              <textarea
                rows={3}
                value={profile.executiveSummary.ar}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    executiveSummary: { ...profile.executiveSummary, ar: e.target.value },
                  })
                }
                placeholder="Executive Summary (AR)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
              <textarea
                rows={3}
                value={profile.executiveSummary.en}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    executiveSummary: { ...profile.executiveSummary, en: e.target.value },
                  })
                }
                placeholder="Executive Summary (EN)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
              <textarea
                rows={4}
                value={profile.aboutStory.ar}
                onChange={(e) =>
                  setProfile({ ...profile, aboutStory: { ...profile.aboutStory, ar: e.target.value } })
                }
                placeholder="About Story (AR)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
              <textarea
                rows={4}
                value={profile.aboutStory.en}
                onChange={(e) =>
                  setProfile({ ...profile, aboutStory: { ...profile.aboutStory, en: e.target.value } })
                }
                placeholder="About Story (EN)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold text-[#071F49]">
                {locale === "ar" ? "الإحصائيات في الرئيسية" : "Home Statistics"}
              </p>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {profile.stats.map((st, idx) => (
                  <div key={st.id} className="space-y-1.5 rounded-xl border border-[#DCE2EA] bg-white p-3">
                    <input
                      type="text"
                      value={st.value}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          stats: profile.stats.map((x, i) =>
                            i === idx ? { ...x, value: e.target.value } : x
                          ),
                        })
                      }
                      className="w-full rounded-lg border border-[#DCE2EA] px-2.5 py-1 text-sm font-bold"
                    />
                    <input
                      type="text"
                      value={st.label.ar}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          stats: profile.stats.map((x, i) =>
                            i === idx ? { ...x, label: { ...x.label, ar: e.target.value } } : x
                          ),
                        })
                      }
                      className="w-full rounded-lg border border-[#DCE2EA] px-2.5 py-1 text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>

            <Button type="submit">
              <Save className="h-4 w-4" />
              <span>{dict.common.save}</span>
            </Button>
          </form>
        </GlassCard>
      )}

      {tab === "experiences" && (
        <div className="space-y-6">
          <GlassCard strong>
            <form onSubmit={addExperience} className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                required
                value={expTitleAr}
                onChange={(e) => setExpTitleAr(e.target.value)}
                placeholder="المسمى الوظيفي (عربي)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
              <input
                type="text"
                required
                value={expTitleEn}
                onChange={(e) => setExpTitleEn(e.target.value)}
                placeholder="Role Title (English)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
              <input
                type="text"
                required
                value={expOrgAr}
                onChange={(e) => setExpOrgAr(e.target.value)}
                placeholder="الشركة أو القطاع (عربي)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
              <input
                type="text"
                required
                value={expOrgEn}
                onChange={(e) => setExpOrgEn(e.target.value)}
                placeholder="Company / Sector (English)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
              <input
                type="text"
                value={expPeriodAr}
                onChange={(e) => setExpPeriodAr(e.target.value)}
                placeholder="الفترة (مثال: 2020 - الآن)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
              <select
                value={expCat}
                onChange={(e) => setExpCat(e.target.value as ExperienceCategory)}
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              >
                {Object.keys(dict.experienceCategories)
                  .filter((k) => k !== "all")
                  .map((k) => (
                    <option key={k} value={k}>
                      {dict.experienceCategories[k as ExperienceCategory]}
                    </option>
                  ))}
              </select>
              <textarea
                rows={2}
                value={expSummaryAr}
                onChange={(e) => setExpSummaryAr(e.target.value)}
                placeholder="ملخص الخبرة (عربي)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
              <textarea
                rows={2}
                value={expSummaryEn}
                onChange={(e) => setExpSummaryEn(e.target.value)}
                placeholder="Summary (English)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
              <div className="sm:col-span-2">
                <Button type="submit">
                  <Plus className="h-4 w-4" />
                  <span>{dict.common.create}</span>
                </Button>
              </div>
            </form>
          </GlassCard>

          <div className="space-y-2">
            {experiences.map((exp) => (
              <GlassCard key={exp.id} padding="sm" className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-bold text-[#071F49]">{tText(exp.title)}</p>
                  <p className="text-xs text-[#6682AA]">{tText(exp.organization)}</p>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => adminDeleteDocument("experiences", exp.id, actor, `Deleted experience ${exp.id}`).then(reload)}
                >
                  <Trash2 className="h-4 w-4 text-red-600" />
                </Button>
              </GlassCard>
            ))}
          </div>
        </div>
      )}

      {tab === "expertise" && (
        <div className="grid gap-3 md:grid-cols-2">
          {expertise.map((item) => (
            <GlassCard key={item.id} className="space-y-2">
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-[#071F49]">{tText(item.title)}</h2>
                <Badge variant="blue">#{item.order}</Badge>
              </div>
              <p className="text-xs text-[#17243A]/80">{tText(item.tagline)}</p>
            </GlassCard>
          ))}
        </div>
      )}

      {tab === "skills" && (
        <div className="space-y-6">
          <GlassCard strong>
            <form onSubmit={addSkill} className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                required
                value={skNameAr}
                onChange={(e) => setSkNameAr(e.target.value)}
                placeholder="اسم المهارة (عربي)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
              <input
                type="text"
                required
                value={skNameEn}
                onChange={(e) => setSkNameEn(e.target.value)}
                placeholder="Skill Name (English)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
              <select
                value={skCat}
                onChange={(e) => setSkCat(e.target.value as SkillCategory)}
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              >
                {Object.keys(dict.skillCategories)
                  .filter((k) => k !== "all")
                  .map((k) => (
                    <option key={k} value={k}>
                      {dict.skillCategories[k as SkillCategory]}
                    </option>
                  ))}
              </select>
              <input
                type="number"
                min={1}
                max={100}
                value={skLevel}
                onChange={(e) => setSkLevel(Number(e.target.value))}
                placeholder="Proficiency %"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
              <input
                type="text"
                value={skDescAr}
                onChange={(e) => setSkDescAr(e.target.value)}
                placeholder="الوصف (عربي)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
              <input
                type="text"
                value={skDescEn}
                onChange={(e) => setSkDescEn(e.target.value)}
                placeholder="Description (English)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
              <div className="sm:col-span-2">
                <Button type="submit">
                  <Plus className="h-4 w-4" />
                  <span>{dict.common.create}</span>
                </Button>
              </div>
            </form>
          </GlassCard>

          <div className="grid gap-2 sm:grid-cols-2">
            {skills.map((sk) => (
              <GlassCard key={sk.id} padding="sm" className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-[#071F49]">{tText(sk.name)}</p>
                  <p className="text-xs text-[#6682AA]">{sk.category} • {sk.level}%</p>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => adminDeleteDocument("skills", sk.id, actor, `Deleted skill ${sk.id}`).then(reload)}
                >
                  <Trash2 className="h-4 w-4 text-red-600" />
                </Button>
              </GlassCard>
            ))}
          </div>
        </div>
      )}

      {tab === "certifications" && (
        <div className="space-y-6">
          <GlassCard strong>
            <form onSubmit={addCertification} className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                required
                value={certTitleAr}
                onChange={(e) => setCertTitleAr(e.target.value)}
                placeholder="اسم الشهادة (عربي)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
              <input
                type="text"
                required
                value={certTitleEn}
                onChange={(e) => setCertTitleEn(e.target.value)}
                placeholder="Certificate Title (English)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
              <input
                type="text"
                required
                value={certIssuerAr}
                onChange={(e) => setCertIssuerAr(e.target.value)}
                placeholder="الجهة المانحة (عربي)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
              <input
                type="text"
                required
                value={certIssuerEn}
                onChange={(e) => setCertIssuerEn(e.target.value)}
                placeholder="Issuer (English)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
              <input
                type="text"
                value={certDate}
                onChange={(e) => setCertDate(e.target.value)}
                placeholder="Issue Date (e.g. 2024)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
              <div className="grid grid-cols-2 gap-2">
                <FileUploader
                  folder="certificates"
                  accept="image/*"
                  label="صورة الشهادة"
                  onUploaded={(att) => setCertImg(att.downloadUrl)}
                />
                <FileUploader
                  folder="certificates"
                  accept=".pdf"
                  label="ملف PDF"
                  onUploaded={(att) => setCertPdf(att.downloadUrl)}
                />
              </div>
              <div className="sm:col-span-2">
                <Button type="submit">
                  <Plus className="h-4 w-4" />
                  <span>{dict.common.create}</span>
                </Button>
              </div>
            </form>
          </GlassCard>

          <div className="grid gap-3 md:grid-cols-3">
            {certifications.map((c) => (
              <GlassCard key={c.id} padding="sm" className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-[#071F49]">{tText(c.title)}</p>
                  <p className="text-xs text-[#6682AA]">{tText(c.issuer)}</p>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => adminDeleteDocument("certifications", c.id, actor, `Deleted cert ${c.id}`).then(reload)}
                >
                  <Trash2 className="h-4 w-4 text-red-600" />
                </Button>
              </GlassCard>
            ))}
          </div>
        </div>
      )}

      {tab === "training" && (
        <div className="grid gap-4 md:grid-cols-2">
          {training.map((t) => (
            <GlassCard key={t.id} className="space-y-2">
              <Badge variant="blue">{tText(t.category)}</Badge>
              <h2 className="font-bold text-[#071F49]">{tText(t.title)}</h2>
              <p className="text-xs text-[#6682AA]">{tText(t.institution)}</p>
              <p className="text-sm text-[#17243A]/80">{tText(t.description)}</p>
            </GlassCard>
          ))}
        </div>
      )}

      {tab === "articles" && (
        <div className="space-y-6">
          <GlassCard strong>
            <form onSubmit={addArticle} className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                required
                value={artTitleAr}
                onChange={(e) => setArtTitleAr(e.target.value)}
                placeholder="عنوان المقال (عربي)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
              <input
                type="text"
                required
                value={artTitleEn}
                onChange={(e) => setArtTitleEn(e.target.value)}
                placeholder="Article Title (English)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
              <input
                type="text"
                value={artSlug}
                onChange={(e) => setArtSlug(e.target.value)}
                placeholder="Slug"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
              <select
                value={artCat}
                onChange={(e) => setArtCat(e.target.value as ArticleCategory)}
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              >
                {Object.keys(dict.articleCategories)
                  .filter((k) => k !== "all")
                  .map((k) => (
                    <option key={k} value={k}>
                      {dict.articleCategories[k as ArticleCategory]}
                    </option>
                  ))}
              </select>
              <textarea
                rows={2}
                value={artExcerptAr}
                onChange={(e) => setArtExcerptAr(e.target.value)}
                placeholder="مقتطف (عربي)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
              <textarea
                rows={2}
                value={artExcerptEn}
                onChange={(e) => setArtExcerptEn(e.target.value)}
                placeholder="Excerpt (English)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
              <textarea
                rows={5}
                value={artContentAr}
                onChange={(e) => setArtContentAr(e.target.value)}
                placeholder="محتوى المقال (عربي)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
              <textarea
                rows={5}
                value={artContentEn}
                onChange={(e) => setArtContentEn(e.target.value)}
                placeholder="Article Content (English)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
              <input
                type="text"
                value={artTags}
                onChange={(e) => setArtTags(e.target.value)}
                placeholder="Tags (comma separated)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
              <select
                value={artStatus}
                onChange={(e) => setArtStatus(e.target.value as PublishStatus)}
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              >
                <option value="draft">{dict.common.draft}</option>
                <option value="published">{dict.common.published}</option>
              </select>
              <div className="sm:col-span-2">
                <FileUploader
                  folder="articles"
                  accept="image/*"
                  label={locale === "ar" ? "صورة الغلاف" : "Article Cover Image"}
                  onUploaded={(att) => setArtCover(att.downloadUrl)}
                />
              </div>
              <div className="sm:col-span-2">
                <Button type="submit">
                  <Save className="h-4 w-4" />
                  <span>{dict.common.save}</span>
                </Button>
              </div>
            </form>
          </GlassCard>

          <div className="space-y-2">
            {articles.map((a) => (
              <GlassCard key={a.id} padding="sm" className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-bold text-[#071F49]">{tText(a.title)}</p>
                  <Badge variant={a.status === "published" ? "success" : "warning"}>{a.status}</Badge>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => adminDeleteDocument("articles", a.id, actor, `Deleted article ${a.slug}`).then(reload)}
                >
                  <Trash2 className="h-4 w-4 text-red-600" />
                </Button>
              </GlassCard>
            ))}
          </div>
        </div>
      )}

      {tab === "testimonials" && (
        <div className="space-y-6">
          <GlassCard strong>
            <form onSubmit={addTestimonial} className="grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                required
                value={tstNameAr}
                onChange={(e) => setTstNameAr(e.target.value)}
                placeholder="اسم العميل / الشريك (عربي)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
              <input
                type="text"
                required
                value={tstNameEn}
                onChange={(e) => setTstNameEn(e.target.value)}
                placeholder="Author Name (English)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
              <input
                type="text"
                value={tstRoleAr}
                onChange={(e) => setTstRoleAr(e.target.value)}
                placeholder="الصفة أو الشركة (عربي)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
              <input
                type="text"
                value={tstRoleEn}
                onChange={(e) => setTstRoleEn(e.target.value)}
                placeholder="Role / Company (English)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
              <textarea
                rows={2}
                required
                value={tstQuoteAr}
                onChange={(e) => setTstQuoteAr(e.target.value)}
                placeholder="نص التوصية (عربي)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
              <textarea
                rows={2}
                required
                value={tstQuoteEn}
                onChange={(e) => setTstQuoteEn(e.target.value)}
                placeholder="Testimonial Quote (English)"
                className="rounded-xl border border-[#DCE2EA] bg-white px-4 py-2.5 text-sm"
              />
              <div className="sm:col-span-2">
                <Button type="submit">
                  <Plus className="h-4 w-4" />
                  <span>{dict.common.create}</span>
                </Button>
              </div>
            </form>
          </GlassCard>

          <div className="space-y-2">
            {testimonials.map((t) => (
              <GlassCard key={t.id} padding="sm" className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-bold text-[#071F49]">{tText(t.authorName)}</p>
                  <p className="text-xs text-[#17243A]/80">{tText(t.quote)}</p>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => adminDeleteDocument("testimonials", t.id, actor, `Deleted testimonial ${t.id}`).then(reload)}
                >
                  <Trash2 className="h-4 w-4 text-red-600" />
                </Button>
              </GlassCard>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
