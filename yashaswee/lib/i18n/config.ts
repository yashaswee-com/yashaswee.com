import { Locale } from "../enums";

export const DEFAULT_LOCALE = Locale.English;
export const SUPPORTED_LOCALES = [
  Locale.English,
  Locale.Hindi,
  Locale.Spanish,
] as const;

export const LOCALE_LABELS: Record<Locale, string> = {
  [Locale.English]: "English",
  [Locale.Hindi]: "हिन्दी",
  [Locale.Spanish]: "Español",
};

export const OPEN_GRAPH_LOCALES: Record<Locale, string> = {
  [Locale.English]: "en_US",
  [Locale.Hindi]: "hi_IN",
  [Locale.Spanish]: "es_ES",
};

export function isLocale(value: string): value is Locale {
  return SUPPORTED_LOCALES.some((locale) => locale === value);
}

export function localePath(locale: Locale, pathname = "") {
  const path = pathname ? `/${pathname.replace(/^\/+/, "")}` : "";
  return locale === Locale.English ? path || "/" : `/${locale}${path}`;
}
