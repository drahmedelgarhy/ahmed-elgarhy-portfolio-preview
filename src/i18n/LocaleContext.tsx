"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { BilingualList, BilingualText, Locale } from "@/types/ecosystem";
import { arDictionary, type Dictionary } from "./dictionaries/ar";
import { enDictionary } from "./dictionaries/en";

interface LocaleContextValue {
  locale: Locale;
  dir: "rtl" | "ltr";
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  dict: Dictionary;
  tText: (text?: BilingualText | string | null, fallback?: string) => string;
  tList: (list?: BilingualList | null) => string[];
}

const LocaleContext = createContext<LocaleContextValue | undefined>(undefined);

const STORAGE_KEY = "ae_locale";
const COOKIE_NAME = "ae_locale";

export function LocaleProvider({
  children,
  initialLocale = "ar",
}: {
  children: React.ReactNode;
  initialLocale?: Locale;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "ar" || saved === "en") {
        setLocaleState(saved);
      }
    } catch {
      // Ignore storage access errors in restricted environments.
    }
  }, []);

  useEffect(() => {
    const dir = locale === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
    try {
      window.localStorage.setItem(STORAGE_KEY, locale);
      document.cookie = `${COOKIE_NAME}=${locale}; path=/; max-age=31536000; SameSite=Lax`;
    } catch {
      // Ignore storage errors.
    }
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => (prev === "ar" ? "en" : "ar"));
  }, []);

  const tText = useCallback(
    (text?: BilingualText | string | null, fallback = ""): string => {
      if (!text) return fallback;
      if (typeof text === "string") return text;
      return text[locale] || text.ar || text.en || fallback;
    },
    [locale]
  );

  const tList = useCallback(
    (list?: BilingualList | null): string[] => {
      if (!list) return [];
      const localized = list[locale];
      if (Array.isArray(localized) && localized.length > 0) return localized;
      return list.ar.length > 0 ? list.ar : list.en;
    },
    [locale]
  );

  const dict = useMemo(
    () => (locale === "ar" ? arDictionary : (enDictionary as unknown as Dictionary)),
    [locale]
  );

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      dir: locale === "ar" ? "rtl" : "ltr",
      setLocale,
      toggleLocale,
      dict,
      tText,
      tList,
    }),
    [locale, setLocale, toggleLocale, dict, tText, tList]
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLocale must be used inside LocaleProvider");
  }
  return ctx;
}
