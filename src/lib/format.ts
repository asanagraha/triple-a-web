import type { Locale } from "@/lib/i18n";

const idrNumber = new Intl.NumberFormat("id-ID", {
  maximumFractionDigits: 0,
});

/** The single place that controls currency formatting. Prices are IDR (Rupiah) only. */
export function formatPrice(amount: number): string {
  return `Rp ${idrNumber.format(amount)}`;
}

const dateLocales: Record<Locale, string> = {
  en: "en-GB",
  id: "id-ID",
  ru: "ru-RU",
};

export function formatDate(isoDate: string, locale: Locale): string {
  return new Intl.DateTimeFormat(dateLocales[locale], {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${isoDate}T00:00:00Z`));
}
