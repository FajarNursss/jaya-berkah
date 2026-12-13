import { Skeleton } from "@/components/ui/skeleton";

export default function ProdukLoading() {
  return (
    <div aria-busy="true" aria-label="Memuat katalog produk">
      <section className="bg-surface-warm border-b border-surface-border py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <Skeleton className="h-4 w-44" />
          <Skeleton className="h-10 w-80 max-w-full" />
          <Skeleton className="h-5 w-2/3" />
        </div>
      </section>

      <section className="bg-surface py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex gap-2.5">
            <Skeleton className="h-11 w-24" />
            <Skeleton className="h-11 w-24" />
            <Skeleton className="h-11 w-32" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="rounded-2xl border border-surface-border bg-white overflow-hidden"
              >
                <Skeleton className="h-56 w-full rounded-none" />
                <div className="p-6 space-y-4">
                  <Skeleton className="h-6 w-44" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-20 w-full rounded-xl" />
                  <Skeleton className="h-11 w-full rounded-xl" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
