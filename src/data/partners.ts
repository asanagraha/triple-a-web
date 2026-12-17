export type PartnerMotif =
  | "scales"
  | "arch"
  | "globe"
  | "node"
  | "seal"
  | "deed"
  | "ledger"
  | "suite"
  | "developer";

export type Partner = {
  id: string;
  name: string;
  /**
   * Optional image path under /public (e.g. "/images/partner/barlaw.jpeg").
   * Omit `logoSrc` to render the generated SVG logotype instead.
   */
  logoSrc?: string;
  /** Optional Tailwind sizing tweak for image logos with extra canvas padding. */
  logoClassName?: string;
  logotype: {
    label: string;
    sublabel?: string;
    motif: PartnerMotif;
  };
};

/**
 * Edit this list to add, reorder, or replace partners on the home page.
 */
export const partners: readonly Partner[] = [
  {
    id: "barlaw",
    name: "Barlaw",
    logoSrc: "/images/partner/barlaw.jpeg",
    logoClassName: "max-h-14",
    logotype: { label: "BARLAW", motif: "scales" },
  },
  {
    id: "asana-graha",
    name: "Asana Graha",
    logoSrc: "/images/partner/asana.png",
    logoClassName: "max-h-11",
    logotype: { label: "ASANA GRAHA", motif: "arch" },
  },
  {
    id: "kirana-global",
    name: "Kirana Global",
    logoSrc: "/images/partner/kirana.png",
    logoClassName: "max-h-14 scale-[1.75]",
    logotype: { label: "KIRANA GLOBAL", motif: "globe" },
  },
  {
    id: "nxellent",
    name: "Nxellent",
    logoSrc: "/images/partner/nxellent.png",
    logoClassName: "max-h-12 scale-[1.2]",
    logotype: { label: "NXELLENT", motif: "node" },
  },
  {
    id: "notary",
    name: "Notary",
    logotype: {
      label: "NOTARY",
      sublabel: "OFFICIAL DEEDS",
      motif: "seal",
    },
  },
  {
    id: "ppat",
    name: "PPAT",
    logotype: {
      label: "PPAT",
      sublabel: "LAND TITLES",
      motif: "deed",
    },
  },
  {
    id: "tax-accounting",
    name: "Tax & Accounting",
    logotype: {
      label: "TAX &",
      sublabel: "ACCOUNTING",
      motif: "ledger",
    },
  },
  {
    id: "business-address",
    name: "Business Address",
    logotype: {
      label: "BUSINESS",
      sublabel: "ADDRESS",
      motif: "suite",
    },
  },
  {
    id: "developer",
    name: "Developer",
    logotype: {
      label: "DEVELOPER",
      sublabel: "BUILD & SITE",
      motif: "developer",
    },
  },
] as const;
