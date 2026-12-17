import type { ServiceSlug } from "@/data/services";

export type ServicePackage = {
  slug: string;
  serviceSlug: ServiceSlug;
};

/** Packages reuse the sample price stored on the related service. */
export const packages: readonly ServicePackage[] = [
  {
    slug: "pt-pma-all-in-one",
    serviceSlug: "pt-pma-package",
  },
] as const;

export function getPackage(slug: string): ServicePackage | undefined {
  return packages.find((item) => item.slug === slug);
}
