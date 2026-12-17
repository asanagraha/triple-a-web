# Panduan Deploy Uji Coba (GitHub Private + Vercel + Neon PostgreSQL)

## 1. Push ke GitHub (Repositori Privat)
1. Buat repositori **Private** baru di GitHub (tanpa README/.gitignore karena sudah ada di proyek ini).
2. Jalankan perintah berikut di terminal proyek:
   ```bash
   git remote add origin https://github.com/<username>/<nama-repo>.git
   git push -u origin main
   ```

## 2. Setup Vercel & Database Neon (PostgreSQL)
1. Buka [Vercel](https://vercel.com), klik **Add New → Project**, lalu pilih repositori GitHub privat Anda.
2. Sebelum atau sesudah deploy pertama, buka tab **Storage** di proyek Vercel Anda → **Create Database** → pilih **Neon (Serverless Postgres)**.
3. Hubungkan database Neon ke proyek Vercel; Vercel akan otomatis mengisi `DATABASE_URL` dan `DATABASE_URL_UNPOOLED` (atau `POSTGRES_PRISMA_URL` — pastikan namanya `DATABASE_URL` dan `DATABASE_URL_UNPOOLED`).

## 3. Environment Variables di Vercel
Buka **Settings → Environment Variables** di proyek Vercel dan pastikan variabel berikut terisi:
- `DATABASE_URL` — connection string pooled dari Neon.
- `DATABASE_URL_UNPOOLED` — connection string direct (non-pooled) dari Neon.
- `SESSION_SECRET` — string acak 32-byte base64 (`node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"`).
- `ADMIN_EMAIL` — `triplealegalandcorporate@gmail.com`
- `ADMIN_PASSWORD_HASH` — hash `scrypt:...` untuk password admin Anda (generate dengan `npm run admin:hash -- "password"`).
- `NEXT_PUBLIC_SITE_URL` — URL domain Vercel Anda (mis. `https://triple-a-web.vercel.app`).
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — (opsional) nomor WhatsApp format internasional tanpa `+` (mis. `6281234567890`).

Setelah mengubah Environment Variables, lakukan **Redeploy** di Vercel.

## 4. Inisialisasi Schema & Seed 4 Klien ke Neon
Jalankan dari komputer lokal dengan mengarah ke database Neon (isi `DATABASE_URL` dan `DATABASE_URL_UNPOOLED` dari dashboard Neon/Vercel di `.env` atau shell):
```bash
npx prisma db push
npm run db:seed
```
Perintah `db:seed` akan membersihkan data klien lama, mengisi **4 data klien awal**, artikel, dan dokumen contoh ke database PostgreSQL.
Kode akses portal klien demo: `TA-DEMO-2026`.
