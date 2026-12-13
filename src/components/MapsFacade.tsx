"use client";

import { useState } from "react";
import { MapPin, ExternalLink, Navigation } from "lucide-react";
import { businessProfile } from "@/data/business";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

export function MapsFacade() {
  const [loaded, setLoaded] = useState(false);
  const [iframeReady, setIframeReady] = useState(false);

  if (loaded) {
    return (
      <div className="relative h-[340px] sm:h-[400px] w-full overflow-hidden rounded-2xl border border-surface-border bg-surface-subtle shadow-sm">
        {!iframeReady && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-surface-subtle p-6">
            <Skeleton className="absolute inset-0 rounded-none" />
            <div className="relative z-10 flex items-center gap-2.5 rounded-xl border border-surface-border bg-white/95 px-4 py-2.5 text-xs font-semibold text-ink-primary shadow-sm">
              <span
                className="h-2.5 w-2.5 rounded-full bg-brand-accent animate-ping"
                aria-hidden="true"
              />
              <span>Memuat Google Maps Interaktif...</span>
            </div>
          </div>
        )}
        <iframe
          title="Peta Lokasi Gudang Toko Jaya Berkah"
          src={businessProfile.mapsEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          onLoad={() => setIframeReady(true)}
          className={cn(
            "h-full w-full border-0 transition-opacity duration-500 motion-reduce:transition-none",
            iframeReady ? "opacity-100" : "opacity-0"
          )}
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className="relative h-[340px] sm:h-[400px] w-full overflow-hidden rounded-2xl border border-surface-border bg-[#F4F6F8] flex flex-col items-center justify-center p-6 text-center shadow-sm">
      {/* Subtle schematic road grid visual */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(203,213,225,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(203,213,225,0.45) 1px, transparent 1px), linear-gradient(135deg, transparent 48%, rgba(255,255,255,0.9) 48%, rgba(255,255,255,0.9) 52%, transparent 52%)",
          backgroundSize: "56px 56px, 56px 56px, 100% 100%",
        }}
      />

      <div className="relative z-10 max-w-md space-y-4 rounded-2xl border border-surface-border bg-white/95 p-6 shadow-md backdrop-blur transition-transform duration-300 hover:scale-[1.01] motion-reduce:transform-none">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-surface-subtle text-brand-accent border border-surface-border">
          <MapPin className="h-6 w-6" aria-hidden="true" />
        </div>

        <div className="space-y-1">
          <p className="font-heading text-base sm:text-lg font-bold text-ink-primary">
            Gudang Distributor Toko Jaya Berkah
          </p>
          <p className="text-xs sm:text-sm text-ink-secondary">
            Jl. Raya Kamasan Banjaran, RT.3/RW.9, Kab. Bandung
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => setLoaded(true)}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-surface-dark px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-slate-800 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-dark focus-visible:ring-offset-2"
          >
            <Navigation className="h-4 w-4 text-brand-accent" aria-hidden="true" />
            <span>Muat Peta Interaktif</span>
          </button>

          <a
            href={businessProfile.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-surface-border bg-white px-4 py-2.5 text-sm font-semibold text-ink-primary transition-all duration-200 hover:bg-surface-subtle active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-dark focus-visible:ring-offset-2"
          >
            <span>Buka Google Maps</span>
            <ExternalLink className="h-4 w-4 text-brand-accent" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
