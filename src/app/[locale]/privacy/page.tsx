import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalDocument } from "@/components/legal-document";
import { getDictionary, isLocale } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";

type PrivacyPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: PrivacyPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const dictionary = getDictionary(locale);
  return buildMetadata({
    locale,
    title: dictionary.privacy.title,
    description: dictionary.privacy.intro,
    path: "/privacy",
  });
}

export default async function PrivacyPage({ params }: PrivacyPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dictionary = getDictionary(locale);
  const copy = dictionary.privacy;

  return (
    <LegalDocument
      eyebrow={copy.eyebrow}
      title={copy.title}
      updated={copy.updated}
      banner={copy.banner}
      intro={copy.intro}
      sections={copy.sections}
    />
  );
}
