import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { db } from "@/lib/db";
import { locales } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

const staticPaths = [
  "",
  "/services",
  "/pt-pma",
  "/immigration",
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
  const articles = await db.article.findMany({
    where: { published: true },
    select: { slug: true, updatedAt: true },
    orderBy: { publishedAt: "desc" },
  });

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
