# PRODUCT REQUIREMENTS DOCUMENT (PRD)
**Project Name:** Website Company Profile — Toko Jaya Berkah (Agen & Distributor Gas LPG)
**Version:** 1.0 (MVP)
**Target Deployment:** Static Site Generation (SSG) via Cloudflare Pages / Netlify

---

## 1. Business Profile & Context
* **Nama Bisnis:** Toko Jaya Berkah
* **Lokasi / Alamat:** Jl. Raya Banjaran - Soreang (Pertigaan Nagrak - Cangkuang), Kabupaten Bandung, Jawa Barat
* **Kontak WhatsApp Resmi:**
  * Admin 1 (Utama): `0821 3064 8760` (`https://wa.me/6282130648760`)
  * Admin 2 (Alternatif): `0812 2271 7159` (`https://wa.me/6281222717159`)
* **Jam Operasional:** Senin – Minggu, 07.00 – 20.00 WIB
* **Target Pasar:**
  * **B2C:** Rumah tangga di area Banjaran, Soreang, Cangkuang, dan sekitarnya.
  * **B2B / Kemitraan:** Warung pengecer, restoran, kafe, katering, laundry, dan industri skala kecil-menengah.

---

## 2. Technical Stack & Architecture
Untuk mencapai skor Google Lighthouse **95–100** (Performance, Accessibility, Best Practices, SEO):
* **Framework:** Next.js 15+ (App Router) dengan mode `output: 'export'` (SSG) atau hybrid static agar *zero cold start* di CDN.
* **Language:** TypeScript (Strict Mode).
* **Styling:** Tailwind CSS v3/v4.
* **UI Primitives:** Radix UI / Shadcn UI (wajib untuk komponen interaktif seperti Accordion FAQ, Mobile Drawer, Dialog agar lolos standar WAI-ARIA).
* **Icons:** `lucide-react`.
* **Fonts:** `next/font/google` (`Plus Jakarta Sans` untuk heading & `Inter` untuk body text).

---

## 3. Sitemap & Functional Requirements

### A. `/` (Beranda / Landing Page)
1. **Sticky Navigation Bar:**
   * Logo Horizontal **JB Toko Jaya Berkah** (Opsi 1) di kiri.
   * Menu: `Beranda`, `Produk`, `Kemitraan B2B`, `Tentang Kami`, `Kontak`.
   * CTA Button: `Pesan via WhatsApp` (Desktop).
   * Mobile: Hamburger menu membuka *Slide-over Drawer* yang *accessible*.
2. **Hero Section (Above the Fold):**
   * Badge: `Distribusi Gas LPG Resmi • Banjaran – Soreang`
   * H1: `Suplai Gas LPG Resmi dengan Timbangan Akurat & Pengiriman Tepat Waktu.`
   * Sub-headline: Melayani kebutuhan rumah tangga, warung pengecer, hingga kontrak pasokan rutin untuk restoran dan usaha Anda di area Banjaran, Soreang, dan Cangkuang.
   * Primary CTA: `Pesan Sekarang (WhatsApp)`
   * Secondary CTA: `Ajukan Kontrak B2B`
   * Visual: Gambar armada truk/pickup pengiriman & tumpukan tabung gas bersegel (`/images/hero-armada.webp`).
3. **Trust & Value Bar (4 Kolom):**
   * `100% Segel Resmi` — Jaminan isi penuh langsung dari SPPBE.
   * `Pengiriman Cepat` — Armada siap antar untuk area Banjaran, Soreang & Cangkuang.
   * `Kemitraan B2B` — Mendukung suplai rutin dan harga grosir untuk warung & kuliner.
   * `Standar Keamanan K3` — Pengecekan fisik & katup sebelum tabung diserahkan.
4. **Katalog Produk Utama (Product Grid):**
   * Menampilkan 4 varian utama dengan pembeda warna akurat sesuai tabung fisik:
     1. **Bright Gas 5.5 kg** (Aksen Pink `#DF1683`) — Rumah tangga modern, *Double Spindle Valve System*.
     2. **Bright Gas 12 kg** (Aksen Pink `#DF1683`) — Dapur keluarga besar & usaha kuliner.
     3. **LPG 12 kg / 50 kg** (Aksen Biru `#0072CE`) — Kebutuhan komersial, restoran, dan industri.
     4. **LPG 3 kg Subsidi** (Aksen Hijau Melon `#78BE20` / `#3F7D10`) — Khusus rumah tangga pra-sejahtera & usaha mikro terdaftar (wajib KTP sesuai aturan pemerintah).
   * Setiap kartu memiliki tombol `Pesan / Tanya Harga` yang mengarah ke WhatsApp dengan *pre-filled text* spesifik nama produk.
