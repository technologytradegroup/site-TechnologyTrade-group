"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { isLocale, localeFromPath, localeLabels, localeNames, locales, type Locale } from "../lib/i18n";
import { translate, type TranslationKey } from "../lib/translations";

type I18nContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: TranslationKey) => string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

function initialLocale(): Locale {
  if (typeof window === "undefined") return "fr";
  const pathLocale = localeFromPath(window.location.pathname);
  if (pathLocale) return pathLocale;
  const saved = window.localStorage.getItem("ttg-locale");
  if (isLocale(saved ?? undefined)) return saved as Locale;
  const cookie = document.cookie.split("; ").find((item) => item.startsWith("ttg-locale="))?.split("=")[1];
  if (isLocale(cookie ?? undefined)) return cookie as Locale;
  return "fr";
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, updateLocale] = useState<Locale>(initialLocale);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = "ltr";
  }, [locale]);

  const setLocale = (next: Locale) => {
    updateLocale(next);
    window.localStorage.setItem("ttg-locale", next);
    document.cookie = `ttg-locale=${next}; Path=/; Max-Age=31536000; SameSite=Lax`;
  };

  const value = useMemo(() => ({
    locale,
    setLocale,
    t: (key: TranslationKey) => translate(locale, key),
  }), [locale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) throw new Error("useI18n must be used within I18nProvider");
  return context;
}

export { locales, localeLabels, localeNames };
