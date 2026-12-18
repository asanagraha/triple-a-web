"use client";

import { usePathname } from "next/navigation";
import type { Dictionary } from "@/lib/i18n";

type WhatsAppButtonProps = {
  copy: Dictionary["whatsapp"];
  serviceNames?: Record<string, string>;
};

function resolveContextualMessage(
  pathname: string,
  copy: Dictionary["whatsapp"],
  serviceNames: Record<string, string>,
): string {
  const route = pathname.replace(/^\/(en|id|ru)(?=\/|$)/, "") || "/";

  if (route === "/pt-pma" || route === "/services/pt-pma-package") {
    return copy.routes.ptPma;
  }
  if (route === "/immigration" || route === "/services/immigration") {
    return copy.routes.immigration;
  }
  if (
    route === "/tax-reporting" ||
    route === "/services/tax-advisory" ||
    route === "/services/corporate-reporting"
  ) {
    return copy.routes.taxReporting;
  }
  if (route === "/resolution" || route === "/services/dispute-resolution") {
    return copy.routes.resolution;
  }
  if (route.startsWith("/finder")) {
    return copy.routes.finder;
  }
  if (route.startsWith("/portal")) {
    return copy.routes.portal;
  }
  if (route.startsWith("/services/")) {
    const slug = route.slice("/services/".length).split("/")[0];
    const serviceName = slug ? serviceNames[slug] : undefined;
    if (serviceName) {
      return copy.routes.service.replace("{service}", serviceName);
    }
  }

  return copy.message;
}

export function WhatsAppButton({
  copy,
  serviceNames = {},
}: WhatsAppButtonProps) {
  const pathname = usePathname() ?? "";
  const number = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(
    /\D/g,
    "",
  );

  if (!number) return null;

  const message = resolveContextualMessage(pathname, copy, serviceNames);
  const href = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={copy.label}
      title={copy.label}
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full border border-gold/60 bg-navy text-gold shadow-lg transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-7 w-7"
        fill="currentColor"
      >
        <path d="M12.04 2a9.9 9.9 0 0 0-8.4 15.13L2.3 21.7l4.7-1.23A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 1 1-4.13 15.06l-.3-.18-2.79.73.75-2.72-.19-.31A8.1 8.1 0 0 1 12.04 3.8Zm-3.1 3.6c-.2 0-.52.07-.8.37-.27.3-1.04 1.01-1.04 2.46s1.06 2.86 1.2 3.06c.16.2 2.05 3.13 4.97 4.39.7.3 1.24.48 1.66.61.7.22 1.34.19 1.85.12.56-.08 1.72-.7 1.97-1.38.24-.68.24-1.26.17-1.38-.07-.12-.27-.2-.56-.34-.3-.15-1.72-.85-1.99-.95-.27-.1-.46-.15-.66.15-.2.3-.76.95-.93 1.14-.17.2-.35.22-.64.08-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.74-1.64-2.03-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.53.15-.17.2-.3.3-.5.1-.19.05-.36-.02-.5-.08-.15-.66-1.58-.9-2.16-.24-.57-.48-.49-.66-.5h-.56Z" />
      </svg>
    </a>
  );
}
