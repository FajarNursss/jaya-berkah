import type { Metadata } from "next";
import { CheckCircle2, Info, MessageCircle, RefreshCw, PackagePlus } from "lucide-react";
import { ProductCatalogClient } from "@/components/ProductCatalogClient";
import { businessProfile } from "@/data/business";
import { generateWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Katalog Produk & Spesifikasi Tabung LPG",
  description:
    "Daftar produk LPG 3 kg Subsidi (Hijau Melon), Bright Gas 5.5 kg Pink, dan Bright Gas 12 kg Pink beserta spesifikasi teknis dan skema tukar tabung di Toko Jaya Berkah.",
  alternates: {
    canonical: "/produk/",
  },
};

const specTableRows = [
  {
    name: "LPG 3 kg Hijau Melon",
    category: "Subsidi (Wajib KTP)",
    emptyWeight: "5,0 kg",
    contentWeight: "3,0 kg",
    totalWeight: "8,0 kg",
    dimensions: "Ø 26 cm × T 36 cm",
    valveType: "Standard Domestic Valve SNI",
  },
  {
    name: "Bright Gas 5.5 kg Pink",
    category: "Non-Subsidi (Rumah Tangga)",
    emptyWeight: "7,1 kg",
    contentWeight: "5,5 kg",
    totalWeight: "12,6 kg",
    dimensions: "Ø 23,5 cm × T 46 cm",
    valveType: "Double Spindle Valve System",
  },
  {
    name: "Bright Gas 12 kg Pink",
    category: "Non-Subsidi (Keluarga & Kuliner)",
    emptyWeight: "15,0 kg",
    contentWeight: "12,0 kg",
    totalWeight: "27,0 kg",
    dimensions: "Ø 30 cm × T 56 cm",
    valveType: "Double Spindle Valve System",
  },
];

