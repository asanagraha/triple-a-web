import Image from "next/image";
import { SectionHeading } from "@/components/section-heading";
import { partners, type Partner, type PartnerMotif } from "@/data/partners";

type PartnersSectionProps = {
  copy: {
    eyebrow: string;
    heading: string;
    intro: string;
  };
};

function MotifGlyph({ motif }: { motif: PartnerMotif }) {
  const navyStroke =
    "stroke-slate-400 transition-colors duration-300 motion-reduce:transition-none group-hover:stroke-navy";
  const goldStroke =
    "stroke-slate-300 transition-colors duration-300 motion-reduce:transition-none group-hover:stroke-gold";
  const goldFill =
    "fill-slate-300 transition-colors duration-300 motion-reduce:transition-none group-hover:fill-gold";

  switch (motif) {
    case "seal":
      return (
        <g>
          <polygon
            points="22,8 32,13 35,24 28,34 16,34 9,24 12,13"
            fill="none"
            strokeWidth="1.6"
            className={navyStroke}
          />
          <circle cx="22" cy="21.5" r="6.5" fill="none" strokeWidth="1.4" className={goldStroke} />
          <circle cx="22" cy="21.5" r="2" className={goldFill} />
        </g>
      );
    case "deed":
      return (
        <g>
          <path
            d="M12 9H27L33 15V34H12Z"
            fill="none"
            strokeWidth="1.6"
            className={navyStroke}
          />
          <path d="M27 9V15H33" fill="none" strokeWidth="1.4" className={goldStroke} />
          <line x1="16.5" y1="21" x2="28.5" y2="21" strokeWidth="1.4" className={goldStroke} />
          <line x1="16.5" y1="26" x2="25.5" y2="26" strokeWidth="1.4" className={navyStroke} />
          <circle cx="27.5" cy="28.5" r="2.2" className={goldFill} />
        </g>
      );
    case "ledger":
      return (
        <g>
          <rect
            x="9"
            y="10"
            width="26"
            height="24"
            rx="1.5"
            fill="none"
            strokeWidth="1.6"
            className={navyStroke}
          />
          <line x1="15" y1="28" x2="15" y2="21" strokeWidth="2" className={goldStroke} />
          <line x1="22" y1="28" x2="22" y2="15.5" strokeWidth="2" className={navyStroke} />
          <line x1="29" y1="28" x2="29" y2="18" strokeWidth="2" className={goldStroke} />
        </g>
      );
    case "suite":
      return (
        <g>
          <path
            d="M10 34V14L22 9L34 14V34"
            fill="none"
            strokeWidth="1.6"
            className={navyStroke}
          />
          <path d="M18 34V21H26V34" fill="none" strokeWidth="1.5" className={goldStroke} />
          <line x1="7" y1="34" x2="37" y2="34" strokeWidth="1.5" className={navyStroke} />
        </g>
      );
    case "developer":
      return (
        <g>
          <polygon
            points="22,8 34,15 34,29 22,36 10,29 10,15"
            fill="none"
            strokeWidth="1.6"
            className={navyStroke}
          />
          <polyline
            points="10,15 22,22 34,15"
            fill="none"
            strokeWidth="1.4"
            className={goldStroke}
          />
          <line x1="22" y1="22" x2="22" y2="36" strokeWidth="1.4" className={goldStroke} />
        </g>
      );
    case "scales":
      return (
        <g>
          <line x1="22" y1="10" x2="22" y2="34" strokeWidth="1.6" className={navyStroke} />
          <line x1="12" y1="15" x2="32" y2="15" strokeWidth="1.5" className={goldStroke} />
          <path d="M12 15L9 24H15Z" fill="none" strokeWidth="1.4" className={navyStroke} />
          <path d="M32 15L29 24H35Z" fill="none" strokeWidth="1.4" className={navyStroke} />
          <line x1="16" y1="34" x2="28" y2="34" strokeWidth="1.6" className={goldStroke} />
        </g>
      );
    case "arch":
      return (
        <g>
          <path d="M10 34V18L22 9L34 18V34" fill="none" strokeWidth="1.6" className={navyStroke} />
          <path d="M16 34V22L22 17L28 22V34" fill="none" strokeWidth="1.4" className={goldStroke} />
        </g>
      );
    case "globe":
      return (
        <g>
          <circle cx="22" cy="22" r="12" fill="none" strokeWidth="1.6" className={navyStroke} />
          <ellipse cx="22" cy="22" rx="5.5" ry="12" fill="none" strokeWidth="1.3" className={goldStroke} />
          <line x1="10" y1="22" x2="34" y2="22" strokeWidth="1.3" className={goldStroke} />
        </g>
      );
    case "node":
      return (
        <g>
          <rect x="10" y="10" width="10" height="10" fill="none" strokeWidth="1.5" className={navyStroke} />
          <rect x="24" y="24" width="10" height="10" fill="none" strokeWidth="1.5" className={navyStroke} />
          <line x1="20" y1="15" x2="29" y2="24" strokeWidth="1.5" className={goldStroke} />
          <circle cx="29" cy="15" r="2.5" className={goldFill} />
          <circle cx="15" cy="29" r="2.5" className={goldFill} />
        </g>
      );
  }
}

