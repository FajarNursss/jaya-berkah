"use client";

import { useEffect, useRef, useState } from "react";
import { lpgProducts, ProductCategory } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

type FilterOption = "Semua" | ProductCategory;

const filterOptions: FilterOption[] = ["Semua", "Subsidi", "Non-Subsidi"];

export function ProductCatalogClient() {
  const [selectedCategory, setSelectedCategory] =
    useState<FilterOption>("Semua");
  const [isFiltering, setIsFiltering] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleSelectCategory = (category: FilterOption) => {
    if (category === selectedCategory) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    setSelectedCategory(category);
    if (prefersReduced) return;

    if (timerRef.current) clearTimeout(timerRef.current);
    setIsFiltering(true);
    timerRef.current = setTimeout(() => {
      setIsFiltering(false);
    }, 180);
  };

  const filteredProducts =
    selectedCategory === "Semua"
      ? lpgProducts
      : lpgProducts.filter((product) =>
          product.categories.includes(selectedCategory)
        );

  return (
    <div className="space-y-8">
      {/* Category Filter Buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          role="group"
          aria-label="Filter kategori produk gas LPG"
          className="flex flex-wrap items-center gap-2.5"
        >
          {filterOptions.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleSelectCategory(category)}
                className={cn(
                  "inline-flex min-h-[44px] items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-dark focus-visible:ring-offset-2",
                  isActive
                    ? "bg-surface-dark text-white shadow-sm"
                    : "border border-surface-border bg-white text-ink-secondary hover:bg-surface-subtle hover:text-ink-primary"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        <p className="text-xs sm:text-sm text-ink-muted" aria-live="polite">
          Menampilkan{" "}
          <span className="font-semibold text-ink-primary">
            {filteredProducts.length}
          </span>{" "}
          varian tabung
        </p>
      </div>

      {/* Product Grid with smooth skeleton transition */}
      {isFiltering ? (
        <div
          aria-busy="true"
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {filteredProducts.map((p) => (
            <div
              key={p.id}
              className="rounded-2xl border border-surface-border bg-white overflow-hidden"
            >
              <Skeleton className="h-56 w-full rounded-none" />
              <div className="p-6 space-y-4">
                <Skeleton className="h-6 w-40" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-20 w-full rounded-xl" />
                <Skeleton className="h-11 w-full rounded-xl" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} showSpecs />
          ))}
        </div>
      )}
    </div>
  );
}
