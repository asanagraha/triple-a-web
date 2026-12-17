"use client";

import { useEffect, useRef, type HTMLAttributes } from "react";
import gsap from "gsap";

type FloatProps = HTMLAttributes<HTMLDivElement> & {
  amplitude?: number;
  duration?: number;
  repeat?: number;
};

export function Float({
  amplitude = 10,
  duration = 6,
  repeat = -1,
  ...rest
}: FloatProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const tween = gsap.to(el, {
      y: amplitude,
      duration,
      ease: "sine.inOut",
      repeat,
      yoyo: repeat === -1,
    });

    return () => {
      tween.kill();
    };
  }, [amplitude, duration, repeat]);

  return <div ref={ref} {...rest} />;
}
