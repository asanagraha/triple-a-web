import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/cta-band";
import { BookingForm } from "@/components/booking-form";
import { PageHero } from "@/components/page-hero";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SectionHeading } from "@/components/section-heading";
import { services } from "@/data/services";
import { getDictionary, isLocale, localePath } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { buttonGold, buttonOutlineLight } from "@/lib/styles";

type ContactPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: ContactPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const dictionary = getDictionary(locale);
  return buildMetadata({
    locale,
    title: dictionary.contact.seoTitle,
    description: dictionary.contact.hero.intro,
    path: "/contact",
  });
}

export default async function ContactPage({ params }: ContactPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dictionary = getDictionary(locale);
  const copy = dictionary.contact;
  const mailto = `mailto:${copy.channels.emailValue}`;
  const serviceOptions = services.map((service) => ({
    slug: service.slug,
    label: dictionary.services.detail[service.slug].name,
  }));

  const details = [
    {
      label: copy.channels.emailLabel,
      value: copy.channels.emailValue,
      href: mailto,
    },
    {
      label: copy.channels.phoneLabel,
      value: copy.channels.phoneValue,
    },
    {
      label: copy.channels.whatsappLabel,
      value: copy.channels.whatsappValue,
    },
    {
      label: copy.channels.addressLabel,
      value: copy.channels.addressValue,
    },
    {
      label: copy.channels.hoursLabel,
      value: copy.channels.hoursValue,
    },
  ];

  return (
    <>
      <PageHero
        eyebrow={copy.hero.eyebrow}
        title={copy.hero.title}
        intro={copy.hero.intro}
        breadcrumbs={[
          { label: dictionary.common.home, href: localePath(locale) },
          { label: dictionary.nav.contact },
        ]}
      >
        <a href={mailto} className={buttonGold}>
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
        <div className="shell grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <SectionHeading title={copy.channels.heading} />
            <dl className="mt-8 divide-y divide-navy/10 border-y border-navy/10">
              {details.map((item) => (
                <div key={item.label} className="grid gap-1 py-5 sm:grid-cols-[120px_1fr] sm:gap-4">
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-navy/70">
                    {item.label}
                  </dt>
                  <dd className="text-sm leading-6 text-navy/80">
                    {item.href ? (
                      <a
                        href={item.href}
                        className="font-medium text-navy underline decoration-gold decoration-2 underline-offset-4"
                      >
                        {item.value}
                      </a>
                    ) : (
                      item.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 border-l-2 border-gold pl-4 text-xs leading-6 text-navy/70">
              {copy.channels.note}
            </p>
          </div>

          <div>
            <ScrollReveal delay={0.12}>
              <div className="relative h-full overflow-hidden border border-gold/30 bg-white">
                <div className="relative aspect-[4/3] w-full sm:aspect-[16/11]">
                  <iframe
                    title={copy.map.heading}
                    src={`https://www.google.com/maps?q=${encodeURIComponent(
                      copy.channels.addressValue,
                    )}&z=16&output=embed`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full border-0"
                  />
                </div>
                <div className="border-t border-navy/10 px-6 py-5">
                  <p className="eyebrow">{copy.map.heading}</p>
                  <p className="mt-2 text-sm leading-6 text-navy/70">
                    {copy.map.description}
                  </p>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-navy/50">
                    {dictionary.meta.officeBadge}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="bg-mist py-14 sm:py-20">
        <div className="shell">
          <SectionHeading
            eyebrow={dictionary.booking.eyebrow}
            title={dictionary.booking.title}
            intro={dictionary.booking.intro}
          />
          <div className="mt-8 max-w-3xl">
            <ScrollReveal delay={0.15}>
              <BookingForm
                locale={locale}
                copy={dictionary.booking}
                services={serviceOptions}
                pagePath={`/${locale}/contact`}
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="shell">
          <SectionHeading title={copy.whatNext.heading} />
          <ol className="mt-10 grid gap-8 sm:grid-cols-3">
            {copy.whatNext.steps.map((step, index) => (
              <ScrollReveal key={step.title} delay={index * 0.08} className="h-full">
                <li className="group relative h-full border-t-2 border-gold pt-5 transition-[border-color,transform] duration-300 hover:border-navy/80 hover:-translate-y-1">
                  <p className="font-display text-2xl text-navy/30 group-hover:text-navy/50">
                    0{index + 1}
                  </p>
                  <h3 className="mt-2 text-base font-semibold text-navy">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-navy/70">
                    {step.body}
                  </p>
                </li>
              </ScrollReveal>
            ))}
          </ol>
          <ScrollReveal delay={0.3}>
            <p className="mt-8 border border-gold/40 bg-amber-50/40 p-4 text-xs leading-6 text-navy/70">
              {copy.bookingNote}
            </p>
          </ScrollReveal>
        </div>
      </section>

      <CtaBand
        heading={copy.cta.heading}
        body={copy.cta.body}
        primary={{ label: copy.cta.button, href: mailto }}
        secondary={{
          label: dictionary.common.viewAllServices,
          href: localePath(locale, "/services"),
        }}
      />
    </>
  );
}
