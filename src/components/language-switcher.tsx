"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "@/components/icons";
import { locales, type Locale } from "@/lib/i18n";

type LanguageSwitcherProps = {
  locale: Locale;
  label: string;
  pathname: string;
  onNavigate?: () => void;
};

const languageNames: Record<Locale, string> = {
  en: "English",
  id: "Bahasa Indonesia",
  ru: "Русский",
};

const languageCodes: Record<Locale, string> = {
  en: "EN",
  id: "ID",
  ru: "RU",
};

function buildLocalizedPath(pathname: string, target: Locale): string {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length === 0) return `/${target}`;

  const knownLocale = locales.find((item) => item === parts[0]);
  if (!knownLocale) return `/${target}`;

  const rest = parts.slice(1).join("/");
  return rest ? `/${target}/${rest}` : `/${target}`;
}

function Flag({ locale }: { locale: Locale }) {
  return (
    <span className="block h-3.5 w-[1.375rem] shrink-0 overflow-hidden rounded-[2px] ring-1 ring-white/25">
      <svg
        viewBox="0 0 24 16"
        aria-hidden="true"
        focusable="false"
        className="h-full w-full"
      >
        {locale === "id" ? (
          <>
            <rect width="24" height="8" fill="#CE1126" />
            <rect y="8" width="24" height="8" fill="#FFFFFF" />
          </>
        ) : locale === "ru" ? (
          <>
            <rect width="24" height="16" fill="#FFFFFF" />
            <rect y="5.34" width="24" height="5.33" fill="#0039A6" />
            <rect y="10.67" width="24" height="5.33" fill="#D52B1E" />
          </>
        ) : (
          <>
            <rect width="24" height="16" fill="#012169" />
            <path d="M0 0L24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="3.2" />
            <path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.6" />
            <path d="M12 0V16M0 8H24" stroke="#FFFFFF" strokeWidth="5" />
            <path d="M12 0V16M0 8H24" stroke="#C8102E" strokeWidth="3" />
          </>
        )}
      </svg>
    </span>
  );
}

export function LanguageSwitcher({
  locale,
  label,
  pathname,
  onNavigate,
}: LanguageSwitcherProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node | null;
      if (target && !containerRef.current?.contains(target)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  function selectLanguage() {
    setOpen(false);
    onNavigate?.();
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="language-menu"
        aria-label={`${label}: ${languageNames[locale]}`}
        className="inline-flex h-9 items-center gap-2 border border-white/20 bg-white/[0.04] pl-2 pr-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80 transition-colors duration-200 hover:border-gold/60 hover:text-white"
      >
        <Flag locale={locale} />
        <span>{languageCodes[locale]}</span>
        <ChevronDown
          className={`h-3 w-3 text-white/50 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        id="language-menu"
        role="menu"
        aria-label={label}
        aria-hidden={!open}
        inert={!open}
        className={`absolute right-0 top-full z-[60] mt-2 w-56 origin-top-right border border-white/15 bg-navy shadow-[0_24px_40px_-20px_rgba(0,0,0,0.7)] transition-[opacity,transform] duration-200 ${
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-1 opacity-0"
        }`}
      >
        {locales.map((item) => (
          <Link
            key={item}
            href={buildLocalizedPath(pathname, item)}
            hrefLang={item}
            lang={item}
            role="menuitem"
            onClick={selectLanguage}
            aria-current={item === locale ? "page" : undefined}
            className={`flex items-center gap-3 border-b border-white/10 px-3 py-2.5 text-sm last:border-b-0 transition-colors ${
              item === locale
                ? "bg-white/[0.06] text-gold-soft"
                : "text-white/75 hover:bg-white/[0.04] hover:text-white"
            }`}
          >
            <Flag locale={item} />
            <span className="flex-1">{languageNames[item]}</span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/35">
              {languageCodes[item]}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
