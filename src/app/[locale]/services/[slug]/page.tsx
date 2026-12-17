import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/cta-band";
import { CheckMark } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { ServiceCard } from "@/components/service-card";
import { ServiceWorkflow } from "@/components/service-workflow";
import {
  getRelatedServices,
  getService,
  services,
} from "@/data/services";
import { formatPrice } from "@/lib/format";
import { getDictionary, isLocale, localePath, locales } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { buttonGold, buttonPrimary } from "@/lib/styles";

type ServiceDetailProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    services.map((service) => ({ locale, slug: service.slug })),
  );
}

export async function generateMetadata({
  params,
}: ServiceDetailProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};

  const service = getService(slug);
  if (!service) return {};

  const dictionary = getDictionary(locale);
  const copy = dictionary.services.detail[service.slug];

  return buildMetadata({
    locale,
    title: copy.name,
    description: copy.summary,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: ServiceDetailProps) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const service = getService(slug);
  if (!service) notFound();

  const dictionary = getDictionary(locale);
  const copy = dictionary.services.detail[service.slug];
  const related = getRelatedServices(service);

  return (
    <>
      <PageHero
        eyebrow={dictionary.categories[service.category]}
        title={copy.name}
        intro={copy.summary}
        breadcrumbs={[
          { label: dictionary.common.home, href: localePath(locale) },
          {
            label: dictionary.nav.services,
            href: localePath(locale, "/services"),
          },
          { label: copy.name },
        ]}
      >
        <Link
          href={localePath(locale, "/contact")}
          className={buttonGold}
        >
          {dictionary.common.requestQuote}
        </Link>
      </PageHero>

      <section className="bg-mist py-12 sm:py-16">
        <div className="shell grid gap-10 lg:grid-cols-[minmax(0,1fr)_330px] lg:gap-14">
          <div>
            <h2 className="font-display text-2xl text-navy sm:text-3xl">
              {dictionary.common.scopeHeading}
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {copy.scope.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border border-navy/10 bg-white p-4 text-sm leading-6 text-navy/75"
                >
                  <CheckMark className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  {item}
                </li>
              ))}
            </ul>

            <h2 className="mt-12 font-display text-2xl text-navy sm:text-3xl">
              {dictionary.common.processHeading}
            </h2>
            <ServiceWorkflow
              steps={copy.steps}
              timelineLabel={dictionary.common.estimateLabel}
              timelineValue={copy.timeline}
            />

            <p className="mt-8 border-l-2 border-gold bg-white p-4 text-xs leading-6 text-navy/70">
              {copy.note}
            </p>
          </div>

          <aside className="space-y-5">
            <div className="border border-navy/10 bg-white p-6">
              <p className="eyebrow">{dictionary.common.pricingHeading}</p>
              <p className="mt-5 text-xs uppercase tracking-[0.12em] text-navy/70">
                {dictionary.common.startingFrom}
              </p>
              <p className="mt-1 font-display text-2xl text-navy sm:text-3xl">
                {formatPrice(service.startingPrice)}
              </p>
              <p className="mt-3 text-xs leading-5 text-navy/70">
                {dictionary.common.priceNote}
              </p>
              <Link
                href={localePath(locale, "/contact")}
                className={`${buttonPrimary} mt-6 w-full`}
              >
                {dictionary.common.requestQuote}
              </Link>
            </div>

            <div className="border border-navy/10 bg-white p-6">
              <p className="eyebrow">{dictionary.common.estimateLabel}</p>
              <p className="mt-3 text-sm leading-6 text-navy/70">
                {copy.timeline}
              </p>
            </div>

            <div className="border border-navy/10 bg-white p-6">
              <p className="eyebrow">{dictionary.common.relatedHeading}</p>
              <ul className="mt-4 space-y-3">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={localePath(locale, `/services/${item.slug}`)}
                      className="text-sm font-medium text-navy underline decoration-gold decoration-2 underline-offset-4"
                    >
                      {dictionary.services.detail[item.slug].name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="border-t border-navy/10 bg-white py-12 sm:py-16">
          <div className="shell">
            <h2 className="font-display text-2xl text-navy sm:text-3xl">
              {dictionary.common.relatedHeading}
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ServiceCard
                  key={item.slug}
                  locale={locale}
                  service={item}
                  dictionary={dictionary}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBand
        heading={dictionary.common.discussHeading}
        body={dictionary.common.discussBody}
        primary={{
          label: dictionary.common.requestQuote,
          href: localePath(locale, "/contact"),
        }}
        secondary={{
          label: dictionary.common.backToServices,
          href: localePath(locale, "/services"),
        }}
      />
    </>
  );
}
