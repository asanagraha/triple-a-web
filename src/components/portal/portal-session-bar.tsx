"use client";

import { useEffect, useRef, useState } from "react";
import { Clock } from "@/components/icons";
import { logoutClient } from "@/app/[locale]/portal/actions";

const IDLE_TIMEOUT_SECONDS = 15 * 60;

type PortalSessionBarProps = {
  locale: string;
  signOutLabel: string;
  autoSignOutLabel: string;
};

function formatCountdown(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function PortalSessionBar({
  locale,
  signOutLabel,
  autoSignOutLabel,
}: PortalSessionBarProps) {
  const [remaining, setRemaining] = useState(IDLE_TIMEOUT_SECONDS);
  const formRef = useRef<HTMLFormElement>(null);
  const lastActivityRef = useRef(0);

  useEffect(() => {
    lastActivityRef.current = Date.now();

    const resetActivity = () => {
      lastActivityRef.current = Date.now();
    };

    const events = [
      "mousemove",
      "keydown",
      "scroll",
      "touchstart",
      "click",
    ] as const;
    for (const event of events) {
      window.addEventListener(event, resetActivity, { passive: true });
    }

    const interval = window.setInterval(() => {
      const elapsed = Math.floor((Date.now() - lastActivityRef.current) / 1000);
      const next = Math.max(0, IDLE_TIMEOUT_SECONDS - elapsed);
      setRemaining(next);
      if (next === 0) {
        window.clearInterval(interval);
        formRef.current?.requestSubmit();
      }
    }, 1000);

    return () => {
      window.clearInterval(interval);
      for (const event of events) {
        window.removeEventListener(event, resetActivity);
      }
    };
  }, []);

  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border border-navy/10 bg-white px-4 py-3 text-xs text-navy/75">
      <div className="flex items-center gap-2">
        <Clock className="h-4 w-4 text-gold" />
        <span>
          {autoSignOutLabel}{" "}
          <span className="font-mono font-semibold text-navy">
            {formatCountdown(remaining)}
          </span>
        </span>
      </div>
      <form ref={formRef} action={logoutClient}>
        <input type="hidden" name="locale" value={locale} />
        <button
          type="submit"
          className="border border-navy/20 bg-mist px-3 py-1.5 text-xs font-semibold text-navy transition-colors hover:border-gold hover:bg-navy hover:text-white"
        >
          {signOutLabel}
        </button>
      </form>
    </div>
  );
}
