import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { ServiceCard } from "@/components/service-card";
import {
  isServiceCategory,
  serviceCategories,
  services,
} from "@/data/services";
import { getDictionary, isLocale, localePath } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { buttonOutlineLight } from "@/lib/styles";

type ServicesPageProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string | string[] }>;
};

export async function generateMetadata({
  params,
}: ServicesPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const dictionary = getDictionary(locale);
  return buildMetadata({
    locale,
    title: dictionary.servicesPage.seoTitle,
    description: dictionary.servicesPage.intro,
    path: "/services",
  });
}

export default async function ServicesPage({
  params,
  searchParams,
}: ServicesPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dictionary = getDictionary(locale);
  const copy = dictionary.servicesPage;
  const query = await searchParams;
  const rawCategory = Array.isArray(query.category)
    ? query.category[0]
    : query.category;
  const selectedCategory =
    rawCategory && isServiceCategory(rawCategory) ? rawCategory : null;

  const visibleServices = selectedCategory
    ? services.filter((service) => service.category === selectedCategory)
    : services;

  return (
    <>
      <PageHero
        eyebrow={copy.eyebrow}
        title={copy.title}
        intro={copy.intro}
        breadcrumbs={[
          { label: dictionary.common.home, href: localePath(locale) },
          { label: copy.eyebrow },
        ]}
      >
        <Link
          href={localePath(locale, "/contact")}
          className={buttonOutlineLight}
        >
          {dictionary.common.askUs}
        </Link>
      </PageHero>

      <section className="bg-mist py-12 sm:py-16">
        <div className="shell">
          <div className="flex flex-col gap-4 border-b border-navy/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-navy/70">
              {copy.filterLabel}
            </p>
            <div className="flex flex-wrap gap-2">
              <Link
                href={localePath(locale, "/services")}
                aria-current={selectedCategory === null ? "page" : undefined}
                className={`border px-3 py-2 text-xs font-semibold transition-colors ${
                  selectedCategory === null
                    ? "border-navy bg-navy text-white"
                    : "border-navy/20 bg-white text-navy/70 hover:border-navy/50"
                }`}
              >
                {copy.all}
              </Link>
              {serviceCategories.map((category) => (
                <Link
                  key={category}
                  href={`${localePath(locale, "/services")}?category=${category}`}
                  aria-current={selectedCategory === category ? "page" : undefined}
                  className={`border px-3 py-2 text-xs font-semibold transition-colors ${
                    selectedCategory === category
                      ? "border-navy bg-navy text-white"
                      : "border-navy/20 bg-white text-navy/70 hover:border-navy/50"
                  }`}
                >
                  {dictionary.categories[category]}
                </Link>
              ))}
            </div>
          </div>

          {visibleServices.length > 0 ? (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visibleServices.map((service) => (
                <ServiceCard
                  key={service.slug}
                  locale={locale}
                  service={service}
                  dictionary={dictionary}
                />
              ))}
            </div>
          ) : (
            <p className="mt-8 text-sm text-navy/70">{copy.empty}</p>
          )}

          <p className="mt-8 max-w-2xl text-xs leading-5 text-navy/70">
            {copy.priceNote}
          </p>
        </div>
      </section>

      <CtaBand
        heading={copy.ctaHeading}
        body={copy.ctaBody}
        primary={{
          label: copy.ctaButton,
          href: localePath(locale, "/contact"),
        }}
        secondary={{
          label: dictionary.nav.finder,
          href: localePath(locale, "/finder"),
        }}
      />
    </>
  );
}
