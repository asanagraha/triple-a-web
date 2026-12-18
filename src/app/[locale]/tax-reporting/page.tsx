import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/cta-band";
import { Float } from "@/components/float";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  CheckMark,
  FileCheck2,
  Landmark,
} from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { getDictionary, isLocale, localePath } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { buttonGold, buttonOutlineLight } from "@/lib/styles";

type TaxReportingPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: TaxReportingPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const dictionary = getDictionary(locale);
  return buildMetadata({
    locale,
    title: dictionary.taxReporting.seoTitle,
    description: dictionary.taxReporting.hero.intro,
    path: "/tax-reporting",
  });
}

const pillarIcons = [FileCheck2, Landmark, Building2] as const;

export default async function TaxReportingPage({
  params,
}: TaxReportingPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dictionary = getDictionary(locale);
  const copy = dictionary.taxReporting;

  return (
    <>
      <PageHero
        eyebrow={copy.hero.eyebrow}
        title={copy.hero.title}
        intro={copy.hero.intro}
        breadcrumbs={[
          { label: dictionary.common.home, href: localePath(locale) },
          { label: dictionary.nav.taxReporting },
        ]}
      >
        <Link href={localePath(locale, "/contact")} className={buttonGold}>
          {copy.hero.primary}
          <ArrowRight className="h-4 w-4" />
        </Link>
        <a href="#deadlines" className={buttonOutlineLight}>
          {copy.hero.secondary}
        </a>
      </PageHero>

      <section className="bg-white py-14 sm:py-20">
        <div className="shell">
          <SectionHeading
            eyebrow={copy.pillars.eyebrow}
            title={copy.pillars.heading}
            intro={copy.pillars.intro}
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {copy.pillars.items.map((item, index) => {
              const Icon = pillarIcons[index] ?? Landmark;
              return (
                <ScrollReveal key={item.name} delay={index * 60} className="h-full">
                  <article className="group relative flex h-full flex-col border border-navy/10 bg-mist p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/70 hover:bg-white hover:shadow-md">
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[3px] bg-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-navy/65">
                        {item.tag}
                      </p>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-gold/40 bg-white text-gold">
                        <Icon className="h-4 w-4" />
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl leading-snug text-navy">
                      {item.name}
                    </h3>
                    <p className="mt-3 text-sm leading-6 text-navy/75">
                      {item.body}
                    </p>

                    <ul className="mt-5 flex-1 space-y-2.5 border-t border-navy/10 pt-4">
                      {item.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-xs leading-5 text-navy/75"
                        >
                          <CheckMark className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 border-t border-navy/10 pt-4">
                      <Link
                        href={localePath(locale, `/services/${item.serviceSlug}`)}
                        className="inline-flex items-center gap-2 text-xs font-semibold text-navy transition-colors hover:text-gold"
                      >
                        {item.cta}
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </Link>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="deadlines"
        className="relative overflow-hidden bg-navy py-14 text-white sm:py-20"
      >
        <Float
          aria-hidden="true"
          className="absolute -right-24 -top-16 h-72 w-72 rounded-full border border-gold/20"
        />
        <div className="shell relative">
          <SectionHeading
            eyebrow={copy.deadlines.eyebrow}
            title={copy.deadlines.heading}
            intro={copy.deadlines.intro}
            onDark
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {copy.deadlines.items.map((item, index) => (
              <ScrollReveal key={item.title} delay={index * 60} className="h-full">
                <div className="flex h-full flex-col border border-white/15 bg-white/[0.04] p-6">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold-soft">
                    <CalendarDays className="h-4 w-4 text-gold" />
                    <span>{item.cycle}</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-white/75">
                    {item.body}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist py-14 sm:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading
              title={copy.checklist.heading}
              intro={copy.checklist.intro}
            />
            <ul className="mt-6 space-y-3">
              {copy.checklist.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border border-navy/10 bg-white p-4 text-sm leading-6 text-navy/80"
                >
                  <CheckMark className="mt-1 h-4 w-4 shrink-0 text-gold" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 border-l-2 border-gold bg-white p-4 text-xs leading-6 text-navy/70">
              {copy.note}
            </p>
          </div>

          <div>
            <h2 className="font-display text-2xl text-navy sm:text-3xl">
              {copy.process.heading}
            </h2>
            <ol className="mt-6 space-y-0">
              {copy.process.steps.map((step, index) => (
                <li
                  key={step.title}
                  className="relative border-l border-navy/15 pb-8 pl-8 last:pb-0"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[13px] top-0 flex h-6 w-6 items-center justify-center border border-gold bg-white text-[11px] font-semibold text-navy"
                  >
                    {index + 1}
                  </span>
                  <h3 className="text-base font-semibold text-navy">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-navy/70">
                    {step.body}
                  </p>
                </li>
              ))}
            </ol>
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
          href: localePath(locale, "/services?category=tax"),
        }}
      />
    </>
  );
}
