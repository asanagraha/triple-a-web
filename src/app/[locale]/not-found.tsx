"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import {
  defaultLocale,
  getDictionary,
  isLocale,
  localePath,
} from "@/lib/i18n";
import { buttonGold } from "@/lib/styles";

export default function NotFound() {
  const params = useParams<{ locale?: string }>();
  const rawLocale = params.locale;
  const locale =
    typeof rawLocale === "string" && isLocale(rawLocale)
      ? rawLocale
      : defaultLocale;
  const dictionary = getDictionary(locale);
  const copy = dictionary.notFound;

  return (
    <PageHero eyebrow={copy.eyebrow} title={copy.title} intro={copy.body}>
      <Link href={localePath(locale)} className={buttonGold}>
        {copy.button}
      </Link>
    </PageHero>
  );
}
