import type { ServiceSlug } from "@/data/services";
import { db } from "@/lib/db";
import { getDictionary, type Locale } from "@/lib/i18n";

export type PublicArticle = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  body: string;
  serviceSlug: string | null;
  imageUrl: string | null;
  publishedAt: Date | null;
};

type StaticArticleMeta = {
  serviceSlug: ServiceSlug;
  publishedAt: string;
};

export const staticArticleMeta: Record<string, StaticArticleMeta> = {
  "lkpm-reporting-pt-pma": {
    serviceSlug: "corporate-reporting",
    publishedAt: "2026-12-10T09:00:00.000Z",
  },
  "phr-pbjt-tax-villa-restaurant-bali": {
    serviceSlug: "tax-advisory",
    publishedAt: "2026-12-02T09:00:00.000Z",
  },
  "company-liquidation-indonesia": {
    serviceSlug: "company-setup-closure",
    publishedAt: "2026-11-25T09:00:00.000Z",
  },
  "pt-pma-preparation": {
    serviceSlug: "pt-pma-package",
    publishedAt: "2026-11-18T09:00:00.000Z",
  },
  "kitas-or-kitap": {
    serviceSlug: "immigration",
    publishedAt: "2026-11-04T09:00:00.000Z",
  },
  "first-steps-in-a-dispute": {
    serviceSlug: "dispute-resolution",
    publishedAt: "2026-10-21T09:00:00.000Z",
  },
};

type StaticDictionaryItem = {
  title: string;
  excerpt: string;
  category: string;
  body: string[];
};

function getStaticItem(
  locale: Locale,
  slug: string,
): StaticDictionaryItem | undefined {
  const items = getDictionary(locale).insights.items as Record<
    string,
    StaticDictionaryItem
  >;
  return items[slug];
}

function mapDbArticle(
  row: {
    slug: string;
    titleEn: string;
    titleId: string;
    excerptEn: string;
    excerptId: string;
    bodyEn: string;
    bodyId: string;
    categoryEn: string;
    categoryId: string;
    serviceSlug: string | null;
    imageUrl: string | null;
    publishedAt: Date | null;
  },
  locale: Locale,
): PublicArticle {
  if (locale === "ru") {
    const enSeed = getStaticItem("en", row.slug);
    const ruItem = getStaticItem("ru", row.slug);
    if (ruItem && (!enSeed || enSeed.title === row.titleEn)) {
      return {
        slug: row.slug,
        title: ruItem.title,
        excerpt: ruItem.excerpt,
        category: ruItem.category,
        body: ruItem.body.join("\n\n"),
        serviceSlug: row.serviceSlug,
        imageUrl: row.imageUrl,
        publishedAt: row.publishedAt,
      };
    }
  }

  const isId = locale === "id";
  return {
    slug: row.slug,
    title: isId ? row.titleId : row.titleEn,
    excerpt: isId ? row.excerptId : row.excerptEn,
    category: isId ? row.categoryId : row.categoryEn,
    body: isId ? row.bodyId : row.bodyEn,
    serviceSlug: row.serviceSlug,
    imageUrl: row.imageUrl,
    publishedAt: row.publishedAt,
  };
}

export async function getPublishedArticles(
  locale: Locale,
): Promise<PublicArticle[]> {
  let dbRows: Awaited<ReturnType<typeof db.article.findMany>> = [];
  let knownSlugs = new Set<string>();

  try {
    const allRows = await db.article.findMany({
      orderBy: { publishedAt: "desc" },
    });
    knownSlugs = new Set(allRows.map((row) => row.slug));
    dbRows = allRows.filter((row) => row.published);
  } catch {
    // Fallback cleanly to static dictionary articles if DB is unavailable.
  }

  const mapped = dbRows.map((row) => mapDbArticle(row, locale));

  for (const [slug, meta] of Object.entries(staticArticleMeta)) {
    if (knownSlugs.has(slug)) continue;
    const item = getStaticItem(locale, slug);
    if (!item) continue;

    mapped.push({
      slug,
      title: item.title,
      excerpt: item.excerpt,
      category: item.category,
      body: item.body.join("\n\n"),
      serviceSlug: meta.serviceSlug,
      imageUrl: null,
      publishedAt: new Date(meta.publishedAt),
    });
  }

  return mapped.sort((left, right) => {
    const leftTime = left.publishedAt?.getTime() ?? 0;
    const rightTime = right.publishedAt?.getTime() ?? 0;
    return rightTime - leftTime;
  });
}

export async function getPublishedArticleBySlug(
  slug: string,
  locale: Locale,
): Promise<PublicArticle | null> {
  try {
    const existing = await db.article.findUnique({ where: { slug } });
    if (existing) {
      return existing.published ? mapDbArticle(existing, locale) : null;
    }
  } catch {
    // Fallback to static dictionary article below.
  }

  const meta = staticArticleMeta[slug];
  const item = getStaticItem(locale, slug);
  if (!meta || !item) return null;

  return {
    slug,
    title: item.title,
    excerpt: item.excerpt,
    category: item.category,
    body: item.body.join("\n\n"),
    serviceSlug: meta.serviceSlug,
    imageUrl: null,
    publishedAt: new Date(meta.publishedAt),
  };
}
