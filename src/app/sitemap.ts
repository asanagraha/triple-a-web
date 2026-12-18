import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { staticArticleMeta } from "@/lib/articles";
import { db } from "@/lib/db";
import { locales } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

const staticPaths = [
  "",
  "/services",
  "/pt-pma",
  "/immigration",
  "/tax-reporting",
  "/resolution",
  "/finder",
  "/about",
  "/contact",
  "/insights",
  "/portal",
  "/privacy",
  "/terms",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let dbArticles: Array<{ slug: string; published: boolean; updatedAt: Date }> =
    [];
  try {
    dbArticles = await db.article.findMany({
      select: { slug: true, published: true, updatedAt: true },
      orderBy: { publishedAt: "desc" },
    });
  } catch {
    // Fallback to static articles if DB is unavailable.
  }

  const known = new Set(dbArticles.map((item) => item.slug));
  const articles = [
    ...dbArticles
      .filter((item) => item.published)
      .map((item) => ({ slug: item.slug, updatedAt: item.updatedAt })),
    ...Object.entries(staticArticleMeta)
      .filter(([slug]) => !known.has(slug))
      .map(([slug, meta]) => ({
        slug,
        updatedAt: new Date(meta.publishedAt),
      })),
  ];

  const paths = [
    ...staticPaths,
    ...services.map((service) => `/services/${service.slug}`),
  ];

  const pages: MetadataRoute.Sitemap = locales.flatMap((locale) =>
    paths.map((path) => ({
      url: absoluteUrl(`/${locale}${path}`),
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
  );

  const articlePages: MetadataRoute.Sitemap = locales.flatMap((locale) =>
    articles.map((article) => ({
      url: absoluteUrl(`/${locale}/insights/${article.slug}`),
      lastModified: article.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  );

  return [...pages, ...articlePages];
}
