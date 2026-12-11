"use client";

import type { Locale } from "@/types/ecosystem";
import { trackAnalyticsEvent } from "@/lib/firebase/firestore-service";
import {
  buildExecutiveCvViewModel,
  loadLiveExecutiveCvDataset,
  type ExecutiveCvViewModel,
  type RawExecutiveCvDataset,
} from "./cv-data-builder";
import { prepareExecutiveCvPortraitDataUrl } from "./cv-portrait";

export interface GeneratedExecutiveCvResult {
  blob: Blob;
  filename: string;
  viewModel: ExecutiveCvViewModel;
  rawDataset: RawExecutiveCvDataset;
  portraitDataUrl: string;
}

export function getExecutiveCvFilename(locale: Locale): string {
  return locale === "ar"
    ? "Ahmed-Elgarhy-Executive-CV-AR.pdf"
    : "Ahmed-Elgarhy-Executive-CV-EN.pdf";
}

export async function generateExecutiveCvPdf(
  cvLocale: Locale,
  existingRaw?: RawExecutiveCvDataset
): Promise<GeneratedExecutiveCvResult> {
  const [rawDataset, portraitDataUrl, rendererMod, docMod] = await Promise.all([
    existingRaw ? Promise.resolve(existingRaw) : loadLiveExecutiveCvDataset(),
    prepareExecutiveCvPortraitDataUrl(),
    import("@react-pdf/renderer"),
    import("./cv-pdf-document"),
  ]);

  docMod.ensureCvPdfFontsRegistered();
  const viewModel = buildExecutiveCvViewModel(rawDataset, cvLocale);

  const element = docMod.ExecutiveCvPdfDocument({
    cv: viewModel,
    portraitDataUrl,
  });

  const blob = await rendererMod.pdf(element).toBlob();
  return {
    blob,
    filename: getExecutiveCvFilename(cvLocale),
    viewModel,
    rawDataset,
    portraitDataUrl,
  };
}

export function triggerBrowserPdfDownload(blob: Blob, filename: string): void {
  if (typeof window === "undefined") return;
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.rel = "noopener noreferrer";
  anchor.style.display = "none";
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 60_000);
}

export async function generateAndDownloadExecutiveCv(
  cvLocale: Locale,
  existingRaw?: RawExecutiveCvDataset
): Promise<GeneratedExecutiveCvResult> {
  const result = await generateExecutiveCvPdf(cvLocale, existingRaw);
  triggerBrowserPdfDownload(result.blob, result.filename);
  trackAnalyticsEvent("/cv-download", cvLocale, "cv_download").catch(() => undefined);
  return result;
}
