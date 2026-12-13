import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  Droplets,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { businessProfile } from "@/data/business";
import { generateWhatsAppUrl } from "@/lib/whatsapp";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Tentang Kami & SOP Keamanan",
  description:
    "Profil Toko Jaya Berkah di Jl. Raya Kamasan Banjaran, RT.3/RW.9, Kab. Bandung serta standar operasional prosedur (SOP) pengecekan keamanan tabung LPG sebelum pengiriman.",
  alternates: {
    canonical: "/tentang-kami/",
  },
};

const sopSteps = [
  {
    step: "Langkah 01",
    icon: ShieldCheck,
    title: "Cek Segel Resmi SPPBE",
    description:
      "Kami memastikan segel plastik/hologram pada leher katup tabung dalam kondisi utuh, terpasang rapat, dan asli dari Stasiun Pengisian dan Pengangkutan Bulk Elpiji (SPPBE) untuk menjamin akurasi timbangan.",
  },
  {
    step: "Langkah 02",
    icon: Wrench,
    title: "Cek Kondisi Karet Seal & Katup",
    description:
      "Petugas memeriksa elastisitas karet pengaman (rubber seal) di dalam valve agar tidak getas, retak, atau terlipat, sehingga regulator dapat mengunci sempurna tanpa desis gas.",
  },
  {
    step: "Langkah 03",
    icon: Droplets,
    title: "Uji Kebocoran Air Sabun",
    description:
      "Setiap unit melewati inspeksi kebocoran di titik katup dan las badan tabung menggunakan metode uji busa/air sabun standar K3 sebelum dinaikkan ke armada pengiriman atau diserahkan ke pelanggan.",
  },
];

export default function TentangKamiPage() {
  const waUrl = generateWhatsAppUrl(
    businessProfile.contacts[0].phone,
    "Halo Toko Jaya Berkah, saya ingin berkonsultasi mengenai pemesanan atau kerja sama suplai gas LPG."
  );

  return (
    <>
      {/* Header */}
      <section className="bg-surface-warm border-b border-surface-border py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Profil Perusahaan &amp; Komitmen K3
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-ink-primary">
            Tentang Toko Jaya Berkah
          </h1>
          <p className="text-sm sm:text-base text-ink-secondary max-w-2xl leading-relaxed">
            Agen &amp; distributor gas LPG terpercaya di Jl. Raya Kamasan
            Banjaran, RT.3/RW.9, Kab. Bandung yang mengutamakan akurasi isi,
            kecepatan kirim, dan keselamatan pelanggan.
          </p>
        </div>
      </section>

      {/* Profile Split */}
      <section className="bg-surface py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-ink-primary">
                Mitra Energi Harian untuk Rumah Tangga &amp; Pelaku Usaha Bandung
                Selatan
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                Berpusat di koridor strategis{" "}
                <strong className="text-ink-primary font-semibold">
                  Jl. Raya Kamasan Banjaran, RT.3/RW.9, Kab. Bandung
                </strong>
                , Toko Jaya Berkah hadir memenuhi kebutuhan energi memasak yang
                aman dan tepat waktu bagi masyarakat Banjaran, Soreang,
                Cangkuang, dan sekitarnya.
              </p>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                Kami melayani dua segmen utama secara seimbang: kebutuhan harian{" "}
                <strong className="text-ink-primary font-semibold">
                  rumah tangga (B2C)
                </strong>{" "}
                yang praktis via WhatsApp, serta kemitraan jangka panjang{" "}
                <strong className="text-ink-primary font-semibold">B2B</strong>{" "}
                untuk warung pengecer, restoran, kafe, katering, dan usaha
                kuliner.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="rounded-xl border border-surface-border bg-surface-subtle p-4 flex items-start gap-3">
                  <MapPin
                    className="h-5 w-5 shrink-0 text-brand-accent mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="text-xs sm:text-sm">
                    <p className="font-bold text-ink-primary">Lokasi Depot</p>
                    <p className="text-ink-secondary mt-0.5">
                      {businessProfile.shortAddress}
                    </p>
                  </div>
                </div>
                <div className="rounded-xl border border-surface-border bg-surface-subtle p-4 flex items-start gap-3">
                  <Clock
                    className="h-5 w-5 shrink-0 text-brand-accent mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="text-xs sm:text-sm">
                    <p className="font-bold text-ink-primary">Operasional</p>
                    <p className="text-ink-secondary mt-0.5">
                      {businessProfile.hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-surface-border bg-white shadow-sm aspect-[16/10]">
                <Image
                  src="/images/hero-armada.webp"
                  alt="Armada dan stok gas LPG resmi di gudang Toko Jaya Berkah"
                  width={1280}
                  height={800}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOP Pengecekan Keamanan */}
      <section className="bg-surface-subtle border-y border-surface-border py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Standar Operasional Prosedur (SOP)
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-ink-primary">
              3 Tahap Pengecekan Keamanan Sebelum Tabung Diserahkan
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
              Keselamatan dapur pelanggan adalah prioritas utama kami. Setiap
              tabung yang keluar dari gudang wajib lolos tiga titik verifikasi
              berikut.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sopSteps.map((item, idx) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={item.step} delayMs={idx * 80} className="flex">
                  <div className="rounded-2xl border border-surface-border bg-white p-6 space-y-4 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1 motion-reduce:transform-none w-full">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-surface-subtle text-brand-accent border border-surface-border">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="font-heading text-lg sm:text-xl font-bold text-ink-primary">
                      {item.title}
                    </h3>
                    <p className="text-sm text-ink-secondary leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-surface py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-surface-dark p-6 sm:p-10 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-300">
                <CheckCircle2
                  className="h-4 w-4 text-brand-accent"
                  aria-hidden="true"
                />
                <span>Garansi Tukar Unit</span>
              </p>
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-white">
                Siap Memesan atau Menjadi Mitra Toko Jaya Berkah?
              </h2>
              <p className="text-sm text-slate-300">
                Tim admin kami siap merespons pesanan Anda setiap hari:{" "}
                {businessProfile.hours}.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hubungi Admin WhatsApp Toko Jaya Berkah"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#15803D]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Hubungi Admin WA</span>
              </a>
              <Link
                href="/produk"
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-slate-700 bg-slate-800 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
              >
                Lihat Produk
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
