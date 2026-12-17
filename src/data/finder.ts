import type { ServiceSlug } from "@/data/services";

export const finderProfiles = [
  "foreigner",
  "investor",
  "localBusiness",
  "corporation",
] as const;

export const finderNeeds = [
  "setup",
  "licensing",
  "immigration",
  "contracts",
  "dispute",
] as const;

export type FinderProfile = (typeof finderProfiles)[number];
export type FinderNeed = (typeof finderNeeds)[number];

const recommendations: Record<
  FinderProfile,
  Record<FinderNeed, readonly ServiceSlug[]>
> = {
  foreigner: {
    setup: ["company-setup-closure", "business-legality"],
    licensing: ["business-legality", "company-setup-closure"],
    immigration: ["immigration", "pt-pma-package"],
    contracts: ["legal-assistance", "dispute-resolution"],
    dispute: ["dispute-resolution", "legal-assistance"],
  },
  investor: {
    setup: ["pt-pma-package", "company-setup-closure"],
    licensing: ["business-legality", "pt-pma-package"],
    immigration: ["immigration", "pt-pma-package"],
    contracts: ["legal-assistance", "business-legality"],
    dispute: ["dispute-resolution", "legal-assistance"],
  },
  localBusiness: {
    setup: ["company-setup-closure", "business-legality"],
    licensing: ["business-legality", "company-setup-closure"],
    immigration: ["immigration", "legal-assistance"],
    contracts: ["legal-assistance", "business-legality"],
    dispute: ["dispute-resolution", "legal-assistance"],
  },
  corporation: {
    setup: ["company-setup-closure", "legal-assistance"],
    licensing: ["business-legality", "legal-assistance"],
    immigration: ["immigration", "legal-assistance"],
    contracts: ["legal-assistance", "business-legality"],
    dispute: ["dispute-resolution", "legal-assistance"],
  },
};

export function getFinderRecommendation(
  profile: FinderProfile,
  need: FinderNeed,
): readonly ServiceSlug[] {
  return recommendations[profile][need];
}
