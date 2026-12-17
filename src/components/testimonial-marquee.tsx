type TestimonialItem = {
  quote: string;
  name: string;
  role: string;
};

type TestimonialMarqueeProps = {
  items: TestimonialItem[];
};

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <figure className="group flex w-[290px] shrink-0 flex-col border border-gold/20 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/50 hover:shadow-lg sm:w-[360px] sm:p-8">
      <blockquote className="flex-1 text-base font-medium italic leading-relaxed text-navy/80">
        &ldquo;{item.quote}&rdquo;
      </blockquote>
      <div className="mt-6 border-t border-gold/10 pt-5">
        <div className="flex items-center gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy/10 text-base font-bold text-gold">
            {item.name.charAt(0)}
          </div>
          <div className="min-w-0">
            <span className="block truncate text-sm font-semibold text-navy">
              {item.name}
            </span>
            <span className="mt-0.5 block text-xs uppercase tracking-wide text-navy/60">
              {item.role}
            </span>
          </div>
        </div>
      </div>
    </figure>
  );
}

export function TestimonialMarquee({ items }: TestimonialMarqueeProps) {
  return (
    <div className="relative overflow-hidden py-2">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-mist to-transparent sm:w-16"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-mist to-transparent sm:w-16"
      />
      <div className="marquee-track flex w-max gap-6">
        {items.map((item) => (
          <TestimonialCard key={`a-${item.name}`} item={item} />
        ))}
        {items.map((item) => (
          <div key={`b-${item.name}`} aria-hidden="true">
            <TestimonialCard item={item} />
          </div>
        ))}
      </div>
    </div>
  );
}
