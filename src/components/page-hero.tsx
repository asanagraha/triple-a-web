import Link from "next/link";
import type { ReactNode } from "react";
import { Float } from "@/components/float";
import { ThreeHeroCanvas } from "@/components/three-hero-canvas";

type Breadcrumb = {
  label: string;
  href?: string;
};

type PageHeroProps = {
  eyebrow: string;
  title: string;
  intro?: string;
  breadcrumbs?: Breadcrumb[];
  children?: ReactNode;
};

export function PageHero({
  eyebrow,
  title,
  intro,
  breadcrumbs,
  children,
}: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-navy text-white">
      <ThreeHeroCanvas variant="page" />
      <Float
        aria-hidden="true"
        className="absolute -right-24 -top-32 h-80 w-80 rounded-full border border-gold/25"
      />
      <Float
        aria-hidden="true"
        className="absolute -right-10 top-10 h-48 w-48 rounded-full border border-gold/15"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-gold/60 via-gold/10 to-transparent"
      />

      <div className="shell relative py-12 sm:py-16 lg:py-20">
        {breadcrumbs && breadcrumbs.length > 0 ? (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-white/65">
              {breadcrumbs.map((item, index) => (
                <li key={`${item.label}-${index}`} className="flex items-center gap-2">
                  {index > 0 ? <span aria-hidden="true">/</span> : null}
                  {item.href ? (
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-gold-soft">{item.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <p className="eyebrow-on-dark enter">{eyebrow}</p>
        <h1 className="enter enter-1 mt-4 max-w-3xl text-balance font-display text-3xl leading-tight sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {intro ? (
          <p className="enter enter-2 mt-5 max-w-2xl text-base leading-7 text-white/75 sm:text-lg">
            {intro}
          </p>
        ) : null}
        {children ? (
          <div className="enter enter-3 mt-8 flex flex-wrap items-center gap-3">{children}</div>
        ) : null}
      </div>
    </section>
  );
}
