import Image from "next/image";

type LogoProps = {
  variant?: "light" | "dark";
  className?: string;
};

/**
 * Header/footer lockup: circular AAA mark with the TRIPLE-A wordmark and
 * tagline. `light` is for navy surfaces, `dark` for white surfaces.
 */
export function Logo({ variant = "light", className }: LogoProps) {
  const taglineColor =
    variant === "light" ? "text-white/85" : "text-navy/60";

  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <Image
        src="/images/logo-mark.jpeg"
        alt=""
        aria-hidden="true"
        width={512}
        height={512}
        className="aspect-square h-full w-auto shrink-0 rounded-full object-cover"
      />
      <span className="flex min-w-0 flex-col justify-center">
        <span className="font-display text-[1.05rem] font-semibold leading-none tracking-[0.12em] text-gold">
          TRIPLE-A
        </span>
        <span
          className={`mt-1 whitespace-nowrap text-[6.5px] font-medium uppercase leading-none tracking-[0.14em] ${taglineColor}`}
        >
          Navigate • Protect • Resolve
        </span>
      </span>
    </span>
  );
}
