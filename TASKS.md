# TASKS
## Phase 1 — Public site
- [x] Setup project, scripts, design tokens, fonts
- [x] i18n (/en, /id), header, footer, language switcher
- [x] Home
- [x] Services directory + service pages
- [x] PT PMA, Immigration, Assistance & Resolution pages
- [x] About, Contact, Privacy, Terms, Insights
## Phase 2 — Features
- [x] Database models + seed data
- [x] Service Finder
- [x] Consultation booking + WhatsApp button
- [x] Admin panel
- [x] Client portal (simple)
- [x] Document upload (dummy files only)
## Phase 3 — QA
- [x] Mobile/desktop check, forms, SEO, copy review
## Phase 3.5 — Polish & motion
- [x] GSAP scroll reveals (0.55s, cubic-bezier(0.22,1,0.36,1)) on landing sections
- [x] Scroll-linked process progress line (desktop horizontal, mobile vertical)
- [x] Editorial line-art illustrations (scales, contract, pillars, map) with draw-in
- [x] Thin icon system across nav, cards, buttons (hover micro-interactions)
- [x] Client portal dashboard: tabs, history, documents, accessible drawer
- [x] Admin schedule & file-status workspace with tabs, row hover, detail drawer
- [x] Realistic demo data in EN/ID copy (testimonials, founders, contact, privacy, terms)
- [x] All prototype/placeholder labels removed from public UI
- [x] Enhanced about page with team cards and editorial illustrations
- [x] Redesigned landing page with two-column hero and improved testimonials
- [x] Smooth mobile menu animation with cubic-bezier easing
- [x] Improved ServiceCard hover effects with smoother transitions
- [x] Enhanced contact page with map illustration and scroll reveals
- [x] Updated legal document pages with scroll reveals
- [x] Enhanced insights page with improved layout and animations
## Phase 3.6 — Brand, content & localization update
- [x] Circular logo mark in header/footer and circular favicon (`icon.png`)
- [x] Hero background replaced (renamed to `hero-office.jpg` to bust image caches)
- [x] Article cover image upload in admin, shown on insights list and detail
- [x] Google Maps embed in the contact "Visit the office" panel
- [x] Russian locale (`/ru`): full dictionary, fonts, dates, hreflang, sitemap
  - Articles have EN/ID copy only; `/ru/insights` falls back to the English text
## Phase 3.7 — Revision pass
- [x] Language switcher is a flag dropdown (EN/ID/RU) to free up navbar space
- [x] Removed the generic "general information" note from article detail pages
- [x] About: stats count up on scroll; scales illustration sways gently
- [x] Brand renamed to TRIPLE-A; email and Bali office address updated everywhere
- [x] About: founding team replaced with Akira, Alit, Agus as confidential profiles
## Later (do not build yet)
- [ ] Payments: PayPal, Xendit, DOKU, SWIFT/Wise, invoices

## Assumptions / open questions

Phase 1 decisions (chosen as the simplest workable option):

1. **Stack versions.** Next.js 16.5.1 (App Router, Turbopack), TypeScript strict,
   Tailwind CSS 4, ESLint 10, created with `create-next-app` in a temporary
   subfolder and moved to the repository root. No extra runtime dependencies.
2. **Locale routing.** `src/app/[locale]/layout.tsx` is the root layout.
   `/` redirects to `/en` in `next.config.ts`; there is no middleware.
   Because the root layout is under a dynamic segment, the experimental
   `globalNotFound` flag is enabled for a styled, bilingual 404.
3. **Content and data.** All public copy lives in `src/content/en.json` and
   `src/content/id.json` with identical structure. Slugs, categories, sample
   prices, and relations live in `src/data/services.ts`; the PT PMA package
   references a service so the price is stored once. Articles are static
   placeholders in `src/data/insights.ts` until the admin panel exists.
4. **Database.** `npm run db:seed` currently runs a placeholder script. Prisma,
   SQLite models, and real seed data remain Phase 2 work.
5. **Contact and WhatsApp.** The contact page lists placeholder channels and an
   email link. The booking form, WhatsApp floating button, and chat number are
   deferred to Phase 2 as listed in this file.
6. **Placeholders.** Founder profiles, contact details, office address, map,
   and testimonials are clearly marked placeholders. Privacy and Terms are
   drafts marked "pending legal review". No credentials or client outcomes
   are invented.
7. **Pricing.** All figures are round sample USD starting points, labelled as
   samples, and formatted only through `formatPrice()` in `src/lib/format.ts`.
   No payment, checkout, or invoicing code exists.
8. **Images.** `public/images/hero.jpg`, `about.jpg`, and `logo.svg` are
   generated placeholders; see `public/images/CREDITS.md`.
9. **SEO.** Per-locale metadata, canonical links, and hreflang are implemented;
   sitemap and robots routes exist. The whole prototype is `noindex`.
   `NEXT_PUBLIC_SITE_URL` defaults to `http://localhost:3000`.

Polish pass (Phase 3.5): prototype labels and notices were replaced with
realistic fictional demo data (testimonials, founders, addresses, timelines,
schedule and file records). Names, quotes, and figures are illustrative only;
the site stays `noindex` until real firm details are supplied.
