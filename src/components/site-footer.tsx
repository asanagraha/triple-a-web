import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "@/components/icons";
import { Logo } from "@/components/logo";
import { services } from "@/data/services";
import { localePath, type Dictionary, type Locale } from "@/lib/i18n";

type SiteFooterProps = {
  locale: Locale;
  dictionary: Dictionary;
};

export function SiteFooter({ locale, dictionary }: SiteFooterProps) {
  const { nav, footer, common, services: serviceCopy } = dictionary;
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white">
      <div className="shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1fr]">
        <div>
          <Logo className="h-10 w-auto" />
          <p className="mt-5 max-w-xs text-sm leading-6 text-white/70">
            {footer.blurb}
          </p>
          <p className="mt-5 inline-flex border border-gold/40 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-soft">
            {dictionary.meta.officeBadge}
          </p>
        </div>

        <div>
          <h2 className="eyebrow-on-dark">{footer.explore}</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-white/75">
            <li>
              <Link
                href={localePath(locale, "/services")}
                className="transition-colors hover:text-white"
              >
                {nav.services}
              </Link>
            </li>
            <li>
              <Link
                href={localePath(locale, "/pt-pma")}
                className="transition-colors hover:text-white"
              >
                {nav.ptPma}
              </Link>
            </li>
            <li>
              <Link
                href={localePath(locale, "/immigration")}
                className="transition-colors hover:text-white"
              >
                {nav.immigration}
              </Link>
            </li>
            <li>
              <Link
                href={localePath(locale, "/tax-reporting")}
                className="transition-colors hover:text-white"
              >
                {nav.taxReporting}
              </Link>
            </li>
            <li>
              <Link
                href={localePath(locale, "/resolution")}
                className="transition-colors hover:text-white"
              >
                {nav.resolution}
              </Link>
            </li>
            <li>
              <Link
                href={localePath(locale, "/about")}
                className="transition-colors hover:text-white"
              >
                {nav.about}
              </Link>
            </li>
            <li>
              <Link
                href={localePath(locale, "/finder")}
                className="transition-colors hover:text-white"
              >
                {nav.finder}
              </Link>
            </li>
            <li>
              <Link
                href={localePath(locale, "/insights")}
                className="transition-colors hover:text-white"
              >
                {nav.insights}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="eyebrow-on-dark">{footer.services}</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-white/75">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  href={localePath(locale, `/services/${service.slug}`)}
                  className="transition-colors hover:text-white"
                >
                  {serviceCopy.detail[service.slug].name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="eyebrow-on-dark">{footer.contact}</h2>
          <ul className="mt-4 space-y-3 text-sm text-white/75">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              {footer.address}
            </li>
            <li className="flex items-start gap-2">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              {footer.hours}
            </li>
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              <a
                href={`mailto:${footer.email}`}
                className="underline decoration-gold underline-offset-4"
              >
                {footer.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              {footer.phone}
            </li>
          </ul>
          <Link
            href={localePath(locale, "/contact")}
            className="mt-5 inline-flex text-sm font-semibold text-gold-soft underline decoration-gold underline-offset-4"
          >
            {common.bookConsultation}
          </Link>
          <p className="mt-3">
            <Link
              href={localePath(locale, "/portal")}
              className="text-sm text-white/75 underline decoration-gold underline-offset-4 transition-colors hover:text-white"
            >
              {nav.portal}
            </Link>
          </p>
          <p className="mt-3">
            <Link
              href="/admin/login"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-white/60 underline decoration-gold underline-offset-4 transition-colors hover:text-white"
            >
              Admin login
            </Link>
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-3 py-6 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>{footer.rights.replace("{year}", String(year))}</p>
          <div className="flex items-center gap-5">
            <Link
              href={localePath(locale, "/privacy")}
              className="transition-colors hover:text-white"
            >
              {footer.privacy}
            </Link>
            <Link
              href={localePath(locale, "/terms")}
              className="transition-colors hover:text-white"
            >
              {footer.terms}
            </Link>
          </div>
        </div>
        <p className="shell pb-6 text-xs leading-5 text-white/65">
          {footer.disclaimer}
        </p>
      </div>
    </footer>
  );
}
