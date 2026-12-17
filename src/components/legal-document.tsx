import { PageHero } from "@/components/page-hero";
import { ScrollReveal } from "@/components/scroll-reveal";

type LegalSection = {
  heading: string;
  paragraphs: string[];
};

type LegalDocumentProps = {
  eyebrow: string;
  title: string;
  updated: string;
  banner: string;
  intro: string;
  sections: LegalSection[];
};

export function LegalDocument({
  eyebrow,
  title,
  updated,
  banner,
  intro,
  sections,
}: LegalDocumentProps) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} intro={intro} />
      <section className="bg-mist py-12 sm:py-16">
        <div className="shell">
          <div className="mx-auto max-w-3xl">
            <ScrollReveal>
              <div className="prose-page border-t border-navy/10 pt-8">
                <p className="inline-flex flex-wrap border border-gold/50 bg-white px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-navy/70">
                  {banner}
                </p>
                <p className="mt-6 text-xs uppercase tracking-[0.16em] text-navy/70">
                  {updated}
                </p>
                {sections.map((section, index) => (
                  <ScrollReveal key={section.heading} delay={index * 0.1}>
                    <section className="mt-8">
                      <h2 className="font-display text-xl text-navy sm:text-2xl">
                        {section.heading}
                      </h2>
                      {section.paragraphs.map((paragraph, pIndex) => (
                        <p
                          key={pIndex}
                          className="mt-4 text-base leading-7 text-navy/80"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </section>
                  </ScrollReveal>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