function PartnerLogotype({ partner }: { partner: Partner }) {
  const { label, sublabel, motif } = partner.logotype;

  return (
    <svg
      viewBox="0 0 186 44"
      role="img"
      aria-label={partner.name}
      className="h-11 w-full max-w-[186px] select-none"
    >
      <MotifGlyph motif={motif} />
      <line
        x1="44"
        y1="10"
        x2="44"
        y2="34"
        strokeWidth="1"
        className="stroke-slate-300 transition-colors duration-300 motion-reduce:transition-none group-hover:stroke-gold"
      />
      <text
        x="53"
        y={sublabel ? "21" : "26.5"}
        style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
        fontSize="14.5"
        fontWeight="700"
        letterSpacing="0.07em"
        className="fill-slate-500 transition-colors duration-300 motion-reduce:transition-none group-hover:fill-navy"
      >
        {label}
      </text>
      {sublabel ? (
        <text
          x="53.5"
          y="33"
          style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
          fontSize="7.5"
          fontWeight="600"
          letterSpacing="0.18em"
          className="fill-slate-400 transition-colors duration-300 motion-reduce:transition-none group-hover:fill-gold"
        >
          {sublabel}
        </text>
      ) : null}
    </svg>
  );
}

function PartnerCard({ partner }: { partner: Partner }) {
  return (
    <div className="group relative flex w-[196px] shrink-0 flex-col items-center border border-navy/10 bg-white px-5 py-5 transition-all duration-300 motion-reduce:w-auto motion-reduce:transition-none hover:-translate-y-1 hover:border-gold/70 hover:shadow-md motion-reduce:hover:translate-y-0 sm:w-[224px]">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] bg-gold opacity-0 transition-opacity duration-300 motion-reduce:transition-none group-hover:opacity-100"
      />

      <div className="flex h-16 w-full items-center justify-center overflow-hidden">
        {partner.logoSrc ? (
          <Image
            src={partner.logoSrc}
            alt={partner.name}
            width={200}
            height={72}
            sizes="220px"
            className={`w-auto object-contain mix-blend-multiply grayscale opacity-70 contrast-105 transition-all duration-300 motion-reduce:transition-none group-hover:opacity-100 group-hover:grayscale-0 ${
              partner.logoClassName ?? "max-h-12"
            }`}
          />
        ) : (
          <PartnerLogotype partner={partner} />
        )}
      </div>

      <p className="mt-3 w-full truncate border-t border-navy/10 pt-2.5 text-center text-xs font-semibold tracking-[0.06em] text-navy/65 transition-colors duration-300 motion-reduce:transition-none group-hover:text-navy">
        {partner.name}
      </p>
    </div>
  );
}

export function PartnersSection({ copy }: PartnersSectionProps) {
  return (
    <section className="border-b border-navy/10 bg-white py-16 sm:py-20">
      <div className="shell">
        <SectionHeading
          eyebrow={copy.eyebrow}
          title={copy.heading}
          intro={copy.intro}
        />

        <div className="relative mt-10 overflow-hidden py-2">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white to-transparent sm:w-16"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white to-transparent sm:w-16"
          />

          <div className="partner-marquee-track flex w-max gap-5">
            {partners.map((partner) => (
              <PartnerCard key={`a-${partner.id}`} partner={partner} />
            ))}
            {partners.map((partner) => (
              <div
                key={`b-${partner.id}`}
                aria-hidden="true"
                className="marquee-clone"
              >
                <PartnerCard partner={partner} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
