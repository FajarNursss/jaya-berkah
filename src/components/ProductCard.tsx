"use client";

import { useState } from "react";
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { LpgProduct, variantStyles } from "@/data/products";
import { buildProductWhatsAppUrl } from "@/lib/whatsapp";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: LpgProduct;
  showSpecs?: boolean;
}

export function ProductCard({ product, showSpecs = false }: ProductCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const styles = variantStyles[product.variant];
  const whatsappUrl = buildProductWhatsAppUrl(product.name);

  return (
    <article className="group bg-white border border-surface-border rounded-2xl overflow-hidden shadow-sm transition-all duration-300 ease-out hover:shadow-xl hover:-translate-y-1.5 motion-reduce:transition-none motion-reduce:transform-none flex flex-col">
      {/* Image Area with skeleton shimmer while loading */}
      <div
        className={cn(
          "relative h-56 sm:h-60 w-full flex items-center justify-center border-b overflow-hidden",
          styles.bgLight,
          styles.border
        )}
      >
        {!imageLoaded && (
          <div className="absolute inset-8 flex items-center justify-center">
            <Skeleton className="h-40 w-32 rounded-3xl" />
          </div>
        )}
        <div className="flex h-full w-full items-center justify-center p-5 sm:p-6">
          <Image
            src={product.image}
            alt={product.imageAlt}
            width={720}
            height={720}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            onLoad={() => setImageLoaded(true)}
            className={cn(
              "max-h-full max-w-full w-auto h-auto object-contain transition-all duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:transform-none",
              imageLoaded ? "opacity-100" : "opacity-0"
            )}
          />
        </div>
      </div>

      {/* Centered Variant Pill Badge */}
      <div className="-mt-4 relative z-10 flex justify-center px-4">
        <span
          className={cn(
            "inline-flex items-center justify-center rounded-full px-4 py-1.5 text-xs font-bold tracking-wide text-white shadow-sm transition-transform duration-200 group-hover:scale-[1.03] motion-reduce:transform-none",
            styles.badgeBg
          )}
        >
          {product.badge}
        </span>
      </div>

      {/* Content Area */}
      <div className="p-5 sm:p-6 pt-4 flex-1 flex flex-col justify-between gap-5">
        <div className="space-y-3">
          <div>
            <h3 className="font-heading text-lg sm:text-xl font-bold text-ink-primary">
              {product.shortName}
            </h3>
            <p className="mt-1.5 text-sm text-ink-secondary leading-relaxed">
              {product.summary}
            </p>
          </div>

          <ul className="space-y-1.5 text-xs sm:text-sm text-ink-secondary">
            {product.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-1.5 h-1.5 w-1.5 rounded-full shrink-0",
                    styles.badgeBg
                  )}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {showSpecs && (
            <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 rounded-xl bg-surface-subtle p-3 text-xs border border-surface-border">
              <div>
                <dt className="text-ink-muted">Berat Kosong</dt>
                <dd className="font-semibold text-ink-primary">
                  {product.specs.emptyWeight}
                </dd>
              </div>
              <div>
                <dt className="text-ink-muted">Berat Isi</dt>
                <dd className="font-semibold text-ink-primary">
                  {product.specs.contentWeight}
                </dd>
              </div>
              <div>
                <dt className="text-ink-muted">Dimensi</dt>
                <dd className="font-semibold text-ink-primary">
                  {product.specs.dimensions}
                </dd>
              </div>
              <div>
                <dt className="text-ink-muted">Tipe Katup</dt>
                <dd className="font-semibold text-ink-primary">
                  {product.specs.valveType}
                </dd>
              </div>
            </dl>
          )}
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Pesan atau tanya harga ${product.shortName} via WhatsApp`}
          className="inline-flex w-full min-h-[48px] items-center justify-center gap-2 rounded-xl bg-surface-dark px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-slate-800 active:scale-[0.98] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-dark focus-visible:ring-offset-2"
        >
          <MessageCircle
            className="h-4 w-4 text-[#22C55E] shrink-0"
            aria-hidden="true"
          />
          <span>Tanya Harga / Pesan</span>
        </a>
      </div>
    </article>
  );
}
