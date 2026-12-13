"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, MapPin, Clock } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { businessProfile } from "@/data/business";
import { generateWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Beranda", href: "/" },
  { label: "Produk", href: "/produk" },
  { label: "Kemitraan B2B", href: "/#kemitraan-b2b" },
  { label: "Tentang Kami", href: "/tentang-kami" },
  { label: "Kontak", href: "/#lokasi-kontak" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const waUrl = generateWhatsAppUrl(
    businessProfile.contacts[0].phone,
    "Halo Toko Jaya Berkah, saya ingin memesan gas LPG / menanyakan stok terbaru."
  );

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname.startsWith(href);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85 transition-shadow duration-200",
        scrolled
          ? "border-surface-border shadow-sm"
          : "border-surface-border/70 shadow-none"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Brand Logo (Left) */}
        <Link
          href="/"
          className="inline-flex items-center py-1 rounded-lg transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-dark focus-visible:ring-offset-2"
          aria-label="Beranda Toko Jaya Berkah"
        >
          <BrandLogo variant="color" priority />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Navigasi utama"
          className="hidden lg:flex items-center gap-1"
        >
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex items-center min-h-[44px] px-3.5 py-2 rounded-lg text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-dark",
                  active
                    ? "font-bold text-ink-primary bg-surface-subtle"
                    : "font-medium text-ink-secondary hover:text-ink-primary hover:bg-surface-subtle/70"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Pesan gas LPG via WhatsApp Admin Toko Jaya Berkah"
            className="inline-flex items-center justify-center gap-2.5 min-h-[48px] rounded-xl bg-surface-dark px-5 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-slate-800 hover:-translate-y-0.5 active:scale-[0.98] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-dark focus-visible:ring-offset-2"
          >
            <span>Pesan via WhatsApp</span>
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#22C55E] text-white">
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </a>
        </div>

        {/* Mobile / Tablet Hamburger Drawer */}
        <div className="flex lg:hidden items-center">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Buka menu navigasi"
                className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-surface-border bg-white text-ink-primary transition-colors hover:bg-surface-subtle active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-dark"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </SheetTrigger>
            <SheetContent>
              <div className="pr-10">
                <SheetTitle className="sr-only">
                  Menu Navigasi Toko Jaya Berkah
                </SheetTitle>
                <SheetDescription className="sr-only">
                  Pilih halaman tujuan atau hubungi admin melalui WhatsApp.
                </SheetDescription>
                <BrandLogo variant="color" className="h-8 w-auto" />
              </div>

              <nav
                aria-label="Navigasi seluler"
                className="mt-8 flex flex-col gap-1"
              >
                {navItems.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center min-h-[44px] rounded-xl px-3.5 py-2.5 text-base transition-colors",
                        active
                          ? "font-bold text-ink-primary bg-surface-subtle"
                          : "font-semibold text-ink-secondary hover:bg-surface-subtle hover:text-ink-primary"
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-auto pt-6 border-t border-surface-border space-y-4">
                <div className="space-y-2 text-xs text-ink-secondary">
                  <p className="flex items-start gap-2">
                    <MapPin
                      className="h-4 w-4 shrink-0 text-brand-accent mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{businessProfile.shortAddress}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock
                      className="h-4 w-4 shrink-0 text-brand-accent"
                      aria-hidden="true"
                    />
                    <span>{businessProfile.hours}</span>
                  </p>
                </div>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  aria-label="Pesan gas LPG via WhatsApp Admin Toko Jaya Berkah"
                  className="inline-flex w-full min-h-[48px] items-center justify-center gap-2 rounded-xl bg-surface-dark px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 active:scale-[0.98]"
                >
                  <span>Pesan via WhatsApp</span>
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-[#22C55E] text-white">
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
