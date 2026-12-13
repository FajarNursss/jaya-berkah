# Toko Jaya Berkah — Website Company Profile

Website resmi **Toko Jaya Berkah**, agen & distributor gas LPG di **Jl. Raya Kamasan Banjaran, RT.3/RW.9, Kab. Bandung, Jawa Barat 40377**, yang melayani kebutuhan rumah tangga (B2C) maupun kemitraan usaha kuliner, warung pengecer, dan katering (B2B) di wilayah Banjaran, Soreang, Cangkuang, dan sekitarnya.

---

## Ringkasan Bisnis & Layanan

- **Alamat:** Jl. Raya Kamasan Banjaran, RT.3/RW.9, Kab. Bandung, Jawa Barat 40377
- **Jam Operasional:** Senin – Minggu, 06.00 – 21.00 WIB
- **Kontak WhatsApp Resmi:**
  - Admin 1 (Utama): `0812 1483 5745` (`+6281214835745`)
  - Admin 2 (Alternatif): `0821 3064 2732` (`+6282130642732`)
- **Produk Utama:**
  - **LPG 3 kg Subsidi (Tabung Melon)** — Rumah tangga pra-sejahtera & usaha mikro terdaftar (wajib KTP)
  - **Bright Gas 5.5 kg** — Rumah tangga modern dengan *Double Spindle Valve System*
  - **Bright Gas 12 kg** — Keluarga besar, katering, kafe, dan restoran

---

## Tech Stack

- **Framework:** Next.js 15 (`App Router`, `output: 'export'` Static Site Generation)
- **Language:** TypeScript (Strict Mode)
- **Styling:** Tailwind CSS v3 + `Plus Jakarta Sans` & `Inter` (`next/font/google`)
- **UI Primitives & Icons:** Radix UI (`@radix-ui/react-accordion`, `@radix-ui/react-dialog`), `lucide-react`
- **SEO & Local Discovery:** Metadata API (Open Graph, Twitter Card, Canonical URL), `robots.ts`, `sitemap.ts`, serta JSON-LD `LocalBusiness` (`GeoCoordinates`, `openingHoursSpecification`, `hasOfferCatalog`)

---

## Rute Halaman

- `/` — Beranda (Hero, Keunggulan Layanan, Katalog 3 Varian Produk, Kemitraan B2B, Pemilih Area Pengiriman & Peta Interaktif, FAQ)
- `/produk/` — Katalog lengkap dengan filter kategori (`Semua`, `Subsidi`, `Non-Subsidi`), tabel spesifikasi teknis, dan panduan Tukar Tabung (Refill) vs Beli Tabung Perdana
- `/tentang-kami/` — Profil depot dan SOP Pengecekan Keamanan 3 tahap (Segel Resmi SPPBE, Karet Seal & Katup, Uji Kebocoran Air Sabun)

---

## Struktur Proyek

```text
├── public/images/         # Aset WebP & PNG (hero, B2B, 3 produk, logo JB)
├── src/
│   ├── app/               # App Router pages, layout, loading skeletons, robots & sitemap
│   ├── components/        # Navbar, Footer, ProductCard, MapsFacade, FAQ, UI primitives
│   ├── data/              # Profil bisnis, kontak, area layanan, FAQ, dan katalog produk
│   └── lib/               # Helper URL WhatsApp, SITE_URL, dan utilitas className
├── .env.example           # Contoh environment variable untuk domain produksi
├── next.config.ts         # Konfigurasi static export (output: 'export', images.unoptimized)
└── tailwind.config.ts     # Token warna, tipografi, dan animasi UI
```

---

## Pengembangan Lokal

1. **Install dependensi:**
   ```bash
   npm install
   ```

2. **Siapkan environment variable (opsional untuk lokal):**
   Salin `.env.example` menjadi `.env.local` jika ingin menyesuaikan `NEXT_PUBLIC_SITE_URL`:
   ```bash
   cp .env.example .env.local
   ```

3. **Jalankan server pengembangan:**
   ```bash
   npm run dev
   ```
   Buka `http://localhost:3000` di browser.

4. **Pemeriksaan kualitas kode & build statis:**
   ```bash
   npm run lint
   npm run typecheck
   npm run build
   ```
   Hasil export statis akan dibuat di direktori `out/`.

---

## Deploy ke Cloudflare Pages via GitHub

1. Push repositori ini ke GitHub (pastikan `node_modules/`, `.next/`, dan `out/` tidak ikut ter-commit sesuai `.gitignore`).
2. Di dashboard **Cloudflare Pages**, pilih **Create a project → Connect to Git**, lalu pilih repositori GitHub Anda.
3. Gunakan pengaturan build berikut:
   - **Framework preset:** `Next.js (Static HTML Export)`
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
4. Tambahkan Environment Variable pada pengaturan project Cloudflare Pages:
   - `NEXT_PUBLIC_SITE_URL` = `https://tokojayaberkah.id` (atau domain custom / URL `.pages.dev` aktif Anda)
5. Klik **Save and Deploy**.
