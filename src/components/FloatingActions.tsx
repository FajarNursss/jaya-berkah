import { MapPin, MessageCircle } from "lucide-react";
import { businessProfile } from "@/data/business";
import { generateWhatsAppUrl } from "@/lib/whatsapp";

export function FloatingActions() {
  const waUrl = generateWhatsAppUrl(
    businessProfile.contacts[0].phone,
    "Halo Toko Jaya Berkah, saya mau pesan / tanya harga gas LPG."
  );

  return (
    <>
      {/* Desktop & Tablet: Floating WhatsApp Button (bottom-right) */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-40">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Hubungi Toko Jaya Berkah via WhatsApp"
          className="inline-flex h-12 items-center gap-2.5 rounded-full bg-[#16A34A] px-5 py-3 text-sm font-semibold text-white shadow-xl transition-all duration-200 hover:bg-[#15803D] hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-dark focus-visible:ring-offset-2"
        >
          <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>Chat WhatsApp</span>
        </a>
      </div>

      {/* Mobile (< 768px): Thumb-friendly Sticky Bottom Bar (WhatsApp + Maps) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-surface-border bg-white/95 backdrop-blur px-3 py-2.5 shadow-[0_-4px_16px_rgba(15,23,42,0.08)]">
        <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Pesan gas LPG via WhatsApp"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-3 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#15803D]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          <a
            href={businessProfile.mapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Buka rute Google Maps ke Toko Jaya Berkah"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-surface-border bg-surface-subtle px-3 py-2.5 text-sm font-semibold text-ink-primary transition-colors hover:bg-slate-100"
          >
            <MapPin className="h-4 w-4 shrink-0 text-brand-accent" aria-hidden="true" />
            <span>Rute Maps</span>
          </a>
        </div>
      </div>
    </>
  );
}
