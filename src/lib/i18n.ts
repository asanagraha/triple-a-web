import en from "@/content/en.json";
import id from "@/content/id.json";
import ru from "@/content/ru.json";

export const locales = ["en", "id", "ru"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export type Dictionary = typeof en;

const dictionaries: Record<Locale, Dictionary> = {
  en,
  id: id as Dictionary,
  ru: ru as Dictionary,
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Build a locale-prefixed path: localePath("id", "/services") -> "/id/services". */
export function localePath(locale: Locale, path = ""): string {
  if (!path || path === "/") return `/${locale}`;
  return `/${locale}${path.startsWith("/") ? path : `/${path}`}`;
}

export const localeLabels: Record<Locale, string> = {
  en: "EN",
  id: "ID",
  ru: "RU",
};
