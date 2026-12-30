export const locales = ["fr", "en", "zh-CN"] as const;
export type Locale = (typeof locales)[number];

export const localeLabels: Record<Locale, string> = {
  fr: "FR",
  en: "EN",
  "zh-CN": "中文",
};

export const localeNames: Record<Locale, string> = {
  fr: "Français",
  en: "English",
  "zh-CN": "中文（简体）",
};

export function isLocale(value: string | undefined): value is Locale {
  return locales.includes(value as Locale);
}

export function localeFromPath(pathname: string): Locale | null {
  const segment = pathname.split("/")[1];
  return isLocale(segment) ? segment : null;
}

export function stripLocaleFromPath(pathname: string): string {
  const locale = localeFromPath(pathname);
  if (!locale) return pathname;
  const stripped = pathname.slice(locale.length + 1) || "/";
  return stripped.startsWith("/") ? stripped : `/${stripped}`;
}

export function localizePath(pathname: string, locale: Locale): string {
  const clean = stripLocaleFromPath(pathname);
  return locale === "fr" ? clean : `/${locale}${clean === "/" ? "" : clean}`;
}
