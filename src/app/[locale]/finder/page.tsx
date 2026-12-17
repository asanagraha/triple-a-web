import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/cta-band";
import { FinderWizard } from "@/components/finder-wizard";
import { PageHero } from "@/components/page-hero";
import { services } from "@/data/services";
import { formatPrice } from "@/lib/format";
import { getDictionary, isLocale, localePath } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";

type FinderPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: FinderPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const dictionary = getDictionary(locale);
  return buildMetadata({
    locale,
    title: dictionary.finder.seoTitle,
    description: dictionary.finder.intro,
    path: "/finder",
  });
}

export default async function FinderPage({ params }: FinderPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dictionary = getDictionary(locale);
  const copy = dictionary.finder;

  const serviceSummaries = services.map((service) => {
    const detail = dictionary.services.detail[service.slug];
    return {
      slug: service.slug,
      name: detail.name,
      summary: detail.summary,
      price: `${dictionary.common.startingFrom} ${formatPrice(service.startingPrice)}`,
    };
  });

  return (
    <>
      <PageHero
        eyebrow={copy.eyebrow}
        title={copy.title}
        intro={copy.intro}
        breadcrumbs={[
          { label: dictionary.common.home, href: localePath(locale) },
          {
            label: dictionary.nav.services,
            href: localePath(locale, "/services"),
          },
          { label: copy.eyebrow },
        ]}
      />

      <section className="bg-mist py-12 sm:py-16">
        <div className="shell max-w-4xl">
          <FinderWizard
            locale={locale}
            copy={copy}
            serviceSummaries={serviceSummaries}
          />
        </div>
      </section>

      <CtaBand
        heading={dictionary.common.needHelp}
        body={dictionary.common.needHelpBody}
        primary={{
          label: dictionary.common.askUs,
          href: localePath(locale, "/contact"),
        }}
        secondary={{
          label: dictionary.common.viewAllServices,
          href: localePath(locale, "/services"),
        }}
      />
    </>
  );
}
