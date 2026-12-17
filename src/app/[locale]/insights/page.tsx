import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { db } from "@/lib/db";
import { formatDate } from "@/lib/format";
import { getDictionary, isLocale, localePath } from "@/lib/i18n";
import { buildMetadata } from "@/lib/seo";

type InsightsPageProps = {
  params: Promise<{ locale: string }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: InsightsPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const dictionary = getDictionary(locale);
  return buildMetadata({
    locale,
    title: dictionary.insights.seoTitle,
    description: dictionary.insights.index.intro,
    path: "/insights",
  });
}

function readingMinutes(body: string): number {
  const words = body.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

export default async function InsightsPage({ params }: InsightsPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dictionary = getDictionary(locale);
  const copy = dictionary.insights;
  const articles = await db.article.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
  });

  return (
    <>
      <PageHero
        eyebrow={copy.index.eyebrow}
        title={copy.index.title}
        intro={copy.index.intro}
        breadcrumbs={[
          { label: dictionary.common.home, href: localePath(locale) },
          { label: dictionary.nav.insights },
        ]}
      />

      <section className="bg-mist py-12 sm:py-16">
        <div className="shell">
          <p className="inline-flex border border-gold/50 bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-navy/70">
            {copy.index.sampleNote}
          </p>

          {articles.length > 0 ? (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => {
                const title =
                  locale === "id" ? article.titleId : article.titleEn;
                const excerpt =
                  locale === "id" ? article.excerptId : article.excerptEn;
                const category =
                  locale === "id" ? article.categoryId : article.categoryEn;
                const body =
                  locale === "id" ? article.bodyId : article.bodyEn;
                const date = article.publishedAt?.toISOString().slice(0, 10);

                return (
                  <article
                    key={article.slug}
                    className="group relative flex h-full flex-col overflow-hidden border border-navy/10 bg-white p-6 transition-colors hover:border-gold/70"
                  >
                    {article.imageUrl ? (
                      <div className="relative -mx-6 -mt-6 mb-5 aspect-[16/9] overflow-hidden bg-mist">
                        <Image
                          src={article.imageUrl}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                    ) : null}
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.12em] text-navy/70">
                      <span>{category}</span>
                      {date ? (
                        <>
                          <span aria-hidden="true" className="h-1 w-1 bg-gold" />
                          <span>{formatDate(date, locale)}</span>
                        </>
                      ) : null}
                    </div>
                    <h2 className="mt-4 font-display text-xl leading-snug text-navy">
                      <Link
                        href={localePath(locale, `/insights/${article.slug}`)}
                        className="after:absolute after:inset-0"
                      >
                        {title}
                      </Link>
                    </h2>
                    <p className="mt-3 flex-1 text-sm leading-6 text-navy/70">
                      {excerpt}
                    </p>
                    <div className="mt-6 flex items-center justify-between border-t border-navy/10 pt-4 text-xs text-navy/70">
                      <span>
                        {readingMinutes(body)} {copy.detail.readingTimeLabel}
                      </span>
                      <span className="inline-flex items-center gap-2 font-semibold text-navy">
                        {dictionary.common.readMore}
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <p className="mt-8 text-sm text-navy/70">{copy.index.empty}</p>
          )}
        </div>
      </section>
    </>
  );
}
