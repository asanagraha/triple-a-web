"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type MouseEvent } from "react";
import {
  ChevronRight,
  CloseIcon,
  MenuIcon,
} from "@/components/icons";
import { LanguageSwitcher } from "@/components/language-switcher";
import { Logo } from "@/components/logo";
import { localePath, type Dictionary, type Locale } from "@/lib/i18n";
import { buttonGoldSmall } from "@/lib/styles";

type SiteHeaderProps = {
  locale: Locale;
  nav: Dictionary["nav"];
};

const navItems = [
  { key: "services", href: "/services" },
  { key: "ptPma", href: "/pt-pma" },
  { key: "immigration", href: "/immigration" },
  { key: "taxReporting", href: "/tax-reporting" },
  { key: "resolution", href: "/resolution" },
  { key: "about", href: "/about" },
  { key: "insights", href: "/insights" },
  { key: "contact", href: "/contact" },
  { key: "portal", href: "/portal" },
] as const;

export function SiteHeader({ locale, nav }: SiteHeaderProps) {
  const pathname = usePathname() ?? localePath(locale);
  const [open, setOpen] = useState(false);

  function isActive(href: string) {
    const target = localePath(locale, href);
    return pathname === target || pathname.startsWith(`${target}/`);
  }

  function handleClickCapture(event: MouseEvent<HTMLElement>) {
    if (open && (event.target as HTMLElement).closest("a")) {
      setOpen(false);
    }
  }

  return (
    <header
      className="sticky top-0 z-50 bg-navy text-white"
      onClickCapture={handleClickCapture}
    >
      <div className="h-[3px] bg-gold" />
      <div className="shell flex h-16 items-center justify-between gap-4 lg:h-20">
        <Link
          href={localePath(locale)}
          className="shrink-0"
        >
          <span className="sr-only">TRIPLE-A Legal &amp; Corporate Advisory</span>
          <Logo className="h-9 w-auto sm:h-10" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-4 xl:gap-5 lg:flex">
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.key}
                href={localePath(locale, item.href)}
                aria-current={active ? "page" : undefined}
                className={`group relative inline-block whitespace-nowrap py-2 text-[13px] font-medium transition-colors xl:text-sm ${
                  active
                    ? "text-gold"
                    : "text-white/70 hover:text-white"
                }`}
              >
                {nav[item.key]}
                <span
                  className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gold transition-opacity duration-300 ${
                    active ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher
            locale={locale}
            label={nav.language}
            pathname={pathname}
          />
          <div className="hidden xl:block">
            <Link
              href={localePath(locale, "/contact")}
              className={buttonGoldSmall}
            >
              {nav.book}
            </Link>
          </div>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? nav.close : nav.menu}
            className="inline-flex h-10 w-10 items-center justify-center border border-white/25 text-white transition-[background-color,border-color,transform] duration-300 hover:border-gold/70 hover:bg-white/10 active:scale-95 lg:hidden"
          >
            <span
              className="relative block h-5 w-5"
              aria-hidden="true"
            >
              <MenuIcon
                className={`absolute inset-0 h-5 w-5 transition-[opacity,transform,cubic-bezier(0.22,1,0.36,1)] duration-300 ${
                  open ? "rotate-90 scale-75 opacity-0" : "rotate-0 scale-100 opacity-100"
                }`}
              />
              <CloseIcon
                className={`absolute inset-0 h-5 w-5 transition-[opacity,transform,cubic-bezier(0.22,1,0.36,1)] duration-300 ${
                  open ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-75 opacity-0"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        data-open={open ? "true" : "false"}
        aria-hidden={!open}
        inert={!open}
        className="mobile-menu absolute inset-x-0 top-full max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-white/10 bg-navy shadow-[0_24px_40px_-20px_rgba(0,0,0,0.6)] lg:hidden"
      >
        <nav aria-label="Mobile" className="shell flex flex-col py-3">
          {navItems.map((item, index) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.key}
                href={localePath(locale, item.href)}
                aria-current={active ? "page" : undefined}
                style={{ transitionDelay: open ? `${60 + index * 28}ms` : "0ms" }}
                className={`mobile-menu-link group relative flex items-center justify-between border-b border-white/10 py-4 px-4 text-sm font-medium transition-colors ${
                  active ? "text-gold" : "text-white/80 hover:text-white"
                }`}
              >
                <span>{nav[item.key]}</span>
                <ChevronRight className="h-4 w-4 text-white/40 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-gold" />
              </Link>
            );
          })}
          <Link
            href={localePath(locale, "/contact")}
            style={{
              transitionDelay: open ? `${60 + navItems.length * 28}ms` : "0ms",
            }}
            className={`${buttonGoldSmall} mobile-menu-link mt-4 w-full`}
          >
            {nav.book}
          </Link>
        </nav>
      </div>
    </header>
  );
}
