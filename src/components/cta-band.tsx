import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { Float } from "@/components/float";
import { ScrollReveal } from "@/components/scroll-reveal";
import { buttonGold, buttonOutlineLight } from "@/lib/styles";

type CtaBandProps = {
  heading: string;
  body: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
};

export function CtaBand({ heading, body, primary, secondary }: CtaBandProps) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <Float
        aria-hidden="true"
        className="absolute -right-20 -top-24 h-72 w-72 rounded-full border border-gold/20"
      />
      <Float
        aria-hidden="true"
        className="absolute -right-2 top-8 h-40 w-40 rounded-full border border-gold/10"
      />
      <ScrollReveal>
        <div className="shell relative flex flex-col gap-8 py-14 sm:py-16 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div aria-hidden="true" className="mb-5 h-px w-16 bg-gold" />
            <h2 className="font-display text-2xl leading-tight sm:text-3xl lg:text-4xl">
              {heading}
            </h2>
            <p className="mt-4 text-base leading-7 text-white/70">{body}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href={primary.href} className={buttonGold}>
              {primary.label}
              <ArrowRight className="h-4 w-4" />
            </Link>
            {secondary ? (
              <Link href={secondary.href} className={buttonOutlineLight}>
                {secondary.label}
              </Link>
            ) : null}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
