import { ScrollReveal } from "@/components/scroll-reveal";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  intro?: string;
  onDark?: boolean;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  intro,
  onDark = false,
  className = "",
}: SectionHeadingProps) {
  return (
    <ScrollReveal>
      <div className={`max-w-2xl ${className}`}>
        {eyebrow ? (
          <p className={onDark ? "eyebrow-on-dark" : "eyebrow"}>{eyebrow}</p>
        ) : null}
        <h2
          className={`mt-3 font-display text-2xl leading-tight sm:text-3xl lg:text-4xl ${
            onDark ? "text-white" : "text-navy"
          }`}
        >
          {title}
        </h2>
        {intro ? (
          <p
            className={`mt-4 text-base leading-7 ${
              onDark ? "text-white/70" : "text-navy/70"
            }`}
          >
            {intro}
          </p>
        ) : null}
      </div>
    </ScrollReveal>
  );
}
