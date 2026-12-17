import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/cta-band";
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Clock,
  Compass,
  Scale,
  ShieldCheck,
  Sparkles,
} from "@/components/icons";
import { ServiceFilter } from "@/components/service-filter";

import { EditorialIllustration } from "@/components/editorial-illustration";

import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { AnimatedProcessFlow } from "@/components/animated-process-flow";
// import type { Service } from "@/data/services";
import { services } from "@/data/services";
import {
  getDictionary,
  isLocale,
  localePath,
} from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { buttonGold, buttonOutlineLight } from "@/lib/styles";

type HomePageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: HomePageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const dictionary = getDictionary(locale);
  const metadata = buildMetadata({
    locale,
    title: dictionary.home.seoTitle,
    description: dictionary.home.hero.intro,
  });

  return {
    ...metadata,
    title: {
      absolute: `${dictionary.home.seoTitle} | ${dictionary.meta.siteName}`,
    },
  };
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dictionary = getDictionary(locale);
  const home = dictionary.home;

  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <Image
          src="/images/hero-office.jpg"
          alt={home.hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-70"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-navy/60"
        />
        <div className="shell relative py-16 sm:py-24 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <p className="eyebrow-on-dark enter">{home.hero.eyebrow}</p>
              <h1 className="enter enter-1 mt-5 text-balance font-display text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">
                {home.hero.title}
              </h1>
              <p className="enter enter-2 mt-6 max-w-xl text-base leading-7 text-white/80 sm:text-lg">
                {home.hero.intro}
              </p>
              <div className="enter enter-3 mt-8 flex flex-wrap gap-3">
                <Link
                  href={localePath(locale, "/contact")}
                  className={buttonGold}
                >
                  {home.hero.primary}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={localePath(locale, "/services")}
                  className={buttonOutlineLight}
                >
                  {home.hero.secondary}
                </Link>
              </div>
              <div className="enter enter-4 mt-9 flex flex-col gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="inline-flex items-center gap-2 text-xs text-white/65">
                  <span aria-hidden="true" className="h-1.5 w-1.5 bg-gold" />
                  {home.hero.note}
                </p>
                <Link
                  href={localePath(locale, "/finder")}
                  className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-gold-soft underline decoration-gold underline-offset-4 transition-colors hover:text-white"
                >
                  <Sparkles className="h-4 w-4 text-gold" />
                  {dictionary.nav.finder}
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            <div className="enter enter-3 relative hidden lg:block">
              <div className="mx-auto max-w-md">
                <div className="relative border border-gold/30 bg-white/[0.035] px-8 py-9 backdrop-blur-[2px]">
                  <span
                    aria-hidden="true"
                    className="absolute -left-px -top-px h-6 w-6 border-l border-t border-gold"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -right-px -top-px h-6 w-6 border-r border-t border-gold"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-px -left-px h-6 w-6 border-b border-l border-gold"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-px -right-px h-6 w-6 border-b border-r border-gold"
                  />
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50">
                    {dictionary.meta.siteName}
                  </p>
                  <EditorialIllustration
                    variant="pillars"
                    animateOnLoad
                    className="mt-6 h-64 w-full text-gold-soft/75"
                  />
                  <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-4">
                    <p className="font-display text-sm tracking-wide text-white/80">
                      {dictionary.meta.tagline}
                    </p>
                    <span aria-hidden="true" className="h-px w-10 bg-gold/70" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      <section className="border-b border-navy/10 bg-white py-16 sm:py-20">
        <div className="shell">
          <SectionHeading eyebrow={home.pillars.eyebrow} title={home.pillars.heading} />
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {home.pillars.items.map((item, index) => {
              const PillarIcon = [Compass, ShieldCheck, Scale][index] ?? Compass;
              return (
                <ScrollReveal
                  key={item.title}
                  delay={index * 70}
                  className="h-full"
                >
                  <div className="group h-full border-t-2 border-gold pt-5 transition-colors hover:border-navy">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-semibold tracking-[0.18em] text-navy/70">
                        0{index + 1}
                      </p>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 bg-mist text-navy transition-[transform,border-color] duration-300 group-hover:scale-110 group-hover:border-gold">
                        <PillarIcon className="h-4 w-4 text-gold" />
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-2xl text-navy">{item.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-navy/70">{item.body}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-mist py-16 sm:py-20">
        <div className="shell">
          <SectionHeading
            eyebrow={home.services.eyebrow}
            title={home.services.heading}
            intro={home.services.intro}
          />
          
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <ServiceFilter />
            <Link
              href={localePath(locale, "/services")}
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-navy underline decoration-gold decoration-2 underline-offset-4"
            >
              {dictionary.common.viewAllServices}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <ServiceCard
                key={service.slug}
                locale={locale}
                service={service}
                dictionary={dictionary}
                delay={index * 60}
              />
            ))}
          </div>
          <p className="mt-6 text-xs leading-5 text-navy/70">
            {dictionary.common.priceNote}
          </p>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[0.9fr_1.4fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow={home.strengths.eyebrow}
              title={home.strengths.heading}
              intro={home.strengths.intro}
            />
            <EditorialIllustration
              variant="pillars"
              className="mt-8 hidden h-56 w-full max-w-xs text-navy/75 lg:block"
            />
          </div>
          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {home.strengths.items.map((item, index) => {
              const StrengthIcon =
                [Award, Briefcase, Clock, CheckCircle2][index] ?? Award;
              return (
                <ScrollReveal key={item.title} delay={index * 60} className="h-full">
                  <div className="group flex h-full gap-4">
                    <span
                      aria-hidden="true"
                      className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center border border-gold/50 bg-mist text-navy transition-[background-color,border-color,color] duration-300 group-hover:border-gold group-hover:bg-navy group-hover:text-gold"
                    >
                      <StrengthIcon className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-navy">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-navy/70">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-navy py-16 text-white sm:py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-navy/95 to-navy/80" />
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent opacity-30" />
        <div className="shell relative">
          <SectionHeading
            eyebrow={home.process.eyebrow}
            title={home.process.heading}
            intro={home.process.intro}
            onDark
          />
          <div className="mt-12">
            <AnimatedProcessFlow steps={home.process.steps} />
          </div>
        </div>
      </section>

      <section className="bg-mist py-16 sm:py-20">
        <div className="shell">
          <SectionHeading
            eyebrow={home.testimonials.eyebrow}
            title={home.testimonials.heading}
            intro={home.testimonials.intro}
          />
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {home.testimonials.items.map((item, index) => (
              <ScrollReveal
                key={item.name}
                delay={index * 80}
                className="h-full"
              >
                <figure className="group flex h-full flex-col border border-gold/20 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg hover:border-gold/40">
                  <blockquote className="text-lg font-medium text-navy/80 italic leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                  <div className="mt-8 pt-6 border-t border-gold/10">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-full bg-navy/10 flex items-center justify-center text-gold font-bold text-lg">
                        {item.name.charAt(0)}
                      </div>
                      <div>
                        <span className="block text-sm font-semibold text-navy">
                          {item.name}
                        </span>
                        <span className="mt-1 block text-xs text-navy/60 uppercase tracking-wide">
                          {item.role}
                        </span>
                      </div>
                    </div>
                  </div>
                </figure>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        heading={home.cta.heading}
        body={home.cta.body}
        primary={{
          label: home.cta.primary,
          href: localePath(locale, "/contact"),
        }}
        secondary={{
          label: home.cta.secondary,
          href: localePath(locale, "/contact"),
        }}
      />
    </>
  );
}
