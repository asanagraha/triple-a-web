import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { getService, isServiceSlug, type Service } from "@/data/services";
import { db } from "@/lib/db";
import { formatDate } from "@/lib/format";
import { getDictionary, isLocale, localePath } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";
import { buttonPrimary } from "@/lib/styles";

type InsightDetailProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export const dynamic = "force-dynamic";

function readingMinutes(body: string): number {
  const words = body.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

async function publishedArticle(slug: string) {
  return db.article.findFirst({ where: { slug, published: true } });
}

export async function generateMetadata({
  params,
}: InsightDetailProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};

  const article = await publishedArticle(slug);
  if (!article) return {};

  return buildMetadata({
    locale,
    title: locale === "id" ? article.titleId : article.titleEn,
    description: locale === "id" ? article.excerptId : article.excerptEn,
    path: `/insights/${article.slug}`,
  });
}

export default async function InsightDetailPage({
  params,
}: InsightDetailProps) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const article = await publishedArticle(slug);
  if (!article) notFound();

  const dictionary = getDictionary(locale);
  const detail = dictionary.insights.detail;
  const title = locale === "id" ? article.titleId : article.titleEn;
  const excerpt = locale === "id" ? article.excerptId : article.excerptEn;
  const category = locale === "id" ? article.categoryId : article.categoryEn;
  const body = locale === "id" ? article.bodyId : article.bodyEn;
  const paragraphs = body
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
  const date = article.publishedAt?.toISOString().slice(0, 10);

  const related: Service[] = [];
  if (article.serviceSlug && isServiceSlug(article.serviceSlug)) {
    const service = getService(article.serviceSlug);
    if (service) {
      related.push(service);
      service.related.forEach((slug) => {
        const item = getService(slug);
        if (item && related.length < 2) related.push(item);
      });
    }
  }

  return (
    <>
      <PageHero
        eyebrow={category}
        title={title}
        intro={excerpt}
        breadcrumbs={[
          { label: dictionary.common.home, href: localePath(locale) },
          {
            label: dictionary.nav.insights,
            href: localePath(locale, "/insights"),
          },
          { label: title },
        ]}
      />

      <section className="bg-mist py-12 sm:py-16">
        <div className="shell grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-14">
          <article>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs uppercase tracking-[0.12em] text-navy/70">
              {date ? (
                <span>
                  {detail.publishedLabel}: {formatDate(date, locale)}
                </span>
              ) : null}
              <span aria-hidden="true" className="h-1 w-1 bg-gold" />
              <span>
                {readingMinutes(body)} {detail.readingTimeLabel}
              </span>
            </div>

            {article.imageUrl ? (
              <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden border border-navy/10 bg-mist">
                <Image
                  src={article.imageUrl}
                  alt=""
                  fill
                  priority
                  sizes="(min-width: 1024px) 900px, 100vw"
                  className="object-cover"
                />
              </div>
            ) : null}

            <div className="prose-page mt-8 border-t border-navy/10 pt-8">
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <Link
              href={localePath(locale, "/insights")}
              className="mt-10 inline-flex text-sm font-semibold text-navy underline decoration-gold decoration-2 underline-offset-4"
            >
              {detail.back}
            </Link>
          </article>

          <aside className="space-y-5">
            <div className="border border-navy/10 bg-white p-6">
              <p className="eyebrow">{detail.relatedServices}</p>
              <ul className="mt-4 space-y-3">
                {related.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={localePath(locale, `/services/${service.slug}`)}
                      className="text-sm font-medium text-navy underline decoration-gold decoration-2 underline-offset-4"
                    >
                      {dictionary.services.detail[service.slug].name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-navy/10 bg-white p-6">
              <p className="eyebrow">{detail.relatedHeading}</p>
              <p className="mt-3 text-sm leading-6 text-navy/70">
                {detail.ctaBody}
              </p>
              <Link
                href={localePath(locale, "/insights")}
                className={`${buttonPrimary} mt-5 w-full`}
              >
                {detail.back}
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        heading={detail.ctaHeading}
        body={detail.ctaBody}
        primary={{
          label: detail.ctaButton,
          href: localePath(locale, "/contact"),
        }}
        secondary={{
          label: dictionary.common.contactUs,
          href: localePath(locale, "/contact"),
        }}
      />
    </>
  );
}
