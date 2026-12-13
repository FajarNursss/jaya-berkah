import { Skeleton } from "@/components/ui/skeleton";

export default function TentangKamiLoading() {
  return (
    <div aria-busy="true" aria-label="Memuat profil dan SOP keamanan">
      <section className="bg-surface-warm border-b border-surface-border py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <Skeleton className="h-4 w-48" />
          <Skeleton className="h-10 w-72 max-w-full" />
          <Skeleton className="h-5 w-2/3" />
        </div>
      </section>

      <section className="bg-surface py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <Skeleton className="h-9 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-4/5" />
          </div>
          <div className="lg:col-span-6">
            <Skeleton className="w-full aspect-[16/10] rounded-2xl" />
          </div>
        </div>
      </section>
    </div>
  );
}
