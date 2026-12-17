"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";

type RevealVariant = "up" | "left" | "right" | "scale";

type ScrollRevealProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  delay?: number;
  y?: number;
  variant?: RevealVariant;
};

const variantClass: Record<RevealVariant, string> = {
  up: "",
  left: "reveal-left",
  right: "reveal-right",
  scale: "reveal-scale",
};

function normalizeDelayMs(delay: number): number {
  if (delay <= 0) return 0;
  // Support legacy fractional-second delays (e.g. 0.07) as well as milliseconds (e.g. 70).
  const ms = delay < 1 ? Math.round(delay * 1000) : Math.round(delay);
  return Math.min(ms, 400);
}

/**
 * Reveals content once it enters or has passed the viewport.
 * Immediately reveals above-the-fold elements on mount so content
 * never remains stuck at opacity: 0 on initial load.
 */
export function ScrollReveal({
  children,
  delay = 0,
  y = 22,
  variant = "up",
  className = "",
  style,
  ...rest
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let frameId = 0;
    const revealNow = () => {
      frameId = window.requestAnimationFrame(() => setVisible(true));
    };

    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      revealNow();
      return () => window.cancelAnimationFrame(frameId);
    }

    const rect = element.getBoundingClientRect();
    if (rect.top <= window.innerHeight + 40) {
      revealNow();
      return () => window.cancelAnimationFrame(frameId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 40) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: "0px 0px 40px 0px", threshold: 0 },
    );

    observer.observe(element);
    return () => {
      window.cancelAnimationFrame(frameId);
      observer.disconnect();
    };
  }, []);

  const delayMs = normalizeDelayMs(delay);

  return (
    <div
      ref={ref}
      data-visible={visible ? "true" : undefined}
      className={`reveal ${variantClass[variant]} ${className}`}
      style={
        {
          "--reveal-delay": `${delayMs}ms`,
          "--reveal-y": `${y}px`,
          ...style,
        } as CSSProperties
      }
      {...rest}
    >
      {children}
    </div>
  );
}
