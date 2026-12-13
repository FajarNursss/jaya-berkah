# DESIGN SYSTEM & UI GUIDELINES
**Project:** Toko Jaya Berkah — Company Profile Website
**Aesthetic Direction:** Clean Industrial Minimalist, High-Trust, Bright & Airy (70%+ White Space).

---

## 1. Brand Identity (Logo Opsi 1)
* **Style:** Geometric Monogram `JB` yang saling mengunci (*interlocking*) dengan sudut tegas dan bersih, bersanding horizontal dengan teks `TOKO JAYA BERKAH`.
* **Color Usage:**
  * Huruf `J`: Biru Elpiji (`#0072CE`)
  * Huruf `B` & Teks `TOKO JAYA BERKAH`: Deep Navy (`#0F172A`)
* **Clear Space:** Minimal setara tinggi huruf `T` pada kata `TOKO` di sekeliling logo.
* **Responsive Behavior:**
  * Desktop (`>= 640px`): Tampilkan *Horizontal Lockup* lengkap (tinggi `36px–40px`).
  * Mobile (`< 640px`): Tampilkan *Horizontal Lockup* ukuran kompak (tinggi `30px`) atau *Icon Only* `JB` untuk ruang sempit.

---

## 2. Color System (Tailwind Configuration)
Dominasi layar **minimal 70% Putih (`#FFFFFF`) & Off-White (`#F8FAFC`)**. Warna tabung gas **hanya** digunakan sebagai aksen pada kartu produk, badge kategori, dan indikator visual agar tampilan tetap elegan dan tidak ramai.

```ts
// tailwind.config.ts
export const themeColors = {
  surface: {
    DEFAULT: "#FFFFFF", // Background utama halaman
    subtle: "#F8FAFC",  // Background pemisah section & card ringan
    border: "#E2E8F0",  // Garis tepi (border) halus
    dark: "#0F172A",    // Deep Navy: Header text, Primary CTA, B2B Banner, Footer
  },
  ink: {
    primary: "#0F172A",   // Heading & teks utama (Kontras > 15:1 di atas putih)
    secondary: "#475569", // Body text & deskripsi (Kontras > 7:1 di atas putih)
    muted: "#64748B",     // Caption & label minor
  },
  gas: {
    bright: {
      DEFAULT: "#DF1683", // Pink Fuchsia Bright Gas 5.5kg & 12kg
      light: "#FDF2F8",   // Soft tint background untuk area foto Bright Gas
      border: "#FBCFE8",
    },
    melon: {
      DEFAULT: "#78BE20", // Hijau Melon asli tabung 3kg (untuk ikon/border)
      dark: "#3F7D10",    // WAJIB dipakai untuk teks/badge putih agar lolos WCAG AA
      light: "#F4FCEB",   // Soft tint background untuk area foto LPG 3kg
      border: "#D9F99D",
    },
    blue: {
      DEFAULT: "#0072CE", // Biru Elpiji 12kg & 50kg (juga aksen logo)
      light: "#EFF6FF",   // Soft tint background untuk area foto Elpiji Biru
      border: "#BFDBFE",
    },
  },
};
```

### Aturan Kontras Wajib (A11y):
* **DILARANG** menaruh teks putih di atas `#78BE20` (Hijau Melon terang). Selalu gunakan `#3F7D10` (`gas-melon-dark`) sebagai latar *badge* dengan teks putih, atau gunakan teks `#3F7D10` di atas latar `#F4FCEB` (`gas-melon-light`).
* Teks di atas `#0F172A`, `#DF1683`, dan `#0072CE` wajib menggunakan `#FFFFFF`.

---

## 3. Typography
* **Heading Font:** `Plus Jakarta Sans` (Weights: `600`, `700`, `800`) — Modern, geometris, selaras dengan monogram `JB`.
* **Body Font:** `Inter` (Weights: `400`, `500`, `600`) — Sangat nyaman dibaca di layar HP maupun desktop.

