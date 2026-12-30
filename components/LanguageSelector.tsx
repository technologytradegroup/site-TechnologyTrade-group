"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { localizePath, type Locale } from "../lib/i18n";
import { useI18n, locales, localeLabels, localeNames } from "./I18nProvider";

export function LanguageSelector({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale, t } = useI18n();
  const [open, setOpen] = useState(false);

  function change(next: Locale) {
    setLocale(next);
    setOpen(false);
    const path = localizePath(window.location.pathname, next);
    window.history.replaceState(null, "", `${path}${window.location.search}${window.location.hash}`);
  }

  return (
    <div className={`language-selector${compact ? " language-selector--compact" : ""}`}>
      <button type="button" aria-label={t("language.label")} aria-expanded={open} onClick={() => setOpen(!open)}>
        <span>{localeLabels[locale]}</span><ChevronDown size={11} aria-hidden="true" />
      </button>
      {open && (
        <div className="language-menu" role="menu">
          {locales.map((item) => (
            <button key={item} type="button" role="menuitem" aria-current={item === locale ? "true" : undefined} onClick={() => change(item)}>
              <span>{localeLabels[item]}</span><small>{localeNames[item]}</small>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
