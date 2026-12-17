export const serviceCategories = [
  "company",
  "immigration",
  "legality",
  "tax",
  "resolution",
] as const;

export type ServiceCategory = (typeof serviceCategories)[number];

export type ServiceSlug =
  | "company-setup-closure"
  | "pt-pma-package"
  | "business-legality"
  | "tax-advisory"
  | "corporate-reporting"
  | "immigration"
  | "legal-assistance"
  | "dispute-resolution";

export type Service = {
  slug: ServiceSlug;
  category: ServiceCategory;
  /** Starting price in Indonesian Rupiah (IDR). Format only through formatPrice(). */
  startingPrice: number;
  related: ServiceSlug[];
};

export const services: readonly Service[] = [
  {
    slug: "company-setup-closure",
    category: "company",
    startingPrice: 6_500_000,
    related: ["business-legality", "corporate-reporting", "legal-assistance"],
  },
  {
    slug: "pt-pma-package",
    category: "company",
    startingPrice: 22_500_000,
    related: ["immigration", "business-legality", "tax-advisory"],
  },
  {
    slug: "business-legality",
    category: "legality",
    startingPrice: 3_500_000,
    related: ["company-setup-closure", "pt-pma-package", "tax-advisory"],
  },
  {
    slug: "tax-advisory",
    category: "tax",
    startingPrice: 2_500_000,
    related: ["corporate-reporting", "pt-pma-package", "business-legality"],
  },
  {
    slug: "corporate-reporting",
    category: "tax",
    startingPrice: 2_000_000,
    related: ["tax-advisory", "pt-pma-package", "company-setup-closure"],
  },
  {
    slug: "immigration",
    category: "immigration",
    startingPrice: 4_500_000,
    related: ["pt-pma-package", "dispute-resolution"],
  },
  {
    slug: "legal-assistance",
    category: "legality",
    startingPrice: 3_000_000,
    related: ["company-setup-closure", "immigration", "dispute-resolution"],
  },
  {
    slug: "dispute-resolution",
    category: "resolution",
    startingPrice: 7_500_000,
    related: ["legal-assistance", "tax-advisory"],
  },
] as const;

export function isServiceCategory(value: string): value is ServiceCategory {
  return (serviceCategories as readonly string[]).includes(value);
}

export function isServiceSlug(value: string): value is ServiceSlug {
  return services.some((service) => service.slug === value);
}

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function getRelatedServices(service: Service): Service[] {
  return service.related
    .map((slug) => getService(slug))
    .filter((item): item is Service => Boolean(item));
}
