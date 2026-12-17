import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/cta-band";
import { CountUp } from "@/components/count-up";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { EditorialIllustration } from "@/components/editorial-illustration";
import { Shield } from "@/components/icons";
import { ScrollReveal } from "@/components/scroll-reveal";
import { FAQAccordion } from "@/components/faq-accordion";
import { getDictionary, isLocale, localePath } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { buttonGold, buttonOutlineLight } from "@/lib/styles";

type AboutPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: AboutPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const dictionary = getDictionary(locale);
  return buildMetadata({
    locale,
    title: dictionary.about.seoTitle,
    description: dictionary.about.hero.intro,
    path: "/about",
  });
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dictionary = getDictionary(locale);
  const copy = dictionary.about;

  return (
    <>
      <PageHero
        eyebrow={copy.hero.eyebrow}
        title={copy.hero.title}
        intro={copy.hero.intro}
        breadcrumbs={[
          { label: dictionary.common.home, href: localePath(locale) },
          { label: dictionary.nav.about },
        ]}
      >
        <a href="#team" className={buttonGold}>
          {copy.hero.primary}
        </a>
        <Link
          href={localePath(locale, "/services")}
          className={buttonOutlineLight}
        >
          {copy.hero.secondary}
        </Link>
      </PageHero>

      <section className="bg-white py-14 sm:py-20">
        <div className="shell grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <SectionHeading title={copy.profile.heading} />
            <div className="mt-6 border-l-2 border-gold pl-6">
              {copy.profile.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-0 text-base leading-7 text-navy/75 [&:not(:first-child)]:mt-5"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
          <div className="relative mx-auto max-w-lg">
            <div
              aria-hidden="true"
              className="absolute -left-3 -top-3 h-full w-full border border-gold/60"
            />
            <Image
              src="/images/about.jpeg"
              alt={dictionary.home.hero.imageAlt}
              width={1400}
              height={1000}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="relative h-auto w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section id="team" className="scroll-mt-24 bg-mist py-14 sm:py-20">
        <div className="shell">
          <div className="max-w-2xl">
            <SectionHeading
              title={copy.founders.heading}
              intro={copy.founders.intro}
            />
            <p className="mt-5 flex items-start gap-3 border-l-2 border-gold/60 pl-4 text-sm leading-6 text-navy/70">
              <Shield className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <span>{copy.founders.note}</span>
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {copy.founders.items.map((founder, index) => (
              <ScrollReveal key={founder.name} delay={index * 0.08} className="h-full">
                <article className="group flex h-full flex-col border border-navy/10 bg-white p-6 transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_18px_40px_-30px_rgba(15,37,55,0.55)]">
                  <div className="flex items-start justify-between gap-3">
                    <div
                      aria-hidden="true"
                      className="flex h-14 w-14 items-center justify-center bg-navy font-display text-xl text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-navy"
                    >
                      {founder.name.charAt(0)}
                    </div>
                    <span className="inline-flex items-center gap-1.5 border border-gold/40 bg-mist px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-navy/60">
                      <Shield className="h-3 w-3 text-gold" />
                      {copy.founders.cardTag}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl text-navy">
                    {founder.name}
                  </h3>
                  <p className="mt-1 text-xs uppercase tracking-[0.12em] text-navy/70">
                    {founder.role}
                  </p>
                  <p className="mt-4 text-sm leading-6 text-navy/70">
                    {founder.bio}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal delay={0.3}>
            <div className="mt-8 text-center">
              <EditorialIllustration
                variant="pillars"
                className="mx-auto h-32 w-32 text-gold/40"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="shell">
          <SectionHeading title={copy.values.heading} />
          <div className="mt-10 grid gap-px border border-navy/10 bg-navy/10 sm:grid-cols-2 lg:grid-cols-4">
            {copy.values.items.map((item, index) => (
              <ScrollReveal key={item.title} delay={index * 0.06} className="h-full">
                <div className="h-full bg-white p-6">
                  <p className="font-display text-sm text-navy/70">
                    0{index + 1}
                  </p>
                  <h3 className="mt-2 text-base font-semibold text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-navy/70">
                    {item.body}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="shell">
          <SectionHeading title={copy.stats.heading} />
          <div className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-4">
            {copy.stats.items.map((item, index) => (
              <ScrollReveal key={item.label} delay={index * 0.1} className="text-center">
                <div className="inline-flex h-16 min-w-16 items-center justify-center rounded-full bg-navy/10 px-2">
                  <CountUp
                    value={item.number}
                    className="text-2xl font-bold text-gold"
                  />
                </div>
                <p className="mt-4 text-sm font-medium text-navy/80 uppercase tracking-wide">
                  {item.label}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-navy/10 bg-mist py-14 sm:py-20">
        <div className="shell grid gap-8 lg:grid-cols-[0.8fr_1.3fr] lg:gap-16">
          <div>
            <SectionHeading title={copy.oneStop.heading} />
            <EditorialIllustration
              variant="scales"
              className="scales-sway mt-8 hidden h-52 w-52 text-navy/70 md:block"
            />
          </div>
          <div className="border-l-2 border-gold pl-6">
            {copy.oneStop.paragraphs.map((paragraph) => (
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

      <section className="bg-white py-16 sm:py-20">
        <div className="shell">
          <FAQAccordion items={copy.faq.items} heading={copy.faq.heading} />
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
