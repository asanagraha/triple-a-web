import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import "../globals.css";
import { PageTransition } from "@/components/page-transition";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ScrollProgress } from "@/components/scroll-progress";
import { WhatsAppButton } from "@/components/whatsapp-button";
import {
  getDictionary,
  isLocale,
  locales,
  type Locale,
} from "@/lib/i18n";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  variable: "--font-playfair",
  display: "swap",
});

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type LocaleLayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const dictionary = getDictionary(locale);

  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
    ),
    title: {
      default: dictionary.meta.siteName,
      template: `%s | ${dictionary.meta.siteName}`,
    },
    description: dictionary.meta.defaultDescription,
    applicationName: dictionary.meta.siteName,
    robots: {
      index: false,
      follow: false,
      nocache: true,
    },
    openGraph: {
      type: "website",
      siteName: dictionary.meta.siteName,
      title: dictionary.meta.siteName,
      description: dictionary.meta.defaultDescription,
      images: ["/images/hero-office.jpg"],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const typedLocale: Locale = locale;
  const dictionary = getDictionary(typedLocale);
  const serviceNames = Object.fromEntries(
    Object.entries(dictionary.services.detail).map(([slug, item]) => [
      slug,
      item.name,
    ]),
  );

  return (
    <html lang={typedLocale} className={`${inter.variable} ${playfair.variable}`}>
      <body className="flex min-h-screen flex-col bg-mist text-navy">
        <ScrollProgress />
        <a
          href="#main"
          className="absolute left-4 top-3 z-[100] -translate-y-20 bg-white px-4 py-2 text-sm font-semibold text-navy shadow focus:translate-y-0"
        >
          {dictionary.nav.skip}
        </a>
        <SiteHeader locale={typedLocale} nav={dictionary.nav} />
        <main id="main" className="flex-1">
          <PageTransition>{children}</PageTransition>
        </main>
        <SiteFooter locale={typedLocale} dictionary={dictionary} />
        <WhatsAppButton copy={dictionary.whatsapp} serviceNames={serviceNames} />
      </body>
    </html>
  );
}
