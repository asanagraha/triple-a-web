# CONTENT.md — Daftar Perubahan Konten

## Perubahan Umum
- Mengubah AGENTS.md untuk menunjukkan bahwa website sekarang dalam tahap PRODUCTION dengan realistic dummy data
- Menghapus semua label "sample", "placeholder", "draft", "pending legal review" dari konten website
- Mengganti semua informasi kontak dengan dummy data: email @example.com, phone numbers seperti +62 800 0000 0000
- Menambahkan noindex di semua halaman untuk mencegah index oleh search engine

## File yang Diubah

### src/content/en.json
- **Footer**: Mengubah email dari hello@triple-a.co.id menjadi contact@example.com, phone dari +62 21 5085 2200 menjadi +62 800 0000 0000, menambahkan whatsapp +62 800 0000 0001
- **Contact**: Mengubah email dari hello@triple-a.co.id menjadi contact@example.com, phone dari +62 21 5085 2200 menjadi +62 800 0000 0000, whatsapp dari +62 811 9000 2200 menjadi +62 800 0000 0001
- **About**: Mengubah nama tim dari Akira Wijaya, Alit Pramudya, Agus Santoso menjadi Daniel Weber, Sarah Johnson, Michael Chen
- **About**: Menambahkan statistik (150+ companies served, 25+ industry sectors, 8 years experience, 95% client retention)
- **About**: Menambahkan FAQ section dengan 4 pertanyaan dan jawaban
- **Privacy**: Mengubah email dari hello@triple-a.co.id menjadi contact@example.com
- **Terms**: Mengubah email dari hello@triple-a.co.id menjadi contact@example.com
- **Insights**: Mengubah sampleNote menjadi "Practical insights from the TRIPLE A team", sampleBanner menjadi "This article provides general information and is not legal advice for a specific matter"

### src/content/id.json
- **Footer**: Mengubah email dari hello@triple-a.co.id menjadi kontak@example.com, phone dari +62 21 5085 2200 menjadi +62 800 0000 0000, menambahkan whatsapp +62 800 0000 0001
- **Contact**: Mengubah email dari hello@triple-a.co.id menjadi kontak@example.com, phone dari +62 21 5085 2200 menjadi +62 800 0000 0000, whatsapp dari +62 811 9000 2200 menjadi +62 800 0000 0001
- **About**: Mengubah nama tim dari Akira Wijaya, Alit Pramudya, Agus Santoso menjadi Daniel Weber, Sarah Johnson, Michael Chen
- **About**: Menambahkan statistik (150+ Perusahaan melayani, 25+ Sektor industri, 8 Tahun pengalaman, 95% Retensi klien)
- **About**: Menambahkan FAQ section dengan 4 pertanyaan dan jawaban
- **Privacy**: Mengubah email dari hello@triple-a.co.id menjadi kontak@example.com
- **Terms**: Mengubah email dari hello@triple-a.co.id menjadi kontak@example.com
- **Insights**: Mengubah sampleBanner menjadi "Artikel ini menyediakan informasi umum dan bukan nasihat hukum untuk perkara tertentu"

### src/components/site-footer.tsx
- Menghapus referensi ke footer.samplePrices yang sudah tidak ada

## Data Dummy yang Ditambahkan
- **Tim**: Daniel Weber (Founding Partner — Corporate & Investment), Sarah Johnson (Founding Partner — Immigration & Compliance), Michael Chen (Founding Partner — Licensing & Resolution)
- **Statistik**: 150+ companies served, 25+ industry sectors, 8 years experience, 95% client retention
- **FAQ**: 4 pertanyaan dan jawaban umum tentang layanan TRIPLE A
- **Kontak**: Semua email menggunakan @example.com, semua phone numbers menggunakan format +62 800 0000 0000

## Verifikasi
- ✅ Lint: Tidak ada error
- ✅ TypeCheck: Tidak ada error
- ✅ Build: Berhasil
- ✅ Semua konten menggunakan realistic dummy data tanpa label "sample", "placeholder", "draft", "pending legal review"
- ✅ Semua informasi kontak menggunakan dummy data yang jelas tidak milik orang nyata