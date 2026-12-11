"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Award,
  Briefcase,
  CheckCircle2,
  Code2,
  Download,
  ExternalLink,
  FileText,
  Globe2,
  GraduationCap,
  Layers,
  Loader2,
  Mail,
  Printer,
  Sparkles,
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#051536]/65 p-2.5 backdrop-blur-md sm:p-5"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#1250C2]/25 bg-[#F8FAFF] shadow-[0_32px_90px_-16px_rgba(5,21,54,0.62)]">
        {/* Sticky Modal Header & Controls */}
        <div
          dir={isRtl ? "rtl" : "ltr"}
          className="flex flex-wrap items-center justify-between gap-3 border-b border-[#071F49]/10 bg-white/95 px-4 py-3.5 sm:px-6"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#071F49] to-[#1250C2] text-white shadow-sm">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-sm font-extrabold text-[#071F49] sm:text-base">
                {isRtl
                  ? "السيرة الذاتية التنفيذية الديناميكية — Executive CV"
                  : "Dynamic Executive CV Engine"}
              </h2>
              <p className="text-[11px] font-medium text-[#4F6486]">
                {cv
                  ? isRtl
                    ? `مبنية من أحدث البيانات الموثقة • ${cv.generatedDateLabel}`
                    : `Built live from verified site records • ${cv.generatedDateLabel}`
                  : isRtl
                    ? "جارٍ تجميع أحدث البيانات الموثقة..."
                    : "Aggregating latest verified site records..."}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Independent Arabic (RTL) / English (LTR) Switcher */}
            <div
              role="group"
              aria-label={isRtl ? "اختيار لغة السيرة الذاتية" : "Choose CV Language"}
              className="inline-flex rounded-xl border border-[#071F49]/15 bg-[#EEF3FA] p-1"
            >
              <button
                type="button"
                data-cv-lang-btn="ar"
                onClick={() => handleSelectLanguage("ar")}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  cvLocale === "ar"
                    ? "bg-[#071F49] text-white shadow-sm"
                    : "text-[#071F49]/75 hover:text-[#071F49]"
                }`}
              >
                العربية (RTL)
              </button>
              <button
                type="button"
                data-cv-lang-btn="en"
                onClick={() => handleSelectLanguage("en")}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                  cvLocale === "en"
                    ? "bg-[#071F49] text-white shadow-sm"
                    : "text-[#071F49]/75 hover:text-[#071F49]"
                }`}
              >
                English (LTR)
              </button>
            </div>

            {/* Interactive View vs Actual Embedded Vector PDF Toggle */}
            <div className="inline-flex rounded-xl border border-[#071F49]/15 bg-white p-1">
              <button
                type="button"
                data-cv-mode-btn="sheet"
                onClick={() => handleSelectViewMode("sheet")}
                className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                  viewMode === "sheet"
                    ? "bg-[#1250C2]/12 text-[#1250C2]"
                    : "text-[#4F6486] hover:text-[#071F49]"
                }`}
              >
                {isRtl ? "عرض تفاعلي" : "Executive Sheet"}
              </button>
              <button
                type="button"
                data-cv-mode-btn="pdf"
                onClick={() => handleSelectViewMode("pdf")}
                className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                  viewMode === "pdf"
                    ? "bg-[#1250C2]/12 text-[#1250C2]"
                    : "text-[#4F6486] hover:text-[#071F49]"
                }`}
              >
                {isRtl ? "معاينة PDF الفعلية" : "Live PDF Preview"}
              </button>
            </div>

            <button
              type="button"
              onClick={handlePrintPdf}
              disabled={!cv}
              title={isRtl ? "طباعة PDF" : "Print PDF"}
              className="hidden sm:inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#071F49]/15 bg-white px-3 py-2 text-xs font-bold text-[#071F49] transition hover:border-[#1250C2]/40 hover:text-[#1250C2] disabled:opacity-50"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>{isRtl ? "طباعة" : "Print"}</span>
            </button>

            <button
              type="button"
              data-cv-modal-download="true"
              onClick={handleDownloadPdf}
              disabled={!cv || isDownloading}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#071F49] via-[#1250C2] to-[#0A2A66] px-4 py-2 text-xs font-bold text-white shadow-md transition hover:brightness-110 disabled:cursor-wait disabled:opacity-70"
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
                    : "Generating PDF..."
                  : isRtl
                    ? "تحميل PDF الآن"
                    : "Download PDF"}
              </span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label={isRtl ? "إغلاق المعاينة" : "Close preview"}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#071F49]/12 bg-white text-[#071F49] transition hover:bg-[#EEF3FA]"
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
              errorMsg
                ? "bg-red-50 text-red-700"
                : "bg-emerald-50 text-emerald-800"
            }`}
          >
            <span>
              {errorMsg
                ? errorMsg
                : isRtl
                  ? `تم توليد وتحميل ملف السيرة الذاتية التنفيذية بصيغة PDF بنجاح (${cvLocale.toUpperCase()}).`
                  : `Executive PDF generated and downloaded successfully (${cvLocale.toUpperCase()}).`}
            </span>
          </div>
        )}

        {/* Modal Scrollable Preview Canvas */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-6">
          {loadingData || !cv ? (
            <div className="flex h-72 flex-col items-center justify-center gap-3 text-[#071F49]">
              <Loader2 className="h-8 w-8 animate-spin text-[#1250C2]" />
              <p className="text-sm font-bold">
                {isRtl
                  ? "جارٍ قراءة وتجميع بيانات الموقع لبناء السيرة الذاتية..."
                  : "Loading verified ecosystem records for your CV..."}
              </p>
            </div>
          ) : viewMode === "pdf" ? (
            <div className="flex h-[68vh] w-full flex-col overflow-hidden rounded-2xl border border-[#CBD7EA] bg-white shadow-inner">
              {loadingPdfPreview || !pdfPreviewUrl || pdfPreviewLocale !== cvLocale ? (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-[#071F49]">
                  <Loader2 className="h-8 w-8 animate-spin text-[#1250C2]" />
                  <p className="text-sm font-bold">
                    {isRtl
                      ? "جاري بناء ملف PDF الحقيقي وتضمين خط Cairo..."
                      : "Building vector A4 PDF with embedded typography..."}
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
            /* Rich Interactive 8-Section Executive Sheet Preview */
            <div
              dir={cv.dir}
              data-cv-sheet-locale={cv.locale}
              className="mx-auto max-w-4xl space-y-6 rounded-2xl border border-[#CBD7EA] bg-[#FFFFFF] p-4 shadow-sm sm:p-8"
            >
              {/* 1. Executive Cover Banner */}
              <div className="rounded-2xl border-b-4 border-[#1250C2] bg-gradient-to-br from-[#051536] via-[#071F49] to-[#0B2D69] p-5 text-white sm:p-7">
                <div className="flex flex-col items-center gap-5 sm:flex-row">
                  <div className="h-36 w-32 shrink-0 overflow-hidden rounded-xl border-2 border-[#8FAEE4] bg-[#F8FAFF] shadow-lg">
                    <img
                      src={portraitDataUrl || withBasePath("/images/ahmed-portrait-original.png")}
                      alt={cv.namePrimary}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>

                  <div className="flex-1 space-y-2 text-center sm:text-start">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8FAEE4]/45 bg-[#1250C2]/35 px-3 py-1 text-[11px] font-bold text-[#DCE8FF]">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>{cv.yearsBadge}</span>
                    </span>

                    <div>
                      <h3 className="text-2xl font-extrabold sm:text-3xl">{cv.namePrimary}</h3>
                      <p className="text-sm font-semibold text-[#B4CCF5]">{cv.nameSecondary}</p>
                    </div>

                    <p className="text-sm font-semibold leading-relaxed text-[#EFF4FF]">
                      {cv.headline}
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 border-t border-white/15 pt-2.5 text-xs text-[#DCE8FF] sm:justify-start">
                      <a href={`mailto:${cv.email}`} className="inline-flex items-center gap-1 hover:underline">
                        <Mail className="h-3.5 w-3.5" />
                        <span>{cv.email}</span>
                      </a>
                      <a
                        href={cv.domain}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:underline"
                      >
                        <Globe2 className="h-3.5 w-3.5" />
                        <span>{cv.domain.replace(/^https?:\/\//, "")}</span>
                      </a>
                      <span className="text-[#9AB9EE]">
                        {isRtl ? `تحديث: ${cv.generatedDateLabel}` : `Updated: ${cv.generatedDateLabel}`}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Verified KPI Stats Strip */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {cv.stats.map((st) => (
                  <div
                    key={st.id}
                    className="rounded-xl border border-[#CBD7EA] border-t-2 border-t-[#1250C2] bg-[#F9FBFF] p-3"
                  >
                    <div className="text-xl font-extrabold text-[#071F49]">{st.value}</div>
                    <div className="text-xs font-semibold text-[#4F6486]">{st.label}</div>
                  </div>
                ))}
              </div>

              {/* 2. Executive Summary & Philosophy */}
              <section className="space-y-3">
                <div className="flex items-center justify-between border-b-2 border-[#1250C2]/25 pb-2">
                  <h4 className="text-base font-extrabold text-[#071F49]">
                    {isRtl
                      ? "01 — الملخص التنفيذي وفلسفة القيادة"
                      : "01 — Executive Summary & Philosophy"}
                  </h4>
                </div>
                <div className="rounded-xl border border-[#CBD7EA] bg-[#F9FBFF] p-4 space-y-2">
                  <p className="text-sm font-bold text-[#071F49]">{cv.executiveSummary}</p>
                  <p className="text-sm leading-relaxed text-[#17243A]/85">{cv.aboutStory}</p>
                </div>
                <div className="grid gap-3 md:grid-cols-2">
                  <div className="rounded-xl border border-[#CBD7EA] bg-white p-4">
                    <div className="mb-1 text-xs font-extrabold text-[#1250C2]">
                      {isRtl ? "فلسفة العمل" : "Work Philosophy"}
                    </div>
                    <p className="text-xs leading-relaxed text-[#17243A]/80">{cv.workPhilosophy}</p>
                  </div>
                  <div className="rounded-xl border border-[#CBD7EA] bg-white p-4">
                    <div className="mb-1 text-xs font-extrabold text-[#1250C2]">
                      {isRtl ? "القيادة الإدارية" : "Management Leadership"}
                    </div>
                    <p className="text-xs leading-relaxed text-[#17243A]/80">{cv.leadershipNote}</p>
                  </div>
                </div>
                <div className="rounded-xl border border-[#CBD7EA] bg-white p-4">
                  <div className="mb-2 text-xs font-extrabold text-[#071F49]">
                    {isRtl ? "أبرز المسارات الإدارية والقطاعية" : "Administrative & Sector Highlights"}
                  </div>
                  <ul className="grid gap-1.5 sm:grid-cols-2">
                    {cv.administrativeHighlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-[#17243A]">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1250C2]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* 3. Professional Experience */}
              <section className="space-y-3">
                <div className="flex items-center gap-2 border-b-2 border-[#1250C2]/25 pb-2">
                  <Briefcase className="h-4 w-4 text-[#1250C2]" />
                  <h4 className="text-base font-extrabold text-[#071F49]">
                    {isRtl
                      ? "02 — الخبرات المهنية والقيادية"
                      : "02 — Professional & Executive Experience"}
                  </h4>
                </div>
                <div className="space-y-3">
                  {cv.experiences.map((exp) => (
                    <div
                      key={exp.id}
                      className="rounded-xl border border-[#CBD7EA] border-s-4 border-s-[#1250C2] bg-white p-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h5 className="text-sm font-extrabold text-[#071F49]">{exp.title}</h5>
                          <p className="text-xs font-semibold text-[#1250C2]">
                            {exp.organization} • {exp.categoryLabel}
                          </p>
                        </div>
                        <span className="rounded-full border border-[#CBD7EA] bg-[#EEF3FA] px-3 py-0.5 text-[11px] font-bold text-[#071F49]">
                          {exp.period}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#17243A]/85">
                        {exp.summary}
                      </p>
                      <ul className="mt-2 space-y-1">
                        {exp.responsibilities.map((line, rIdx) => (
                          <li key={rIdx} className="flex items-start gap-2 text-xs text-[#17243A]/80">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1250C2]" />
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* 4. Core Skills & 14 Specializations */}
              <section className="space-y-3">
                <div className="flex items-center gap-2 border-b-2 border-[#1250C2]/25 pb-2">
                  <Code2 className="h-4 w-4 text-[#1250C2]" />
                  <h4 className="text-base font-extrabold text-[#071F49]">
                    {isRtl
                      ? "03 — المهارات والتخصصات (14 تخصصًا متكاملًا)"
                      : "03 — Core Skills & 14 Disciplines"}
                  </h4>
                </div>
                <div className="grid gap-3 md:grid-cols-2">
                  {cv.skillGroups.map((group) => (
                    <div key={group.key} className="rounded-xl border border-[#CBD7EA] bg-white p-4 space-y-2.5">
                      <h5 className="text-xs font-extrabold text-[#1250C2]">{group.label}</h5>
                      {group.items.map((sk) => (
                        <div key={sk.id} className="space-y-1">
                          <div className="flex justify-between text-xs font-semibold text-[#071F49]">
                            <span>{sk.name}</span>
                            <span className="text-[#1250C2]">{sk.level}%</span>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#EEF3FA]">
                            <div
                              className="h-full rounded-full bg-[#1250C2]"
                              style={{ width: `${sk.level}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1.5 rounded-xl border border-[#CBD7EA] bg-[#F9FBFF] p-3">
                  {cv.specializations.map((spec) => (
                    <a
                      key={spec.id}
                      href={spec.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-[#CBD7EA] bg-white px-2.5 py-1 text-xs font-semibold text-[#071F49] transition hover:border-[#1250C2] hover:text-[#1250C2]"
                    >
                      {spec.title}
                    </a>
                  ))}
                </div>
              </section>

              {/* 5. Projects & Verified Operating Model */}
              <section className="space-y-3">
                <div className="flex items-center gap-2 border-b-2 border-[#1250C2]/25 pb-2">
                  <Layers className="h-4 w-4 text-[#1250C2]" />
                  <h4 className="text-base font-extrabold text-[#071F49]">
                    {isRtl
                      ? "04 — المشاريع والمنصات ومنهجية التنفيذ"
                      : "04 — Platforms, Projects & Execution Model"}
                  </h4>
                </div>
                {cv.projects.length > 0 && (
                  <div className="grid gap-3 md:grid-cols-2">
                    {cv.projects.map((proj) => (
                      <div key={proj.id} className="rounded-xl border border-[#CBD7EA] bg-white p-4 space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <h5 className="text-sm font-bold text-[#071F49]">{proj.title}</h5>
                          <span className="rounded-full bg-[#EEF3FA] px-2 py-0.5 text-[10px] font-bold text-[#1250C2]">
                            {proj.category}
                          </span>
                        </div>
                        <p className="text-xs text-[#17243A]/80">{proj.summary}</p>
                        <a
                          href={proj.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-bold text-[#1250C2] hover:underline"
                        >
                          <span>{proj.url}</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    ))}
                  </div>
                )}
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {cv.operatingModel.map((phase) => (
                    <div key={phase.step} className="rounded-xl border border-[#CBD7EA] bg-[#F9FBFF] p-3.5">
                      <div className="text-xs font-extrabold text-[#1250C2]">
                        {phase.step} — {phase.title}
                      </div>
                      <p className="mt-1 text-xs text-[#17243A]/80">{phase.description}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 6. Education, Certifications, Training & Languages */}
              <section className="space-y-3">
                <div className="flex items-center gap-2 border-b-2 border-[#1250C2]/25 pb-2">
                  <GraduationCap className="h-4 w-4 text-[#1250C2]" />
                  <h4 className="text-base font-extrabold text-[#071F49]">
                    {isRtl
                      ? "05 — المؤهلات والشهادات والتدريب واللغات"
                      : "05 — Qualifications, Certifications, Training & Languages"}
                  </h4>
                </div>
                <div className="grid gap-3 md:grid-cols-3">
                  {cv.certifications.map((cert) => (
                    <div key={cert.id} className="rounded-xl border border-[#CBD7EA] bg-white p-3.5 space-y-1">
                      <Award className="h-4 w-4 text-[#1250C2]" />
                      <div className="text-[11px] font-bold text-[#1250C2]">{cert.typeLabel}</div>
                      <h5 className="text-xs font-extrabold text-[#071F49]">{cert.title}</h5>
                      <div className="text-[11px] font-semibold text-[#4F6486]">{cert.issuer}</div>
                      <p className="text-[11px] text-[#17243A]/80">{cert.description}</p>
                    </div>
                  ))}
                </div>
                <div className="grid gap-3 md:grid-cols-2">
                  <div className="rounded-xl border border-[#CBD7EA] bg-white p-3.5 space-y-2">
                    <div className="text-xs font-extrabold text-[#071F49]">
                      {isRtl ? "البرامج التدريبية" : "Training Programs"}
                    </div>
                    {cv.training.map((prog) => (
                      <div key={prog.id}>
                        <div className="text-xs font-bold text-[#1250C2]">{prog.title}</div>
                        <p className="text-[11px] text-[#17243A]/80">{prog.description}</p>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-xl border border-[#CBD7EA] bg-white p-3.5 space-y-2">
                    <div className="text-xs font-extrabold text-[#071F49]">
                      {isRtl ? "اللغات" : "Languages"}
                    </div>
                    {cv.languages.map((lang) => (
                      <div key={lang.id} className="space-y-1">
                        <div className="flex justify-between text-xs font-bold text-[#071F49]">
                          <span>{lang.name}</span>
                          <span className="text-[#1250C2]">{lang.level}</span>
                        </div>
                        <div className="h-1.5 rounded-full bg-[#EEF3FA]">
                          <div
                            className="h-full rounded-full bg-[#1250C2]"
                            style={{ width: `${lang.proficiency}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* 7. Tools & Tech Stack */}
              <section className="space-y-3">
                <div className="flex items-center gap-2 border-b-2 border-[#1250C2]/25 pb-2">
                  <Wrench className="h-4 w-4 text-[#1250C2]" />
                  <h4 className="text-base font-extrabold text-[#071F49]">
                    {isRtl ? "06 — الأدوات والتقنيات المستخدمة" : "06 — Tools & Technology Stack"}
                  </h4>
                </div>
                <div className="grid gap-3 md:grid-cols-2">
                  {cv.toolGroups.map((grp) => (
                    <div key={grp.id} className="rounded-xl border border-[#CBD7EA] bg-white p-3.5">
                      <div className="mb-2 text-xs font-extrabold text-[#1250C2]">{grp.title}</div>
                      <div className="flex flex-wrap gap-1.5">
                        {grp.items.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-md border border-[#CBD7EA] bg-[#EEF3FA] px-2 py-0.5 text-[11px] font-semibold text-[#071F49]"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* 8. Direct Clickable Contact Links */}
              <section className="space-y-3">
                <div className="flex items-center gap-2 border-b-2 border-[#1250C2]/25 pb-2">
                  <Globe2 className="h-4 w-4 text-[#1250C2]" />
                  <h4 className="text-base font-extrabold text-[#071F49]">
                    {isRtl ? "07 — بيانات التواصل والروابط الرسمية" : "07 — Contact & Ecosystem Links"}
                  </h4>
                </div>
                <div className="grid gap-2.5 sm:grid-cols-2 md:grid-cols-3 rounded-xl border border-[#CBD7EA] bg-[#F9FBFF] p-4">
                  {cv.contacts.map((c) => (
                    <div key={c.id} className="space-y-0.5">
                      <div className="text-[11px] font-bold text-[#4F6486]">{c.label}</div>
                      <a
                        href={c.href}
                        target={c.href.startsWith("http") ? "_blank" : undefined}
                        rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="block truncate text-xs font-bold text-[#1250C2] underline"
                      >
                        {c.value}
                      </a>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
