import Link from "next/link";
import { Clock, MapPin, MessageCircle } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { businessProfile } from "@/data/business";
import { generateWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="bg-surface-dark text-white border-t border-slate-800 pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {/* Column 1: White Logo + Address */}
          <div className="space-y-4">
            <Link
              href="/"
              aria-label="Beranda Toko Jaya Berkah"
              className="inline-block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-surface-dark"
            >
              <BrandLogo variant="white" className="h-9 w-auto" />
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Agen &amp; distributor resmi gas LPG untuk kebutuhan rumah tangga,
              warung pengecer, dan mitra usaha kuliner di wilayah Banjaran,
              Soreang, dan Cangkuang.
            </p>
            <div className="space-y-2 text-sm text-slate-300">
              <p className="flex items-start gap-2.5">
                <MapPin
                  className="h-4 w-4 shrink-0 text-brand-accent mt-1"
                  aria-hidden="true"
                />
                <span>{businessProfile.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock
                  className="h-4 w-4 shrink-0 text-brand-accent"
                  aria-hidden="true"
                />
                <span>{businessProfile.hours}</span>
              </p>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="space-y-4">
            <h2 className="font-heading text-xs font-bold text-white tracking-wider uppercase">
              Navigasi Cepat
            </h2>
            <ul className="space-y-1.5 text-sm">
              {[
                { label: "Beranda", href: "/" },
                { label: "Katalog Produk LPG", href: "/produk" },
                { label: "Kemitraan B2B", href: "/#kemitraan-b2b" },
                { label: "Tentang Kami & SOP Keamanan", href: "/tentang-kami" },
                { label: "Area Jangkauan & Peta Gudang", href: "/#lokasi-kontak" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-[40px] items-center text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-md px-1 -ml-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Official Contacts (2 WhatsApp numbers) */}
          <div className="space-y-4">
            <h2 className="font-heading text-xs font-bold text-white tracking-wider uppercase">
              Kontak WhatsApp Resmi
            </h2>
            <div className="space-y-3">
              {businessProfile.contacts.map((contact) => {
                const href = generateWhatsAppUrl(
                  contact.phone,
                  "Halo Toko Jaya Berkah, saya ingin memesan atau bertanya mengenai stok gas LPG."
                );
                return (
                  <a
                    key={contact.phone}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Hubungi WhatsApp ${contact.label} di nomor ${contact.display}`}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-700/80 bg-slate-800/70 px-4 py-3 min-h-[52px] transition-colors hover:bg-slate-800 hover:border-slate-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <div>
                      <p className="text-xs font-medium text-slate-400">
                        {contact.label}
                      </p>
                      <p className="text-sm font-bold text-white">
                        {contact.display}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#16A34A] px-3 py-1.5 text-xs font-semibold text-white">
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      Chat
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {businessProfile.name}. Seluruh hak cipta
            dilindungi.
          </p>
          <p>Agen &amp; Distributor Gas LPG — Kabupaten Bandung, Jawa Barat</p>
        </div>
      </div>
    </footer>
  );
}
