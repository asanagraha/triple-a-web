import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { Float } from "@/components/float";
import { getDictionary, isLocale, localePath } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { buttonGold, buttonOutlineLight } from "@/lib/styles";

type ResolutionPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: ResolutionPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const dictionary = getDictionary(locale);
  return buildMetadata({
    locale,
    title: dictionary.resolution.seoTitle,
    description: dictionary.resolution.hero.intro,
    path: "/resolution",
  });
}

export default async function ResolutionPage({
  params,
}: ResolutionPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dictionary = getDictionary(locale);
  const copy = dictionary.resolution;

  return (
    <>
      <PageHero
        eyebrow={copy.hero.eyebrow}
        title={copy.hero.title}
        intro={copy.hero.intro}
        breadcrumbs={[
          { label: dictionary.common.home, href: localePath(locale) },
          { label: dictionary.nav.resolution },
        ]}
      >
        <Link
          href={localePath(locale, "/contact")}
          className={buttonGold}
        >
          {copy.hero.primary}
        </Link>
        <a href="#approach" className={buttonOutlineLight}>
          {copy.hero.secondary}
        </a>
      </PageHero>

      <section className="bg-white py-14 sm:py-20">
        <div className="shell">
          <SectionHeading
            title={copy.situations.heading}
            intro={copy.situations.intro}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {copy.situations.items.map((item, index) => (
              <article
                key={item.name}
                className="border border-navy/10 bg-mist p-6"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-xl text-navy">{item.name}</h3>
                  <span
                    aria-hidden="true"
                    className="font-display text-sm text-navy/70"
                  >
                    0{index + 1}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-6 text-navy/70">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="approach"
        className="relative scroll-mt-24 overflow-hidden bg-navy py-14 text-white sm:py-20"
      >
        <Float
          aria-hidden="true"
          className="absolute -left-24 top-10 h-72 w-72 rounded-full border border-gold/15"
        />
        <div className="shell relative">
          <SectionHeading title={copy.approach.heading} onDark />
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {copy.approach.steps.map((step) => (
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
        <div className="shell grid gap-8 lg:grid-cols-[0.8fr_1.3fr] lg:gap-16">
          <SectionHeading title={copy.discretion.heading} />
          <div>
            {copy.discretion.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="mt-0 text-base leading-7 text-navy/75 [&:not(:first-child)]:mt-5"
              >
                {paragraph}
              </p>
            ))}
            <p className="mt-6 border-l-2 border-gold pl-4 text-xs leading-6 text-navy/70">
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
          href: localePath(locale, "/contact"),
        }}
      />
    </>
  );
}
