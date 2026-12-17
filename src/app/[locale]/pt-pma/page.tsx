import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/cta-band";
import { CheckMark } from "@/components/icons";
import { Float } from "@/components/float";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { getPackage } from "@/data/packages";
import { getService } from "@/data/services";
import { formatPrice } from "@/lib/format";
import { getDictionary, isLocale, localePath } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { buttonGold, buttonOutlineLight, buttonPrimary } from "@/lib/styles";

type PtPmaPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: PtPmaPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const dictionary = getDictionary(locale);
  return buildMetadata({
    locale,
    title: dictionary.ptPma.seoTitle,
    description: dictionary.ptPma.hero.intro,
    path: "/pt-pma",
  });
}

export default async function PtPmaPage({ params }: PtPmaPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dictionary = getDictionary(locale);
  const copy = dictionary.ptPma;
  const packageInfo = getPackage("pt-pma-all-in-one");
  const packageService = packageInfo
    ? getService(packageInfo.serviceSlug)
    : undefined;

  return (
    <>
      <PageHero
        eyebrow={copy.hero.eyebrow}
        title={copy.hero.title}
        intro={copy.hero.intro}
        breadcrumbs={[
          { label: dictionary.common.home, href: localePath(locale) },
          { label: dictionary.nav.ptPma },
        ]}
      >
        <Link
          href={localePath(locale, "/contact")}
          className={buttonGold}
        >
          {copy.hero.primary}
        </Link>
        <a href="#included" className={buttonOutlineLight}>
          {copy.hero.secondary}
        </a>
      </PageHero>

      <section className="bg-mist py-14 sm:py-20">
        <div className="shell grid gap-8 lg:grid-cols-[0.8fr_1.3fr] lg:gap-16">
          <SectionHeading title={copy.whatIs.heading} />
          <div className="border-l-2 border-gold pl-6">
            {copy.whatIs.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="mt-0 text-base leading-7 text-navy/75 [&:not(:first-child)]:mt-5"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section id="included" className="scroll-mt-24 bg-white py-14 sm:py-20">
        <div className="shell">
          <SectionHeading
            title={copy.included.heading}
            intro={copy.included.intro}
          />
          <div className="mt-10 grid gap-px border border-navy/10 bg-navy/10 sm:grid-cols-2 lg:grid-cols-3">
            {copy.included.items.map((item, index) => (
              <div key={item.name} className="bg-white p-6">
                <p className="font-display text-sm text-navy/70">
                  0{index + 1}
                </p>
                <h3 className="mt-2 text-base font-semibold text-navy">
                  {item.name}
                </h3>
                <p className="mt-2 text-sm leading-6 text-navy/70">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy py-14 text-white sm:py-20">
        <Float
          aria-hidden="true"
          className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-gold/20"
        />
        <div className="shell relative">
          <SectionHeading title={copy.process.heading} onDark />
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {copy.process.steps.map((step) => (
              <li key={step.number} className="border-t border-white/20 pt-5">
                <p className="font-display text-2xl text-gold">{step.number}</p>
                <h3 className="mt-2 font-display text-lg">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/70">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-mist py-14 sm:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div className="order-2 lg:order-1">
            <SectionHeading
              title={copy.checkFirst.heading}
              intro={copy.checkFirst.intro}
            />
            <ul className="mt-6 space-y-3">
              {copy.checkFirst.items.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-6 text-navy/75">
                  <CheckMark className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 border-l-2 border-gold pl-4 text-xs leading-6 text-navy/70">
              {copy.disclaimer}
            </p>
          </div>

          <div className="order-1 lg:order-2">
            <div className="border border-navy/10 border-t-4 border-t-gold bg-white p-7 sm:p-8">
              <p className="eyebrow">{copy.pricing.heading}</p>
              <p className="mt-6 text-xs uppercase tracking-[0.12em] text-navy/70">
                {copy.pricing.priceLabel}
              </p>
              <p className="mt-2 font-display text-3xl text-navy sm:text-4xl">
                {packageService
                  ? formatPrice(packageService.startingPrice)
                  : "—"}
              </p>
              <p className="mt-4 text-sm leading-6 text-navy/70">
                {copy.pricing.note}
              </p>
              <Link
                href={localePath(locale, "/contact")}
                className={`${buttonPrimary} mt-7 w-full`}
              >
                {copy.pricing.cta}
              </Link>
              <Link
                href={localePath(locale, "/contact")}
                className="mt-3 inline-flex w-full items-center justify-center text-xs font-semibold text-navy underline decoration-gold decoration-2 underline-offset-4"
              >
                {copy.pricing.secondary}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        heading={copy.cta.heading}
        body={copy.cta.body}
        primary={{
          label: copy.cta.primary,
          href: localePath(locale, "/contact"),
        }}
        secondary={{
          label: copy.cta.secondary,
          href: localePath(locale, "/services"),
        }}
      />
    </>
  );
}