5. **Section Kemitraan B2B (Dark Navy Banner):**
   * Penawaran khusus restoran, kafe, katering, dan warung pengecer (jadwal antar rutin, prioritas *urgent delivery*, skema tabung cadangan).
   * CTA: `Konsultasi Suplai Usaha`.
6. **Area Jangkauan & Lokasi Gudang:**
   * Daftar area layanan (Banjaran, Soreang, Cangkuang, Nagrak, dan sekitarnya).
   * Alamat lengkap & Jam Operasional.
   * Google Maps Embed menggunakan *lazy loading* (`loading="lazy"`) atau *Facade Pattern* (gambar statis peta yang baru memuat iframe saat diklik agar performa Lighthouse tidak turun).
7. **FAQ Section (Accordion):**
   * Minimal 4 pertanyaan umum (beli tabung perdana vs tukar tabung, garansi segel/bocor, minimal order gratis ongkir, syarat beli LPG 3 kg).
8. **Footer & Adaptive Mobile CTA:**
   * Footer 3 kolom (Logo versi putih + alamat, Navigasi Cepat, Kontak 2 nomor WA).
   * **Desktop:** Floating WhatsApp Button di kanan bawah.
   * **Mobile (`< 768px`):** Sticky Bottom Bar berisi 2 tombol cepat (`WhatsApp` & `Rute Maps`) agar mudah dijangkau ibu jari (*thumb-friendly*).

### B. `/produk` (Halaman Katalog Lengkap)
* Filter kategori (Semua, Non-Subsidi, Subsidi, Industri).
* Tabel/kartu spesifikasi teknis (Berat kosong, berat isi, dimensi, tipe katup).
* Penjelasan skema **Tukar Tabung (Refill)** vs **Beli Tabung Perdana**.

### C. `/tentang-kami` (Profil & SOP Keamanan)
* Profil singkat Toko Jaya Berkah di Pertigaan Nagrak - Cangkuang.
* SOP Pengecekan Keamanan (cek segel, cek karet seal, cek kebocoran air sabun).

---

## 4. WhatsApp Conversion Flow
Semua tombol CTA WhatsApp harus menggunakan helper function `generateWhatsAppUrl(phone, message)`:
* **Default Phone:** `6282130648760`
* **Template Pesan Produk:**
  > `"Halo Toko Jaya Berkah, saya mau tanya harga dan ketersediaan [Nama Produk]. Lokasi saya di [Area]."`
* **Template Pesan B2B:**
  > `"Halo Toko Jaya Berkah, saya ingin konsultasi mengenai suplai rutin gas LPG untuk usaha [Nama Usaha/Restoran/Warung]."`

---

## 5. SEO, Performance & Accessibility (Non-Functional Requirements)
* **Local SEO (JSON-LD):** Wajib menyematkan `<script type="application/ld+json">` tipe `LocalBusiness` di `layout.tsx` berisi nama `Toko Jaya Berkah`, alamat `Jl. Raya Banjaran - Soreang (Pertigaan Nagrak - Cangkuang)`, telepon `+62-821-3064-8760`, dan `openingHoursSpecification`.
* **Metadata API:** Dynamic `<title>`, `description`, `canonical` URL, Open Graph (`og:image`), dan `sitemap.ts` + `robots.ts`.
* **Image Optimization:** Wajib menggunakan `next/image` dengan format WebP/AVIF, `priority` hanya pada gambar Hero (LCP), dan `alt` text deskriptif.
* **Accessibility (WCAG 2.1 AA):**
  * Kontras teks minimal `4.5:1`.
  * Focus ring terlihat jelas (`focus-visible:ring-2`).
  * Semua tombol ikon memiliki `aria-label`.

---

## 6. Asset Manifest (Untuk Struktur Folder `/public/images/`)
IDE harus mereferensikan path gambar berikut agar konsisten:
* `/images/logo-jb-color.svg` — Logo Opsi 1 (Deep Navy + Biru Elpiji) untuk Header.
* `/images/logo-jb-white.svg` — Logo Opsi 1 versi putih untuk Footer gelap.
* `/images/hero-armada.webp` — Foto/visual armada truk pengiriman & tabung gas (Aspect ratio 16:10 / 4:3).
* `/images/product-bright-5kg.webp` — Tabung Bright Gas 5.5 kg (latar transparan/putih bersih).
* `/images/product-bright-12kg.webp` — Tabung Bright Gas 12 kg (latar transparan/putih bersih).
* `/images/product-lpg-12kg.webp` — Tabung Elpiji Biru 12 kg (latar transparan/putih bersih).
* `/images/product-lpg-3kg.webp` — Tabung LPG 3 kg Hijau Melon (latar transparan/putih bersih).