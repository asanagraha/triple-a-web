import Link from "next/link";
import {
  ArrowRight,
  Building2,
  FileCheck2,
  Globe2,
  Landmark,
  ShieldCheck,
} from "@/components/icons";
import { ScrollReveal } from "@/components/scroll-reveal";
import type { Service } from "@/data/services";
import { formatPrice } from "@/lib/format";
import { localePath, type Dictionary, type Locale } from "@/lib/i18n";

const categoryIcons: Record<Service["category"], typeof Building2> = {
  company: Building2,
  immigration: Globe2,
  legality: FileCheck2,
  tax: Landmark,
  resolution: ShieldCheck,
};

type ServiceCardProps = {
  locale: Locale;
  service: Service;
  dictionary: Dictionary;
  delay?: number;
};

export function ServiceCard({
  locale,
  service,
  dictionary,
  delay = 0,
}: ServiceCardProps) {
  const copy = dictionary.services.detail[service.slug];
  const CategoryIcon = categoryIcons[service.category] ?? Building2;

  return (
    <ScrollReveal delay={delay} className="h-full">
      <article className="group relative flex h-full flex-col border border-navy/10 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/70 hover:shadow-lg">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[3px] bg-gold opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-navy/70">
            {dictionary.categories[service.category]}
          </p>
          <CategoryIcon className="h-4 w-4 text-gold transition-transform duration-300 group-hover:scale-110" />
        </div>
        <h3 className="mt-3 font-display text-xl leading-snug text-navy">
          <Link
            href={localePath(locale, `/services/${service.slug}`)}
            className="after:absolute after:inset-0"
          >
            {copy.name}
          </Link>
        </h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-navy/70">
          {copy.summary}
        </p>
        <div className="mt-6 flex items-end justify-between gap-4 border-t border-navy/10 pt-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.12em] text-navy/70">
              {dictionary.common.startingFrom}
            </p>
            <p className="mt-1 text-lg font-semibold text-navy">
              {formatPrice(service.startingPrice)}
            </p>
          </div>
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-navy transition-colors duration-300 group-hover:text-gold">
            {dictionary.common.viewDetails}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </span>
        </div>
      </article>
    </ScrollReveal>
  );
}
