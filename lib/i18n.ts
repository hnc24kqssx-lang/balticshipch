import type { Locale } from "./types";

const STORAGE_KEY = "bsc-locale";

export function isLocale(value: string): value is Locale {
  return value === "pl" || value === "en";
}

export function getStoredLocale(): Locale | null {
  if (typeof window === "undefined") return null;
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    if (v && isLocale(v)) return v;
  } catch {
    /* ignore */
  }
  return null;
}

export function persistLocale(locale: Locale): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    /* ignore */
  }
}

export function detectBrowserLocale(): Locale {
  if (typeof navigator === "undefined") return "pl";
  const lang = navigator.language?.slice(0, 2).toLowerCase();
  return lang === "en" ? "en" : "pl";
}
