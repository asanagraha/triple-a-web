import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/cta-band";
import { CheckMark } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { Float } from "@/components/float";
import { SectionHeading } from "@/components/section-heading";
import { getDictionary, isLocale, localePath } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { buttonGold, buttonOutlineLight } from "@/lib/styles";

type ImmigrationPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: ImmigrationPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const dictionary = getDictionary(locale);
  return buildMetadata({
    locale,
    title: dictionary.immigration.seoTitle,
    description: dictionary.immigration.hero.intro,
    path: "/immigration",
  });
}

export default async function ImmigrationPage({
  params,
}: ImmigrationPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dictionary = getDictionary(locale);
  const copy = dictionary.immigration;

  return (
    <>
      <PageHero
        eyebrow={copy.hero.eyebrow}
        title={copy.hero.title}
        intro={copy.hero.intro}
        breadcrumbs={[
          { label: dictionary.common.home, href: localePath(locale) },
          { label: dictionary.nav.immigration },
        ]}
      >
        <Link
          href={localePath(locale, "/contact")}
          className={buttonGold}
        >
          {copy.hero.primary}
        </Link>
        <Link
          href={localePath(locale, "/services/immigration")}
          className={buttonOutlineLight}
        >
          {copy.hero.secondary}
        </Link>
      </PageHero>

      <section className="bg-white py-14 sm:py-20">
        <div className="shell">
          <SectionHeading
            title={copy.pathways.heading}
            intro={copy.pathways.intro}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {copy.pathways.items.map((item, index) => (
              <article
                key={item.name}
                className="border border-navy/10 bg-mist p-6"
              >
                <p className="font-display text-sm text-navy/70">
                  0{index + 1}
                </p>
                <h3 className="mt-2 font-display text-xl text-navy">
                  {item.name}
                </h3>
                <p className="mt-3 text-sm leading-6 text-navy/70">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy py-14 text-white sm:py-20">
        <Float
          aria-hidden="true"
          className="absolute -right-20 bottom-0 h-64 w-64 rounded-full border border-gold/20"
        />
        <div className="shell relative grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading
              title={copy.eligibility.heading}
              intro={copy.eligibility.intro}
              onDark
            />
            <ul className="mt-6 space-y-3">
              {copy.eligibility.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-6 text-white/75"
                >
                  <CheckMark className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-2xl text-white sm:text-3xl">
              {copy.process.heading}
            </h2>
            <ol className="mt-6 grid gap-6 sm:grid-cols-2">
              {copy.process.steps.map((step) => (
                <li
                  key={step.number}
                  className="border border-white/15 bg-white/5 p-5"
                >
                  <p className="font-display text-2xl text-gold">
                    {step.number}
                  </p>
                  <h3 className="mt-2 text-base font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/70">
                    {step.body}
                  </p>
                </li>
              ))}
            </ol>
            <p className="mt-6 border-l-2 border-gold pl-4 text-xs leading-6 text-white/60">
              {copy.note}
            </p>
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
          href: localePath(locale, "/services/immigration"),
        }}
      />
    </>
  );
}
