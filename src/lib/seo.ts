import type { Metadata } from "next";
import { defaultLocale, locales, type Locale } from "@/lib/i18n";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export function absoluteUrl(path: string): string {
  return new URL(path, siteUrl).toString();
}

type MetadataInput = {
  locale: Locale;
  title: string;
  description: string;
  /** Path after the locale, for example "/services". Use "" for home. */
  path?: string;
};

/**
 * Per-locale metadata with canonical and hreflang alternates.
 * The prototype stays noindex; robots.txt and layout metadata enforce that.
 */
export function buildMetadata({
  locale,
  title,
  description,
  path = "",
}: MetadataInput): Metadata {
  const canonical = `/${locale}${path}`;
  const languages: Record<string, string> = {};

  for (const item of locales) {
    languages[item] = `/${item}${path}`;
  }
  languages["x-default"] = `/${defaultLocale}${path}`;

  const ogLocales: Record<Locale, string> = {
    en: "en_US",
    id: "id_ID",
    ru: "ru_RU",
  };

  return {
    title,
    description,
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "website",
      locale: ogLocales[locale],
      images: ["/images/hero-office.jpg"],
    },
  };
}
