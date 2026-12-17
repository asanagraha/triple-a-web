"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

type IllustrationVariant = "scales" | "contract" | "pillars" | "map";

type EditorialIllustrationProps = {
  variant: IllustrationVariant;
  className?: string;
  /** Use for above-the-fold art; scroll-triggered otherwise. */
  animateOnLoad?: boolean;
};

const line = "il-line";
const fade = "il-fade";

function delay(ms: number): CSSProperties {
  return { "--il-delay": `${ms}ms` } as CSSProperties;
}

function Scales() {
  return (
    <svg
      viewBox="0 0 360 260"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path className={line} pathLength={1} d="M52 236H308" style={delay(0)} />
      <path className={line} pathLength={1} d="M146 236H214L204 218H156Z" style={delay(80)} />
      <path className={line} pathLength={1} d="M180 218V72" style={delay(150)} />
      <circle className={line} pathLength={1} cx="180" cy="64" r="8" style={delay(230)} />
      <path className={line} pathLength={1} d="M76 92H284" style={delay(290)} />
      <path className={line} pathLength={1} d="M76 92L42 148M76 92L110 148" style={delay(360)} />
      <path className={line} pathLength={1} d="M284 92L250 148M284 92L318 148" style={delay(410)} />
      <path className={line} pathLength={1} d="M34 148H118" style={delay(460)} />
      <path className={line} pathLength={1} d="M242 148H326" style={delay(500)} />
      <path className={line} pathLength={1} d="M34 148C42 176 74 188 76 188C78 188 110 176 118 148" style={delay(540)} />
      <path className={line} pathLength={1} d="M242 148C250 176 282 188 284 188C286 188 318 176 326 148" style={delay(580)} />
      <path className={line} pathLength={1} d="M62 214H118M242 214H298" style={delay(620)} />
      <circle className={`${fade} fill-gold`} cx="180" cy="64" r="3.4" stroke="none" style={delay(700)} />
      <circle className={`${fade} fill-gold`} cx="76" cy="92" r="3" stroke="none" style={delay(740)} />
      <circle className={`${fade} fill-gold`} cx="284" cy="92" r="3" stroke="none" style={delay(780)} />
      <path className={fade} d="M28 60H88M272 60H332" strokeDasharray="2 6" style={delay(760)} />
    </svg>
  );
}

function Contract() {
  return (
    <svg
      viewBox="0 0 360 260"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path className={line} pathLength={1} d="M58 36H112V58H58Z" style={delay(0)} />
      <path className={line} pathLength={1} d="M84 28V236H292V92L252 52H84" style={delay(80)} />
      <path className={line} pathLength={1} d="M252 52V92H292" style={delay(180)} />
      <path className={line} pathLength={1} d="M108 112H232M108 132H250M108 152H214M108 172H238" style={delay(260)} />
      <path className={line} pathLength={1} d="M108 200H186" style={delay(360)} />
      <circle className={line} pathLength={1} cx="248" cy="202" r="26" style={delay(420)} />
      <circle className={line} pathLength={1} cx="248" cy="202" r="18" style={delay(480)} />
      <path className={line} pathLength={1} d="M240 212L248 192L256 212M243 205H253" style={delay(540)} />
      <path className={line} pathLength={1} d="M276 96L326 46" style={delay(600)} />
      <path className={line} pathLength={1} d="M276 96L286 88L316 56L326 46L316 68L286 88Z" style={delay(650)} />
      <path className={`${fade} fill-gold`} d="M326 46L318 62L310 54Z" stroke="none" style={delay(760)} />
      <path className={fade} d="M60 80H84M60 96H76" strokeDasharray="2 6" style={delay(720)} />
    </svg>
  );
}

function Pillars() {
  return (
    <svg
      viewBox="0 0 360 260"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path className={line} pathLength={1} d="M62 228H298" style={delay(0)} />
      <path className={line} pathLength={1} d="M54 214H306M64 228H296" style={delay(80)} />
      <path className={line} pathLength={1} d="M78 86H282" style={delay(150)} />
      <path className={line} pathLength={1} d="M84 74H276M96 86V204M180 86V204M264 86V204" style={delay(220)} />
      <path className={line} pathLength={1} d="M84 74L180 34L276 74" style={delay(300)} />
      <path className={line} pathLength={1} d="M180 34V20" style={delay(360)} />
      <circle className={line} pathLength={1} cx="180" cy="14" r="4" style={delay(400)} />
      <path className={line} pathLength={1} d="M86 204H106M170 204H190M254 204H274" style={delay(450)} />
      <path className={line} pathLength={1} d="M96 96V194M180 96V194M264 96V194" style={delay(500)} />
      <path className={line} pathLength={1} d="M92 92H100M176 92H184M260 92H268" style={delay(540)} />
      <path className={`${fade} fill-gold`} d="M180 12L184 18L180 24L176 18Z" stroke="none" style={delay(680)} />
      <path className={fade} d="M44 150C56 134 68 132 78 140M316 150C304 134 292 132 282 140" strokeDasharray="2 6" style={delay(700)} />
    </svg>
  );
}

function MapArt() {
  return (
    <svg
      viewBox="0 0 360 260"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path className={line} pathLength={1} d="M24 48H336M24 104H336M24 160H336M24 216H336" style={delay(0)} />
      <path className={line} pathLength={1} d="M64 24V236M128 24V236M192 24V236M256 24V236M320 24V236" style={delay(100)} />
      <path className={line} pathLength={1} d="M24 132C72 112 92 148 132 136C172 124 184 92 220 100C256 108 280 140 336 124" style={delay(240)} />
      <path className={line} pathLength={1} d="M56 176L96 160L120 184L104 216L64 212Z" style={delay(340)} />
      <path className={line} pathLength={1} d="M232 176L268 168L296 188L276 220L240 216Z" style={delay(400)} />
      <path className={line} pathLength={1} d="M172 60L206 48L228 72L200 92L168 82Z" style={delay(450)} />
      <circle className={line} pathLength={1} cx="196" cy="132" r="18" style={delay(520)} />
      <circle className={line} pathLength={1} cx="196" cy="132" r="7" style={delay(580)} />
      <path className={line} pathLength={1} d="M196 114V96M196 150V168" style={delay(620)} />
      <circle className={`${fade} fill-gold`} cx="196" cy="132" r="3.4" stroke="none" style={delay(740)} />
      <path className={fade} d="M44 60H80M280 60H316M44 204H70" strokeDasharray="2 6" style={delay(700)} />
    </svg>
  );
}

const variants = {
  scales: Scales,
  contract: Contract,
  pillars: Pillars,
  map: MapArt,
} as const;

/**
 * Inline architectural line art. Paths draw in when the figure enters view,
 * using pathLength=1 so every stroke fills at the same visual pace.
 */
export function EditorialIllustration({
  variant,
  className = "",
  animateOnLoad = false,
}: EditorialIllustrationProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);
  const Art = variants[variant];

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (
      animateOnLoad ||
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      element.getBoundingClientRect().top <= window.innerHeight + 40
    ) {
      const frame = window.requestAnimationFrame(() => setDrawn(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 40) {
            setDrawn(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: "0px 0px 40px 0px", threshold: 0 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [animateOnLoad]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-drawn={drawn ? "true" : "false"}
      className={`illustration ${className}`}
    >
      <Art />
    </div>
  );
}
