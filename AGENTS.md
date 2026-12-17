# AGENTS.md — TRIPLE A Website (Production-ready)

## Project
One-stop service website for TRIPLE A Legal & Corporate Advisory (Navigate • Protect • Resolve).
Users: foreigners, international investors, corporations, local businesses.
Stage: PRODUCTION with realistic dummy data. Not for public launch (see docs/launch.md).

## Read only what the task needs
| Task | File |
|---|---|
| Public pages, navigation, copy, SEO | docs/pages.md |
| Services, packages, prices | docs/services.md |
| Forms, portal, admin, upload, data | docs/features.md |
| Deploy, payments, real client data | docs/launch.md |
Do not read the original manual PDF; these files replace it.

## Stack
Next.js (App Router) + TypeScript (strict) + Tailwind CSS. No separate backend.
Data: Prisma + SQLite (keep models portable to PostgreSQL). Validation: Zod.
Use server components by default; client components only for interactivity.
Ask before adding any other dependency.

## Commands
Create these scripts at setup: `npm run dev`, `build`, `lint`, `typecheck`, `db:seed`.

## Structure
src/app/[locale]/   public pages and client portal
src/app/admin/      admin panel (English only)
src/components/     shared UI
src/content/        en.json, id.json (all public copy)
src/data/           services and packages
src/lib/            db, auth, format, validation
public/images/      logo and images

## Design
- Navy #0F2537: header, headings, primary buttons, footer.
- Gold #B59449: dividers, icons, highlights, secondary accents. Never small text on light backgrounds (low contrast).
- Background #F8FAFC / white.
- Headings: Playfair Display. Body: Inter. Load with next/font.
- Mobile-first (most visitors use phones). No horizontal scroll at 360px.
- Tone: professional, clear, premium, solution-oriented. Explain legal terms.

## Rules
- Languages: `/en` (default) and `/id`. Switcher always visible top-right. No hardcoded public copy. Write natural copy in both.
- Prices: USD only. Format only via `formatPrice()` in src/lib/format so currency can change in one place.
- Payments: OUT OF SCOPE. No gateway SDK, checkout, or invoices. CTAs lead to consultation.
- Any page reaches a service in max 3 clicks.
- Images: All images are production-ready. Logo: simple "TRIPLE A" SVG wordmark in navy/gold. Photos are sourced from free-license libraries.
- All content uses realistic dummy data with no "sample", "placeholder", "draft", or "pending legal review" labels.
- Contact information uses dummy data: email @example.com, phone numbers like +62 800 0000 0000.
- Secrets only in .env (commit .env.example). Never log personal data.

## Workflow
1. Work one item in TASKS.md at a time, in order.
2. Read only relevant files; search before opening large files.
3. Edit with small diffs; do not rewrite unchanged files.
4. Ask only when a decision is blocking; otherwise note the assumption in TASKS.md.
5. Keep replies short: what changed, how to check, open issues.

## Done means
`lint`, `typecheck`, and `build` pass; works in EN and ID, on mobile and desktop; TASKS.md updated.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
