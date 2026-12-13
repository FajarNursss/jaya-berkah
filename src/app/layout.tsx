import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { ScrollEnhancements } from "@/components/ScrollEnhancements";
import { businessProfile } from "@/data/business";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const defaultTitle =
  "Toko Jaya Berkah — Agen & Distribusi Gas LPG Resmi Banjaran - Soreang";
const defaultDescription =
  "Penyedia dan layanan antar gas LPG 3 kg, Bright Gas 5.5 kg, dan Bright Gas 12 kg di Jl. Raya Kamasan Banjaran, RT.3/RW.9, Kab. Bandung, Jawa Barat. Timbangan akurat, segel resmi, siap antar rumah tangga & usaha.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: defaultTitle,
    template: "%s | Toko Jaya Berkah",
  },
  description: defaultDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: SITE_URL,
    siteName: businessProfile.name,
    title: defaultTitle,
    description: defaultDescription,
    images: [
      {
        url: "/images/hero-armada.webp",
        width: 1280,
        height: 800,
        alt: "Armada pengiriman dan stok gas LPG resmi Toko Jaya Berkah di Banjaran, Kabupaten Bandung",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: ["/images/hero-armada.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${inter.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-surface text-ink-primary antialiased">
        <ScrollEnhancements />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
