"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { useLocale } from "@/i18n/LocaleContext";
import { useToast } from "@/components/ui/ToastProvider";
import type { Locale } from "@/types/ecosystem";
import {
  loadLiveExecutiveCvDataset,
  type RawExecutiveCvDataset,
} from "@/lib/cv/cv-data-builder";
import { prepareExecutiveCvPortraitDataUrl } from "@/lib/cv/cv-portrait";
import { generateAndDownloadExecutiveCv } from "@/lib/cv/cv-pdf-generator";
import { withBasePath } from "@/lib/base-path";
import { CvPreviewModal } from "./CvPreviewModal";

interface CvEngineContextValue {
  isGeneratingCv: boolean;
  downloadCvNow: (targetLocale?: Locale) => Promise<void>;
  openCvPreview: (targetLocale?: Locale) => Promise<void>;
}

const CvEngineContext = createContext<CvEngineContextValue | undefined>(undefined);

export function CvEngineProvider({ children }: { children: React.ReactNode }) {
  const { locale } = useLocale();
  const { showToast } = useToast();

  const [isGeneratingCv, setIsGeneratingCv] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalSessionKey, setModalSessionKey] = useState(0);
  const [modalInitialLocale, setModalInitialLocale] = useState<Locale>(locale);
  const [loadingModalData, setLoadingModalData] = useState(false);
  const [rawDataset, setRawDataset] = useState<RawExecutiveCvDataset | null>(null);
  const [portraitDataUrl, setPortraitDataUrl] = useState<string>(
    withBasePath("/images/ahmed-portrait-original.png")
  );

  const loadFreshData = useCallback(async () => {
    const [dataset, portrait] = await Promise.all([
      loadLiveExecutiveCvDataset(),
      prepareExecutiveCvPortraitDataUrl(),
    ]);
    setRawDataset(dataset);
    setPortraitDataUrl(portrait);
    return dataset;
  }, []);

  const downloadCvNow = useCallback(
    async (targetLocale?: Locale) => {
      const lang = targetLocale || locale;
      setIsGeneratingCv(true);
      try {
        const fresh = await loadFreshData();
        const res = await generateAndDownloadExecutiveCv(lang, fresh);
        showToast(
          lang === "ar"
            ? `تم توليد وتحميل السيرة الذاتية (${res.filename})`
            : `Generated & downloaded ${res.filename}`,
          "success"
        );
      } catch (err: unknown) {
        showToast(
          err instanceof Error
            ? err.message
            : lang === "ar"
              ? "تعذر توليد السيرة الذاتية"
              : "Failed to generate CV PDF",
          "error"
        );
      } finally {
        setIsGeneratingCv(false);
      }
    },
    [locale, loadFreshData, showToast]
  );

  const openCvPreview = useCallback(
    async (targetLocale?: Locale) => {
      const lang = targetLocale || locale;
      setModalInitialLocale(lang);
      setModalSessionKey((k) => k + 1);
      setModalOpen(true);
      setLoadingModalData(true);
      try {
        await loadFreshData();
      } finally {
        setLoadingModalData(false);
      }
    },
    [locale, loadFreshData]
  );

  return (
    <CvEngineContext.Provider
      value={{
        isGeneratingCv,
        downloadCvNow,
        openCvPreview,
      }}
    >
      {children}
      {modalOpen && (
        <CvPreviewModal
          key={`${modalSessionKey}-${modalInitialLocale}`}
          onClose={() => setModalOpen(false)}
          initialLocale={modalInitialLocale}
          rawDataset={rawDataset}
          portraitDataUrl={portraitDataUrl}
          loadingData={loadingModalData}
        />
      )}
    </CvEngineContext.Provider>
  );
}

export function useCvEngine(): CvEngineContextValue {
  const ctx = useContext(CvEngineContext);
  if (!ctx) {
    throw new Error("useCvEngine must be used inside CvEngineProvider");
  }
  return ctx;
}
