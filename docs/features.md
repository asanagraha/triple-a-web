# Features (keep simple)

## Service Finder
3 steps: profile (foreigner / investor / local business / corporation) → need → recommended services, process steps, CTA. Rule-based, no AI.

## Booking and WhatsApp
Form: name, email, phone, service, preferred date/time, message. Save to DB, show in admin. No external calendar or email yet.
Spam protection: honeypot + rate limit.
Floating WhatsApp button (wa.me) with a prefilled message naming the current page, in the current language. Number from env.

## Client portal
Login with access code created in admin (random, stored hashed, rate limited, revocable).
Shows only that client's: service, status timeline, documents, renewal date.
Status: Document Verification → Notary Process → Approval → Completed.

## Admin panel
Single admin login (credentials from env; password hashed; httpOnly session).
CRUD: inquiries/bookings, clients + access codes + status + renewal date, articles (EN/ID).
Dashboard highlights renewals due within 60 days. Plain tables and forms.

## Document upload (prototype)
PDF/JPG/PNG, max 5 MB, check file type server-side, random filenames, store outside public/.
Download only through an authorised route. Show a confidentiality notice and
"Prototype: do not upload real documents".

## Models
Inquiry, Client, Case (status, renewalDate), Document, Article.
Seed dummy data only.

## Every protected route and action
Check authorisation on the server; validate all input with Zod.
