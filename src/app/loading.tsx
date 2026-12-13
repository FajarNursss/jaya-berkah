import { Skeleton } from "@/components/ui/skeleton";

export default function HomeLoading() {
  return (
    <div aria-busy="true" aria-label="Memuat halaman beranda">
      {/* Hero Skeleton */}
      <section className="bg-surface-warm border-b border-surface-border py-10 sm:py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <Skeleton className="h-7 w-64 rounded-full" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-4/5" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-3/4" />
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Skeleton className="h-12 w-52" />
              <Skeleton className="h-12 w-48" />
            </div>
          </div>
          <div className="lg:col-span-6">
            <Skeleton className="w-full aspect-[16/10] rounded-2xl" />
          </div>
        </div>
      </section>

      {/* Trust Pillars Skeleton */}
      <section className="bg-surface py-12 sm:py-16 border-b border-surface-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center space-y-2 mb-10">
            <Skeleton className="h-4 w-36" />
            <Skeleton className="h-8 w-72" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex flex-col items-center space-y-3">
                <Skeleton className="h-12 w-12 rounded-2xl" />
                <Skeleton className="h-5 w-36" />
                <Skeleton className="h-4 w-full" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3 Product Cards Skeleton */}
      <section className="bg-surface py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="rounded-2xl border border-surface-border bg-white overflow-hidden"
              >
                <Skeleton className="h-56 w-full rounded-none" />
                <div className="p-6 space-y-4">
                  <Skeleton className="h-6 w-40" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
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
