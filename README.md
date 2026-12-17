# TRIPLE A Legal & Corporate Advisory — Website Prototype

One-stop legal and corporate advisory website for foreigners, international
investors, corporations, and local businesses in Indonesia.

**Prototype only.** Content, people, contact details, and prices are samples.
The site is `noindex`, does not take payments, and is not ready for public
launch. See `docs/launch.md` before deploying.

## Requirements

- Node.js 20.9 or newer
- npm

## Getting started

```bash
npm install
cp .env.example .env   # Copy and configure environment variables
npm run db:setup       # Generate Prisma client, push schema, seed data
npm run dev            # Start the development server
```

Open <http://localhost:3000>. The root URL redirects to `/en`; Indonesian
pages live under `/id`.

### Demo credentials

- Admin login: admin@example.com / ChangeMe123!
- Client portal: TA-DEMO-2026

### Akses Portal

**Portal Klien:**
- Akses melalui link di navigasi bar atau footer
- Gunakan kode akses: TA-DEMO-2026
- Portal klien tersedia dalam bahasa Inggris dan Indonesia

**Portal Admin:**
- Akses melalui link di footer: "Admin login"
- URL langsung: <http://localhost:3000/admin/login>
- Gunakan kredensial demo: admin@example.com / ChangeMe123!

### Configuration

- Set `NEXT_PUBLIC_SITE_URL` in .env for canonical links and sitemap
- Set `NEXT_PUBLIC_WHATSAPP_NUMBER` to enable the WhatsApp button (digits only)
- Set `DATABASE_URL` to use a different database (defaults to SQLite)
- Set `SESSION_SECRET` and `DOCUMENT_STORAGE_DIR` as needed

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm start` | Run the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript without emitting files |
| `npm run db:seed` | Seed database with demo data |
| `npm run db:setup` | Generate, push, and seed (complete setup) |
| `npm run admin:hash` | Hash a password for admin login |

## Structure

```text
src/app/[locale]/       Public pages (English and Indonesian)
src/app/admin/          Admin panel (English only)
src/components/         Shared UI and client components
src/content/            en.json and id.json — all public copy
src/data/               Service, package, and insight data
src/lib/                i18n, SEO, formatting, shared styles, auth, validation
public/images/          Placeholder logo and images (see CREDITS.md)
docs/                   Pages, services, features, and launch notes
prisma/                 Schema and seed data for SQLite
```

## Languages and routing

- Locales: `en` (default) and `id`.
- The root layout lives in `src/app/[locale]/layout.tsx`; `/` redirects to
  `/en` in `next.config.ts`.
- Public copy belongs in `src/content/en.json` and `src/content/id.json`.
  Keep both files structurally identical.
- Service prices live in `src/data/services.ts` and are formatted only with
  `formatPrice()` in `src/lib/format.ts`.

## Phase status

Phase 1 (public site) is complete. Phase 2 features (database, Service Finder,
booking, admin, client portal, uploads) are complete. Phase 3 QA passed. The
prototype is ready for review and testing. `TASKS.md` tracks the work and the
assumptions made in each phase.

## Summary of Phase 2 implementation

- **Database:** Prisma SQLite models with full CRUD for inquiries, clients, cases,
  documents, and articles. Seed data includes demo client and articles.
- **Service Finder:** 3-step wizard that recommends services based on profile/need.
- **Booking:** Form with honeypot and rate-limiting, saves to admin panel.
- **WhatsApp:** Floating button with prefilled message in current language.
- **Admin Panel:** English-only CRUD for inquiries, clients, articles, and access codes.
- **Client Portal:** Login with access code, shows dashboard with status timeline.
- **Document Upload:** PDF/JPG/PNG with server-side validation, downloads through authorized routes.

## Notes for the next phase

- Phase 1 and 2 are complete. The prototype includes database, finder, booking,
  admin panel, client portal, and document uploads.
- Booking form, WhatsApp button, and admin login are fully functional.
- Privacy and Terms are drafts marked **pending legal review**.
- Contact details, founder profiles, and testimonials are placeholders.
- Images are generated placeholders; replace them and update
  `public/images/CREDITS.md`.
- Demo admin credentials: admin@example.com / ChangeMe123!
- Demo portal code: TA-DEMO-2026
- WhatsApp button shows a dummy number; configure in .env
- Payments remain out of scope until a later phase.
