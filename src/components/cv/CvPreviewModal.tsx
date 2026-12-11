"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Award,
  Briefcase,
  Check,
  Download,
  ExternalLink,
  FileText,
  Globe2,
  GraduationCap,
  Layers,
  Loader2,
  Mail,
  Printer,
  ShieldCheck,
  Wrench,
  X,
} from "lucide-react";
import type { Locale } from "@/types/ecosystem";
import {
  buildExecutiveCvViewModel,
  type RawExecutiveCvDataset,
} from "@/lib/cv/cv-data-builder";
import {
  generateExecutiveCvPdf,
  triggerBrowserPdfDownload,
} from "@/lib/cv/cv-pdf-generator";
import { trackAnalyticsEvent } from "@/lib/firebase/firestore-service";
import { withBasePath } from "@/lib/base-path";

interface CvPreviewModalProps {
  onClose: () => void;
  initialLocale: Locale;
  rawDataset: RawExecutiveCvDataset | null;
  portraitDataUrl: string;
  loadingData: boolean;
}

export function CvPreviewModal({
  onClose,
  initialLocale,
  rawDataset,
  portraitDataUrl,
  loadingData,
}: CvPreviewModalProps) {
  const [cvLocale, setCvLocale] = useState<Locale>(initialLocale);
  const [viewMode, setViewMode] = useState<"sheet" | "pdf">("sheet");
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadSuccessCount, setDownloadSuccessCount] = useState(0);
  const [pdfPreviewUrl, setPdfPreviewUrl] = useState<string | null>(null);
  const [pdfPreviewLocale, setPdfPreviewLocale] = useState<Locale | null>(null);
  const [loadingPdfPreview, setLoadingPdfPreview] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const pdfUrlRef = useRef<string | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (pdfUrlRef.current) {
        URL.revokeObjectURL(pdfUrlRef.current);
        pdfUrlRef.current = null;
      }
    };
  }, [onClose]);

  const cv = useMemo(() => {
    if (!rawDataset) return null;
    return buildExecutiveCvViewModel(rawDataset, cvLocale);
  }, [rawDataset, cvLocale]);

  const ensurePdfBlobPreview = useCallback(
    async (targetLocale: Locale) => {
      if (!rawDataset) return;
      if (pdfPreviewUrl && pdfPreviewLocale === targetLocale) return;

      setLoadingPdfPreview(true);
      setErrorMsg(null);
      try {
        const res = await generateExecutiveCvPdf(targetLocale, rawDataset);
        if (pdfUrlRef.current) URL.revokeObjectURL(pdfUrlRef.current);
        const url = URL.createObjectURL(res.blob);
        pdfUrlRef.current = url;
        setPdfPreviewUrl(url);
        setPdfPreviewLocale(targetLocale);
      } catch (err: unknown) {
        setErrorMsg(
          err instanceof Error
            ? err.message
            : targetLocale === "ar"
              ? "تعذر إنشاء معاينة PDF"
              : "Failed to render PDF preview"
        );
      } finally {
        setLoadingPdfPreview(false);
      }
    },
    [rawDataset, pdfPreviewUrl, pdfPreviewLocale]
  );

  const isRtl = cvLocale === "ar";

  const handleSelectLanguage = (nextLocale: Locale) => {
    setCvLocale(nextLocale);
    setErrorMsg(null);
    if (viewMode === "pdf") {
      void ensurePdfBlobPreview(nextLocale);
    }
  };

  const handleSelectViewMode = (mode: "sheet" | "pdf") => {
    setViewMode(mode);
    setErrorMsg(null);
    if (mode === "pdf") {
      void ensurePdfBlobPreview(cvLocale);
    }
  };

  const handleDownloadPdf = async () => {
    if (!rawDataset) return;
    setIsDownloading(true);
    setErrorMsg(null);
    try {
      const res = await generateExecutiveCvPdf(cvLocale, rawDataset);
      triggerBrowserPdfDownload(res.blob, res.filename);
      setDownloadSuccessCount((c) => c + 1);
      trackAnalyticsEvent("/cv-download", cvLocale, "cv_download").catch(() => undefined);
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : isRtl
            ? "حدث خطأ أثناء توليد ملف PDF"
            : "Failed to generate PDF"
      );
    } finally {
      setIsDownloading(false);
    }
  };

  const handlePrintPdf = async () => {
    if (!rawDataset) return;
    try {
      const res = await generateExecutiveCvPdf(cvLocale, rawDataset);
      const url = URL.createObjectURL(res.blob);
      const win = window.open(url, "_blank", "noopener,noreferrer");
      if (win) {
        win.addEventListener("load", () => {
          try {
            win.print();
          } catch {
            // Browser handles native PDF print button cleanly
          }
        });
      }
      window.setTimeout(() => URL.revokeObjectURL(url), 120_000);
    } catch {
      window.print();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isRtl ? "معاينة السيرة الذاتية التنفيذية" : "Executive CV Preview"}
      data-cv-preview-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#061229]/75 p-2 backdrop-blur-md sm:p-5"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex max-h-[95vh] w-full max-w-[1060px] flex-col overflow-hidden rounded-2xl border border-[#071F49]/20 bg-[#EEF2F7] shadow-[0_36px_96px_-20px_rgba(4,16,40,0.72)]">
        {/* Refined Executive Control Bar — Solid Royal Navy & Matte Silver (Zero AI Gradients) */}
        <div
          dir={isRtl ? "rtl" : "ltr"}
          className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D5DFEC] bg-white px-4 py-3 sm:px-6"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#071F49] text-white">
              <FileText className="h-4.5 w-4.5" />
            </div>
            <div>
              <h2 className="text-sm font-extrabold tracking-tight text-[#071F49] sm:text-base">
                {isRtl
                  ? "السيرة الذاتية التنفيذية — Executive Dossier"
                  : "Executive Dossier & Curriculum Vitae"}
              </h2>
              <p className="text-[11px] font-medium text-[#5A6F8E]">
                {cv
                  ? isRtl
                    ? `نسخة موثقة ومحدثة تلقائيًا • ${cv.generatedDateLabel}`
                    : `Verified Live Record • ${cv.generatedDateLabel}`
                  : isRtl
                    ? "جارٍ تجهيز الملف التنفيذي..."
                    : "Preparing executive dossier..."}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Independent Arabic (RTL) / English (LTR) Switcher */}
            <div
              role="group"
              aria-label={isRtl ? "اختيار لغة السيرة الذاتية" : "Choose CV Language"}
              className="inline-flex rounded-lg border border-[#D5DFEC] bg-[#F4F7FB] p-0.5"
            >
              <button
                type="button"
                data-cv-lang-btn="ar"
                onClick={() => handleSelectLanguage("ar")}
                className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-bold transition ${
                  cvLocale === "ar"
                    ? "bg-[#071F49] text-white"
                    : "text-[#071F49]/70 hover:text-[#071F49]"
                }`}
              >
                العربية (RTL)
              </button>
              <button
                type="button"
                data-cv-lang-btn="en"
                onClick={() => handleSelectLanguage("en")}
                className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-bold transition ${
                  cvLocale === "en"
                    ? "bg-[#071F49] text-white"
                    : "text-[#071F49]/70 hover:text-[#071F49]"
                }`}
              >
                English (LTR)
              </button>
            </div>

            {/* Executive Folio vs Vector PDF Toggle */}
            <div className="inline-flex rounded-lg border border-[#D5DFEC] bg-[#F4F7FB] p-0.5">
              <button
                type="button"
                data-cv-mode-btn="sheet"
                onClick={() => handleSelectViewMode("sheet")}
                className={`cursor-pointer rounded-md px-2.5 py-1.5 text-xs font-bold transition ${
                  viewMode === "sheet"
                    ? "bg-white text-[#071F49] shadow-2xs"
                    : "text-[#5A6F8E] hover:text-[#071F49]"
                }`}
              >
                {isRtl ? "الملف التنفيذي" : "Executive Folio"}
              </button>
              <button
                type="button"
                data-cv-mode-btn="pdf"
                onClick={() => handleSelectViewMode("pdf")}
                className={`cursor-pointer rounded-md px-2.5 py-1.5 text-xs font-bold transition ${
                  viewMode === "pdf"
                    ? "bg-white text-[#071F49] shadow-2xs"
                    : "text-[#5A6F8E] hover:text-[#071F49]"
                }`}
              >
                {isRtl ? "معاينة PDF" : "Vector PDF"}
              </button>
            </div>

            <button
              type="button"
              onClick={handlePrintPdf}
              disabled={!cv}
              title={isRtl ? "طباعة" : "Print"}
              className="hidden sm:inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#D5DFEC] bg-white px-3 py-2 text-xs font-bold text-[#071F49] transition hover:border-[#071F49]/40 disabled:opacity-50"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>{isRtl ? "طباعة" : "Print"}</span>
            </button>

            <button
              type="button"
              data-cv-modal-download="true"
              onClick={handleDownloadPdf}
              disabled={!cv || isDownloading}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#071F49] px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-[#0D2C66] disabled:cursor-wait disabled:opacity-70"
            >
              {isDownloading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Download className="h-3.5 w-3.5" />
              )}
              <span>
                {isDownloading
                  ? isRtl
                    ? "جاري التوليد..."
                    : "Generating..."
                  : isRtl
                    ? "تحميل PDF"
                    : "Download PDF"}
              </span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label={isRtl ? "إغلاق المعاينة" : "Close preview"}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#D5DFEC] bg-white text-[#071F49] transition hover:bg-[#F4F7FB]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Status Feedback Strip */}
        {(errorMsg || downloadSuccessCount > 0) && (
          <div
            dir={isRtl ? "rtl" : "ltr"}
            className={`flex items-center justify-between px-6 py-2 text-xs font-semibold ${
              errorMsg ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-900"
            }`}
          >
            <span>
              {errorMsg
                ? errorMsg
                : isRtl
                  ? `تم تحميل ملف السيرة الذاتية التنفيذية بصيغة PDF بنجاح (${cvLocale.toUpperCase()}).`
                  : `Executive PDF downloaded successfully (${cvLocale.toUpperCase()}).`}
            </span>
          </div>
        )}

        {/* Scrollable Luxury Print-Grade Folio Canvas */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-6">
          {loadingData || !cv ? (
            <div className="flex h-72 flex-col items-center justify-center gap-3 text-[#071F49]">
              <Loader2 className="h-7 w-7 animate-spin text-[#071F49]" />
              <p className="text-sm font-bold">
                {isRtl
                  ? "جارٍ تجهيز الملف التنفيذي من أحدث البيانات..."
                  : "Building verified executive dossier..."}
              </p>
            </div>
          ) : viewMode === "pdf" ? (
            <div className="flex h-[70vh] w-full flex-col overflow-hidden rounded-xl border border-[#CBD6E6] bg-white shadow-inner">
              {loadingPdfPreview || !pdfPreviewUrl || pdfPreviewLocale !== cvLocale ? (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-[#071F49]">
                  <Loader2 className="h-7 w-7 animate-spin text-[#071F49]" />
                  <p className="text-sm font-bold">
                    {isRtl
                      ? "جاري تجهيز نسخة PDF للطباعة..."
                      : "Rendering print-ready vector PDF..."}
                  </p>
                </div>
              ) : (
                <iframe
                  title={isRtl ? "معاينة ملف PDF" : "Live PDF Preview"}
                  src={`${pdfPreviewUrl}#toolbar=1&navpanes=0`}
                  className="h-full w-full border-0"
                />
              )}
            </div>
          ) : (
            /* =========================================================================
               BESPOKE ARCHITECTURAL EXECUTIVE DOSSIER (McKinsey / Private-Banking Grade)
            ========================================================================= */
            <article
              dir={cv.dir}
              data-cv-sheet-locale={cv.locale}
              className="mx-auto max-w-[960px] overflow-hidden border border-[#C6D2E3] bg-white shadow-[0_28px_70px_-24px_rgba(7,31,73,0.34)]"
            >
              {/* TOP PUBLICATION MASTHEAD — Official AE Eagle Identity + Champagne-Gold Double Rule */}
              <header className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-[#071F49] bg-[#FAFCFF] px-6 py-4 sm:px-8">
                <div dir="ltr" className="flex items-center gap-3">
                  <img
                    src={withBasePath("/brand/ae-infinity.png")}
                    alt="AE"
                    className="h-9 w-auto object-contain"
                  />
                  <span aria-hidden="true" className="h-6 w-px bg-[#C7D3E3]" />
                  <img
                    src={withBasePath("/brand/ae-wordmark.png")}
                    alt="Ahmed Elgarhy"
                    className="h-6 w-auto object-contain"
                  />
                </div>

                <div className="flex items-center gap-3 text-[10.5px] font-bold tracking-[0.14em] text-[#5A6F8E] uppercase">
                  <span className="text-[#071F49]">
                    {isRtl ? "ملف تنفيذي معتمد" : "EXECUTIVE DOSSIER"}
                  </span>
                  <span aria-hidden="true" className="h-3 w-px bg-[#C9B280]" />
                  <span dir="ltr" className="font-mono text-[#071F49]">
                    {cv.domain.replace(/^https?:\/\//, "")}
                  </span>
                </div>
              </header>
              <div className="h-[2px] w-full bg-[#C9B280]" />

              {/* TWO-COLUMN ARCHITECTURAL BODY */}
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* EXECUTIVE ROYAL NAVY IDENTITY SPINE (col-span-4) */}
                <aside className="flex flex-col justify-between bg-[#071F49] p-6 text-white lg:col-span-4 sm:p-7">
                  <div className="space-y-7">
                    {/* Studio Portrait Framed with Muted Gold Hairline */}
                    <div className="mx-auto w-full max-w-[230px]">
                      <div className="relative overflow-hidden border border-[#C9B280]/55 bg-[#0C2859] p-1.5 shadow-xl">
                        <div className="relative aspect-[4/4.6] overflow-hidden bg-[#EEF3FA]">
                          <img
                            src={
                              portraitDataUrl ||
                              withBasePath("/images/ahmed-portrait-original.png")
                            }
                            alt={cv.namePrimary}
                            className="h-full w-full object-cover object-top"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#071F49]/85 to-transparent"
                          />
                        </div>
                      </div>
                      <div className="mt-3 border-y border-[#C9B280]/40 py-1.5 text-center text-[11px] font-bold tracking-wider text-[#E8D7B0]">
                        {cv.yearsBadge}
                      </div>
                    </div>

                    {/* Direct Executive Contact Ledger */}
                    <div className="space-y-2.5">
                      <h4 className="border-b border-white/15 pb-1.5 text-[11px] font-extrabold tracking-[0.12em] text-[#C9B280] uppercase">
                        {isRtl ? "بيانات التواصل الرسمية" : "EXECUTIVE CONTACT"}
                      </h4>
                      <div className="space-y-2 text-xs text-white/90">
                        <a
                          href={`mailto:${cv.email}`}
                          className="flex items-center gap-2.5 transition hover:text-[#E8D7B0]"
                        >
                          <Mail className="h-3.5 w-3.5 shrink-0 text-[#C9B280]" />
                          <span dir="ltr" className="truncate font-medium">
                            {cv.email}
                          </span>
                        </a>
                        <a
                          href={cv.domain}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2.5 transition hover:text-[#E8D7B0]"
                        >
                          <Globe2 className="h-3.5 w-3.5 shrink-0 text-[#C9B280]" />
                          <span dir="ltr" className="truncate font-medium">
                            {cv.domain.replace(/^https?:\/\//, "")}
                          </span>
                        </a>
                        {cv.contacts
                          .filter(
                            (c) =>
                              !c.href.startsWith("mailto:") &&
                              c.href !== cv.domain &&
                              c.value !== cv.domain.replace(/^https?:\/\//, "")
                          )
                          .slice(0, 6)
                          .map((c) => (
                            <a
                              key={c.id}
                              href={c.href}
                              target={c.href.startsWith("http") ? "_blank" : undefined}
                              rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                              className="flex items-center justify-between gap-2 border-b border-white/8 pb-1.5 text-[11px] text-white/80 transition hover:text-[#E8D7B0]"
                            >
                              <span className="shrink-0 font-semibold text-white/65">{c.label}</span>
                              <span dir="ltr" className="truncate font-mono text-[10px]">
                                {c.value.replace(/^https?:\/\/(www\.)?/, "")}
                              </span>
                            </a>
                          ))}
                      </div>
                    </div>

                    {/* Core Executive Skills — Precision Hairline Bars */}
                    <div className="space-y-4">
                      <h4 className="border-b border-white/15 pb-1.5 text-[11px] font-extrabold tracking-[0.12em] text-[#C9B280] uppercase">
                        {isRtl ? "الكفاءات التنفيذية والتقنية" : "CORE COMPETENCIES"}
                      </h4>
                      <div className="space-y-4">
                        {cv.skillGroups.map((group) => (
                          <div key={group.key} className="space-y-2">
                            <div className="text-[10.5px] font-bold text-[#AFC6E8]">
                              {group.label}
                            </div>
                            {group.items.map((sk) => (
                              <div key={sk.id} className="space-y-1">
                                <div className="flex items-center justify-between text-[11px]">
                                  <span className="font-medium text-white/92">{sk.name}</span>
                                  <span className="font-mono text-[10px] text-[#E8D7B0]">
                                    {sk.level}%
                                  </span>
                                </div>
                                <div className="h-[3px] w-full bg-white/15">
                                  <div
                                    className="h-full bg-[#C9B280]"
                                    style={{ width: `${sk.level}%` }}
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Certifications & Credentials */}
                    <div className="space-y-3">
                      <h4 className="border-b border-white/15 pb-1.5 text-[11px] font-extrabold tracking-[0.12em] text-[#C9B280] uppercase">
                        {isRtl ? "الاعتمادات والشهادات" : "ACCREDITATIONS"}
                      </h4>
                      <div className="space-y-3">
                        {cv.certifications.map((cert) => (
                          <div
                            key={cert.id}
                            className="border-s-2 border-[#C9B280] ps-3 space-y-0.5"
                          >
                            <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#E8D7B0]">
                              <Award className="h-3 w-3 shrink-0" />
                              <span>{cert.typeLabel}</span>
                            </div>
                            <div className="text-xs font-bold leading-snug text-white">
                              {cert.title}
                            </div>
                            <div className="text-[10.5px] text-white/65">{cert.issuer}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Languages */}
                    <div className="space-y-2.5">
                      <h4 className="border-b border-white/15 pb-1.5 text-[11px] font-extrabold tracking-[0.12em] text-[#C9B280] uppercase">
                        {isRtl ? "اللغات" : "LANGUAGES"}
                      </h4>
                      <div className="space-y-2">
                        {cv.languages.map((lang) => (
                          <div key={lang.id} className="space-y-1">
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="font-bold text-white">{lang.name}</span>
                              <span className="text-[10px] text-[#E8D7B0]">{lang.level}</span>
                            </div>
                            <div className="h-[3px] w-full bg-white/15">
                              <div
                                className="h-full bg-white/85"
                                style={{ width: `${lang.proficiency}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Sidebar Bottom Authenticity Stamp */}
                  <div className="mt-8 border-t border-white/15 pt-4 text-[10px] text-white/60">
                    <div className="flex items-center gap-1.5 font-bold text-[#E8D7B0]">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      <span>{isRtl ? "بيانات موثقة ومحدثة" : "Verified Executive Profile"}</span>
                    </div>
                    <div className="mt-1">
                      {isRtl
                        ? `آخر تحديث: ${cv.generatedDateLabel}`
                        : `Updated: ${cv.generatedDateLabel}`}
                    </div>
                  </div>
                </aside>

                {/* MAIN IVORY-WHITE EDITORIAL CONTENT FOLIO (col-span-8) */}
                <main className="space-y-7 bg-white p-6 lg:col-span-8 sm:p-8">
                  {/* Authoritative Nameplate & Positioning */}
                  <section className="border-b border-[#D5DFEC] pb-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div>
                        <h3 className="text-3xl font-black tracking-tight text-[#071F49] sm:text-4xl">
                          {cv.namePrimary}
                        </h3>
                        <p className="mt-0.5 text-sm font-bold tracking-wider text-[#5A6F8E] uppercase">
                          {cv.nameSecondary}
                        </p>
                      </div>
                      <span className="border border-[#C9B280] bg-[#FAF6EC] px-3 py-1 text-[10.5px] font-extrabold text-[#7B612B]">
                        {isRtl ? "قائد تنفيذي ومستشار نمو" : "EXECUTIVE LEADER & ARCHITECT"}
                      </span>
                    </div>

                    <p className="mt-3 text-sm font-bold leading-relaxed text-[#17243A]">
                      {cv.headline}
                    </p>

                    {/* Wall-Street Editorial Ledger KPI Strip */}
                    <div className="mt-5 grid grid-cols-2 divide-y divide-[#E3EAF3] border-y border-[#071F49]/15 sm:grid-cols-4 sm:divide-x sm:divide-y-0 rtl:sm:divide-x-reverse">
                      {cv.stats.map((st) => (
                        <div key={st.id} className="px-3 py-3 text-center">
                          <div className="font-mono text-xl font-black text-[#071F49]">
                            {st.value}
                          </div>
                          <div className="mt-0.5 text-[10.5px] font-bold text-[#5A6F8E]">
                            {st.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* 01 — EXECUTIVE PROFILE & LEADERSHIP PHILOSOPHY */}
                  <section className="space-y-4">
                    <div className="flex items-center gap-2.5 border-b border-[#071F49]/15 pb-2">
                      <span className="font-mono text-xs font-black text-[#9A7E43]">01</span>
                      <h4 className="text-sm font-black tracking-wide text-[#071F49] uppercase">
                        {isRtl
                          ? "الملخص التنفيذي وفلسفة القيادة"
                          : "EXECUTIVE PROFILE & PHILOSOPHY"}
                      </h4>
                    </div>

                    <blockquote className="border-s-[3px] border-[#071F49] bg-[#F8FAFD] px-4 py-3 text-xs font-bold leading-relaxed text-[#071F49] sm:text-[13px]">
                      {cv.executiveSummary}
                    </blockquote>

                    <p className="text-xs leading-relaxed text-[#253652] sm:text-[13px]">
                      {cv.aboutStory}
                    </p>

                    <div className="grid gap-3 pt-1 sm:grid-cols-2">
                      <div className="border border-[#DDE5F0] bg-[#FCFDFE] p-3.5">
                        <div className="text-[11px] font-extrabold text-[#071F49]">
                          {isRtl ? "فلسفة العمل" : "Work Philosophy"}
                        </div>
                        <p className="mt-1 text-[11.5px] leading-relaxed text-[#3A4D6B]">
                          {cv.workPhilosophy}
                        </p>
                      </div>
                      <div className="border border-[#DDE5F0] bg-[#FCFDFE] p-3.5">
                        <div className="text-[11px] font-extrabold text-[#071F49]">
                          {isRtl ? "القيادة الإدارية" : "Management Leadership"}
                        </div>
                        <p className="mt-1 text-[11.5px] leading-relaxed text-[#3A4D6B]">
                          {cv.leadershipNote}
                        </p>
                      </div>
                    </div>

                    <ul className="grid gap-1.5 pt-1 sm:grid-cols-2">
                      {cv.administrativeHighlights.map((item, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-[11.5px] font-medium text-[#1E304E]"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9A7E43]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>

                  {/* 02 — ARCHITECTURAL CAREER TIMELINE */}
                  <section className="space-y-4">
                    <div className="flex items-center gap-2.5 border-b border-[#071F49]/15 pb-2">
                      <span className="font-mono text-xs font-black text-[#9A7E43]">02</span>
                      <Briefcase className="h-3.5 w-3.5 text-[#071F49]" />
                      <h4 className="text-sm font-black tracking-wide text-[#071F49] uppercase">
                        {isRtl ? "المسيرة المهنية والقيادية" : "EXECUTIVE CAREER TIMELINE"}
                      </h4>
                    </div>

                    <div className="relative space-y-5 border-s border-[#CBD6E6] ps-5">
                      {cv.experiences.map((exp) => (
                        <div key={exp.id} className="relative">
                          {/* Crisp Architectural Timeline Node */}
                          <span
                            aria-hidden="true"
                            className="absolute -start-[25.5px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#071F49] bg-white"
                          />
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <div>
                              <h5 className="text-sm font-extrabold text-[#071F49]">
                                {exp.title}
                              </h5>
                              <p className="text-xs font-bold text-[#5A6F8E]">
                                {exp.organization} • {exp.categoryLabel}
                              </p>
                            </div>
                            <span className="border border-[#D5DFEC] bg-[#F5F8FC] px-2.5 py-0.5 font-mono text-[10.5px] font-bold text-[#071F49]">
                              {exp.period}
                            </span>
                          </div>

                          <p className="mt-1.5 text-xs leading-relaxed text-[#253652]">
                            {exp.summary}
                          </p>

                          <ul className="mt-2 space-y-1">
                            {exp.responsibilities.map((line, rIdx) => (
                              <li
                                key={rIdx}
                                className="flex items-start gap-2 text-[11.5px] text-[#3A4D6B]"
                              >
                                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#9A7E43]" />
                                <span>{line}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* 03 — OPERATING MODEL & 14 SPECIALIZATIONS */}
                  <section className="space-y-4">
                    <div className="flex items-center gap-2.5 border-b border-[#071F49]/15 pb-2">
                      <span className="font-mono text-xs font-black text-[#9A7E43]">03</span>
                      <Layers className="h-3.5 w-3.5 text-[#071F49]" />
                      <h4 className="text-sm font-black tracking-wide text-[#071F49] uppercase">
                        {isRtl
                          ? "منهجية التنفيذ والتخصصات الـ 14"
                          : "OPERATING MODEL & 14 DISCIPLINES"}
                      </h4>
                    </div>

                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {cv.operatingModel.map((phase) => (
                        <div
                          key={phase.step}
                          className="border border-[#DDE5F0] bg-[#FAFBFD] p-3"
                        >
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[11px] font-black text-[#9A7E43]">
                              {phase.step}
                            </span>
                            <span className="text-xs font-extrabold text-[#071F49]">
                              {phase.title}
                            </span>
                          </div>
                          <p className="mt-1 text-[11px] leading-relaxed text-[#3A4D6B]">
                            {phase.description}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {cv.specializations.map((spec) => (
                        <a
                          key={spec.id}
                          href={spec.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="border border-[#D5DFEC] bg-white px-2.5 py-1 text-[11px] font-bold text-[#071F49] transition hover:border-[#071F49] hover:bg-[#071F49] hover:text-white"
                        >
                          {spec.title}
                        </a>
                      ))}
                    </div>
                  </section>

                  {/* 04 — SELECTED PLATFORMS, PROJECTS & TECHNOLOGY STACK */}
                  <section className="space-y-4">
                    <div className="flex items-center gap-2.5 border-b border-[#071F49]/15 pb-2">
                      <span className="font-mono text-xs font-black text-[#9A7E43]">04</span>
                      <Wrench className="h-3.5 w-3.5 text-[#071F49]" />
                      <h4 className="text-sm font-black tracking-wide text-[#071F49] uppercase">
                        {isRtl
                          ? "المنصات والمشاريع والتقنيات"
                          : "SELECTED PLATFORMS & TECH STACK"}
                      </h4>
                    </div>

                    {cv.projects.length > 0 && (
                      <div className="grid gap-3 sm:grid-cols-2">
                        {cv.projects.map((proj) => (
                          <div
                            key={proj.id}
                            className="border border-[#DDE5F0] bg-white p-3.5 space-y-1.5"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <h5 className="text-xs font-extrabold text-[#071F49]">
                                {proj.title}
                              </h5>
                              <span className="border border-[#D5DFEC] bg-[#F5F8FC] px-2 py-0.5 text-[9.5px] font-bold text-[#071F49]">
                                {proj.category}
                              </span>
                            </div>
                            <p className="text-[11px] leading-relaxed text-[#3A4D6B]">
                              {proj.summary}
                            </p>
                            <a
                              href={proj.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono text-[10.5px] font-bold text-[#071F49] hover:underline"
                            >
                              <span dir="ltr">{proj.url.replace(/^https?:\/\//, "")}</span>
                              <ExternalLink className="h-2.5 w-2.5" />
                            </a>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {cv.toolGroups.map((grp) => (
                        <div
                          key={grp.id}
                          className="border border-[#DDE5F0] bg-[#FAFBFD] p-3"
                        >
                          <div className="mb-1.5 text-[11px] font-extrabold text-[#071F49]">
                            {grp.title}
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {grp.items.map((tool) => (
                              <span
                                key={tool}
                                className="border border-[#D5DFEC] bg-white px-2 py-0.5 text-[10.5px] font-semibold text-[#1E304E]"
                              >
                                {tool}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* 05 — EXECUTIVE TRAINING & COACHING PROGRAMS */}
                  {cv.training.length > 0 && (
                    <section className="space-y-3">
                      <div className="flex items-center gap-2.5 border-b border-[#071F49]/15 pb-2">
                        <span className="font-mono text-xs font-black text-[#9A7E43]">05</span>
                        <GraduationCap className="h-3.5 w-3.5 text-[#071F49]" />
                        <h4 className="text-sm font-black tracking-wide text-[#071F49] uppercase">
                          {isRtl ? "البرامج التدريبية والتأهيل القيادي" : "EXECUTIVE TRAINING PROGRAMS"}
                        </h4>
                      </div>
                      <div className="grid gap-2.5 sm:grid-cols-2">
                        {cv.training.map((prog) => (
                          <div
                            key={prog.id}
                            className="border-s-2 border-[#071F49] bg-[#FAFBFD] px-3.5 py-2.5"
                          >
                            <div className="text-xs font-extrabold text-[#071F49]">
                              {prog.title}
                            </div>
                            <p className="mt-1 text-[11px] leading-relaxed text-[#3A4D6B]">
                              {prog.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {/* FORMAL EDITORIAL AUTHENTICITY FOOTER */}
                  <footer className="flex flex-wrap items-center justify-between gap-3 border-t-2 border-[#071F49] pt-4 text-[10.5px] text-[#5A6F8E]">
                    <div className="flex items-center gap-2">
                      <img
                        src={withBasePath("/brand/ae-infinity.png")}
                        alt=""
                        className="h-5 w-auto opacity-85"
                      />
                      <span className="font-bold text-[#071F49]">
                        {isRtl
                          ? "سيرة ذاتية تنفيذية رسمية — أحمد الجارحي"
                          : "Official Executive Curriculum Vitae — Ahmed Elgarhy"}
                      </span>
                    </div>
                    <span dir="ltr" className="font-mono font-bold text-[#071F49]">
                      ahmedelgarhy.com
                    </span>
                  </footer>
                </main>
              </div>
            </article>
          )}
        </div>
      </div>
    </div>
  );
}
