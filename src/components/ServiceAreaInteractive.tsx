"use client";

import { useState } from "react";
import { MessageCircle, Truck } from "lucide-react";
import { businessProfile } from "@/data/business";
import { generateWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const etaMap: Record<string, string> = {
  Nagrak: "± 15–30 menit (Radius depot utama)",
  Cangkuang: "± 20–40 menit (Prioritas pengiriman cepat)",
  Banjaran: "± 30–50 menit (Rute armada reguler)",
  Soreang: "± 30–60 menit (Pengiriman rumah tangga & B2B)",
  Katapang: "± 35–60 menit (Suplai harian & kuliner)",
  Pameungpeuk: "± 40–60 menit (Jadwal antar harian)",
};

export function ServiceAreaInteractive() {
  const [selectedArea, setSelectedArea] = useState<string>(
    businessProfile.serviceAreas[0].name
  );

  const areaWaUrl = generateWhatsAppUrl(
    businessProfile.contacts[0].phone,
    `Halo Toko Jaya Berkah, saya mau pesan gas LPG untuk pengiriman ke area ${selectedArea}.`
  );

  return (
    <div className="space-y-4">
      <div
        role="group"
        aria-label="Pilih area pengiriman untuk cek estimasi dan pesan"
        className="grid grid-cols-2 sm:grid-cols-3 gap-3"
      >
        {businessProfile.serviceAreas.map((area) => {
          const isSelected = selectedArea === area.name;
          return (
            <button
              key={area.name}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedArea(area.name)}
              className={cn(
                "text-left rounded-xl border p-3.5 transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-dark",
                isSelected
                  ? "border-surface-dark bg-surface-dark text-white shadow-sm"
                  : "border-surface-border bg-white text-ink-primary hover:border-slate-300 hover:bg-surface-subtle"
              )}
            >
              <p
                className={cn(
                  "font-heading text-sm font-bold",
                  isSelected ? "text-white" : "text-ink-primary"
                )}
              >
                {area.name}
              </p>
              <p
                className={cn(
                  "mt-0.5 text-xs",
                  isSelected ? "text-slate-300" : "text-ink-muted"
                )}
              >
                {area.note}
              </p>
            </button>
          );
        })}
      </div>

      {/* Interactive ETA + Area-specific Quick Order */}
      <div className="rounded-xl border border-surface-border bg-surface-subtle p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-2.5">
          <Truck
            className="h-4 w-4 shrink-0 text-brand-accent mt-0.5"
            aria-hidden="true"
          />
          <div className="text-xs sm:text-sm">
            <p className="font-semibold text-ink-primary">
              Estimasi Pengiriman ke {selectedArea}
            </p>
            <p className="text-ink-secondary">
              {etaMap[selectedArea] ?? "Pengiriman terjadwal setiap hari"}
            </p>
          </div>
        </div>

        <a
          href={areaWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Pesan gas LPG via WhatsApp untuk pengiriman ke area ${selectedArea}`}
          className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-lg bg-white border border-surface-border px-4 py-2.5 text-xs font-semibold text-ink-primary transition-colors hover:bg-slate-100"
        >
          <MessageCircle className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
          <span>Pesan ke {selectedArea}</span>
        </a>
      </div>
    </div>
  );
}
