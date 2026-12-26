"use client";

import React, { useEffect } from "react";
import { usePathname } from "next/navigation";
import { MotionConfig } from "framer-motion";
import { LocaleProvider, useLocale } from "@/i18n/LocaleContext";
import { AuthProvider } from "@/lib/firebase/auth-context";
import { getFirebaseAnalyticsSafe } from "@/lib/firebase/client";
import { trackAnalyticsEvent } from "@/lib/firebase/firestore-service";
import { captureAttributionParams, trackPageView } from "@/lib/analytics/tracking";
import { ToastProvider } from "@/components/ui/ToastProvider";
import { CvEngineProvider } from "@/components/cv/CvEngineProvider";
import { PwaRegistrar } from "@/components/pwa/PwaRegistrar";
import { CookieBanner } from "@/components/layout/CookieBanner";
import { ThemeProvider } from "@/components/theme/ThemeContext";

function AnalyticsTracker() {
  const pathname = usePathname();
  const { locale } = useLocale();

  useEffect(() => {
    if (!pathname) return;
    captureAttributionParams();
    trackPageView(pathname, locale);
    getFirebaseAnalyticsSafe().catch(() => undefined);
    trackAnalyticsEvent(pathname, locale, "pageview").catch(() => undefined);
  }, [pathname, locale]);

  return null;
}

export function EcosystemProviders({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <LocaleProvider initialLocale="ar">
          <AuthProvider>
            <ToastProvider>
              <CvEngineProvider>
                <AnalyticsTracker />
                <PwaRegistrar />
                {children}
                <CookieBanner />
              </CvEngineProvider>
            </ToastProvider>
          </AuthProvider>
        </LocaleProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