### Fluid Responsive Type Scale:
* **H1 (Hero):** `text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15]`
* **H2 (Section Title):** `text-2xl sm:text-3xl font-bold tracking-tight`
* **H3 (Card Title):** `text-lg sm:text-xl font-bold`
* **Body:** `text-sm sm:text-base text-ink-secondary leading-relaxed`
* **Badge / Eyebrow:** `text-xs font-semibold uppercase tracking-wider`

---

## 4. Adaptive & Responsive Layout System
Pendekatan **Mobile-First**. Semua komponen harus beradaptasi mulus tanpa *horizontal overflow* di lebar layar mulai `320px` hingga `1920px+`.

### Container & Spacing:
* Max width container: `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
* Section vertical padding: `py-12 sm:py-16 lg:py-24`

### Breakpoint Behavior per Section:
| Section | Mobile (`< 640px`) | Tablet (`640px – 1023px`) | Desktop (`>= 1024px`) |
| :--- | :--- | :--- | :--- |
| **Navbar** | Logo + Hamburger Drawer | Logo + Hamburger Drawer | Logo + Inline Links + WA CTA |
| **Hero** | 1 Kolom (Teks di atas, Gambar di bawah) | 1 Kolom (Centered/Stacked) | 2 Kolom (`grid-cols-12`: 7 teks, 5 visual) |
| **Trust Bar** | 1 Kolom atau `grid-cols-2` kompak | `grid-cols-2` | `grid-cols-4` |
| **Katalog Produk** | `grid-cols-1` (Full width cards) | `grid-cols-2` | `grid-cols-4` (atau 3+1) |
| **B2B Banner** | Stacked, CTA full-width | Stacked/2 kolom | 2 Kolom (Teks kiri, CTA & list kanan) |
| **Lokasi & Maps** | 1 Kolom (Info di atas, Peta di bawah) | 1 Kolom | 2 Kolom (`grid-cols-2` sejajar) |
| **Floating CTA** | **Sticky Bottom Bar** (WA + Maps) | Floating WA Button (kanan bawah) | Floating WA Button (kanan bawah) |

*Catatan Touch Target (Mobile):* Semua tombol, link navigasi, dan trigger accordion wajib memiliki tinggi minimal `44px` (`min-h-[44px]`) agar nyaman ditekan jari.

---

## 5. Component Specifications

### A. Product Card (`ProductCard.tsx`)
* **Container:** `bg-white border border-surface-border rounded-2xl overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1 flex flex-col`
* **Image Area:** Tinggi tetap (`h-52 sm:h-56`), latar belakang menggunakan varian `.light` sesuai jenis gas (`bg-gas-bright-light`, `bg-gas-melon-light`, atau `bg-gas-blue-light`), gambar tabung diposisikan di tengah dengan `object-contain p-6`.
* **Badge:** Ditempatkan di sudut kanan atas area gambar (`rounded-full px-3 py-1 text-xs font-semibold text-white`).
* **Content Area:** Padding `p-5 flex-1 flex flex-col justify-between`.
* **CTA Button:** Full-width di bagian bawah kartu, `bg-surface-dark hover:bg-slate-800 text-white rounded-xl py-2.5 text-sm font-semibold`.

### B. Buttons
* **Primary Button:** `bg-surface-dark text-white hover:bg-slate-800 px-6 py-3 rounded-xl font-semibold transition-colors`
* **WhatsApp Accent Button:** `bg-[#16A34A] hover:bg-[#15803D] text-white px-6 py-3 rounded-xl font-semibold inline-flex items-center justify-center gap-2` (atau gunakan Deep Navy dengan ikon WA hijau agar tetap minimalis).
* **Secondary / Outline Button:** `bg-white border border-surface-border text-ink-primary hover:bg-surface-subtle px-6 py-3 rounded-xl font-semibold`

### C. Motion & Micro-interactions
* Gunakan transisi halus (`duration-200 ease-out`) pada *hover* kartu dan tombol.
* Wajib menghormati preferensi aksesibilitas sistem (`motion-reduce:transition-none motion-reduce:transform-none`).