export default function ProdukPage() {
  const consultWaUrl = generateWhatsAppUrl(
    businessProfile.contacts[0].phone,
    "Halo Toko Jaya Berkah, saya mau tanya harga isi ulang (refill) dan tabung perdana untuk area saya."
  );

  return (
    <>
      {/* Page Header */}
      <section className="bg-surface-warm border-b border-surface-border py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            Katalog &amp; Spesifikasi Teknis
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold tracking-tight text-ink-primary">
            Produk Gas LPG Resmi Toko Jaya Berkah
          </h1>
          <p className="text-sm sm:text-base text-ink-secondary max-w-2xl leading-relaxed">
            Pilih varian tabung sesuai kebutuhan dapur rumah tangga, warung
            pengecer, maupun usaha kuliner Anda: LPG 3 kg Subsidi, Bright Gas
            5.5 kg, dan Bright Gas 12 kg.
          </p>
        </div>
      </section>

      {/* Interactive Catalog with Category Filter */}
      <section className="bg-surface py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProductCatalogClient />
        </div>
      </section>

      {/* Technical Specification Table */}
      <section className="bg-surface-subtle border-y border-surface-border py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Detail Teknis Tabung
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-ink-primary">
              Perbandingan Spesifikasi Teknis Tabung
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary">
              Referensi berat kosong, isi bersih, dimensi, dan tipe katup untuk
              kebutuhan dapur rumah tangga maupun usaha.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-surface-border bg-white shadow-sm">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="bg-surface-dark text-white">
                <tr>
                  <th className="px-5 py-3.5 font-heading font-semibold">
                    Produk
                  </th>
                  <th className="px-5 py-3.5 font-heading font-semibold">
                    Kategori
                  </th>
                  <th className="px-5 py-3.5 font-heading font-semibold">
                    Berat Kosong
                  </th>
                  <th className="px-5 py-3.5 font-heading font-semibold">
                    Berat Isi
                  </th>
                  <th className="px-5 py-3.5 font-heading font-semibold">
                    Dimensi
                  </th>
                  <th className="px-5 py-3.5 font-heading font-semibold">
                    Tipe Katup
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-border">
                {specTableRows.map((row) => (
                  <tr
                    key={row.name}
                    className="hover:bg-surface-subtle/70 transition-colors"
                  >
                    <td className="px-5 py-4 font-heading font-bold text-ink-primary">
                      {row.name}
                    </td>
                    <td className="px-5 py-4 text-ink-secondary">
                      {row.category}
                    </td>
                    <td className="px-5 py-4 text-ink-secondary">
                      {row.emptyWeight}
                    </td>
                    <td className="px-5 py-4 font-semibold text-ink-primary">
                      {row.contentWeight}
                    </td>
                    <td className="px-5 py-4 text-ink-secondary">
                      {row.dimensions}
                    </td>
                    <td className="px-5 py-4 text-ink-secondary">
                      {row.valveType}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Refill vs Beli Tabung Perdana */}
      <section className="bg-surface py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              Skema Pembelian
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-ink-primary">
              Tukar Tabung (Refill) vs Beli Tabung Perdana
            </h2>
            <p className="text-sm sm:text-base text-ink-secondary">
              Pilih skema transaksi yang sesuai dengan kesiapan tabung di lokasi
              Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-surface-border bg-white p-6 sm:p-7 space-y-4 shadow-sm">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-surface-subtle text-brand-accent border border-surface-border">
                <RefreshCw className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-xl font-bold text-ink-primary">
                Tukar Tabung (Refill / Isi Ulang)
              </h3>
              <p className="text-sm text-ink-secondary leading-relaxed">
                Untuk pelanggan yang sudah memiliki tabung kosong standar SNI
                dalam kondisi baik. Anda menukar tabung kosong dengan tabung
                penuh tersegel resmi dan hanya membayar biaya isi ulang gas.
              </p>
              <ul className="space-y-2 text-sm text-ink-secondary">
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-brand-accent mt-0.5"
                    aria-hidden="true"
                  />
                  <span>Lebih hemat karena tidak perlu membeli fisik tabung baru</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-brand-accent mt-0.5"
                    aria-hidden="true"
                  />
                  <span>Berlaku untuk LPG 3 kg, Bright Gas 5.5 kg, &amp; Bright Gas 12 kg</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-surface-border bg-white p-6 sm:p-7 space-y-4 shadow-sm">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gas-bright-light text-gas-bright border border-gas-bright-border">
                <PackagePlus className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-heading text-xl font-bold text-ink-primary">
                Beli Tabung Perdana (Tabung + Isi)
              </h3>
              <p className="text-sm text-ink-secondary leading-relaxed">
                Untuk pelanggan baru yang belum memiliki tabung kosong, atau
                mitra usaha yang ingin menambah stok tabung cadangan di dapur
                operasional.
              </p>
              <ul className="space-y-2 text-sm text-ink-secondary">
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-gas-bright mt-0.5"
                    aria-hidden="true"
                  />
                  <span>Termasuk unit tabung baja SNI baru/layak edar + isi gas penuh</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-gas-bright mt-0.5"
                    aria-hidden="true"
                  />
                  <span>Tersedia paket pembukaan usaha restoran, kafe, &amp; warung</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-surface-border bg-surface-warm p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Info
                className="h-5 w-5 shrink-0 text-brand-accent mt-0.5"
                aria-hidden="true"
              />
              <div>
                <p className="font-heading text-base font-bold text-ink-primary">
                  Butuh daftar harga terbaru hari ini?
                </p>
                <p className="text-sm text-ink-secondary">
                  Hubungi admin kami via WhatsApp untuk info harga eceran, grosir
                  warung, maupun kontrak B2B.
                </p>
              </div>
            </div>
            <a
              href={consultWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Tanya harga isi ulang dan tabung perdana via WhatsApp"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl bg-surface-dark px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
            >
              <MessageCircle className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
              <span>Tanya Harga via WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
