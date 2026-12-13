import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Check,
  Clock,
  HardHat,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { businessProfile } from "@/data/business";
import { lpgProducts } from "@/data/products";
import { buildB2BWhatsAppUrl, generateWhatsAppUrl } from "@/lib/whatsapp";
import { SITE_URL } from "@/lib/site";
import { ProductCard } from "@/components/ProductCard";
import { MapsFacade } from "@/components/MapsFacade";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ServiceAreaInteractive } from "@/components/ServiceAreaInteractive";

const trustPillars = [
  {
    icon: ShieldCheck,
    title: "100% Segel Resmi",
    description:
      "Jaminan isi penuh dengan timbangan akurat dan segel resmi langsung dari SPPBE.",
  },
  {
    icon: Truck,
    title: "Pengiriman Cepat",
    description:
      "Armada siap antar terjadwal untuk wilayah Banjaran, Soreang, dan Cangkuang.",
  },
  {
    icon: Building2,
    title: "Skema Kemitraan B2B",
    description:
      "Mendukung pasokan rutin dan harga grosir untuk warung pengecer & usaha kuliner.",
  },
  {
    icon: HardHat,
    title: "Standar Keamanan K3",
    description:
      "Pengecekan fisik tabung, karet seal, dan uji kebocoran katup sebelum serah terima.",
  },
];

const b2bBenefits = [
  "Prioritas pengiriman darurat saat jam sibuk operasional",
  "Jadwal antar rutin harian atau mingguan sesuai kebutuhan",
  "Harga grosir khusus mitra & skema tabung cadangan",
];

const catalogSchemaNames: Record<string, string> = {
  "lpg-3kg-subsidi": "LPG 3 kg Tabung Melon",
  "bright-gas-5-5kg": "Bright Gas 5.5 kg",
  "bright-gas-12kg": "Bright Gas 12 kg",
};

export default function HomePage() {
  const orderWaUrl = generateWhatsAppUrl(
    businessProfile.contacts[0].phone,
    "Halo Toko Jaya Berkah, saya mau pesan gas LPG. Mohon info ketersediaan dan estimasi pengirimannya."
  );
  const b2bWaUrl = buildB2BWhatsAppUrl("[Nama Usaha/Restoran/Warung]");

  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    additionalType: "https://schema.org/Store",
    name: businessProfile.name,
    description:
      "Agen dan distributor gas LPG resmi di Jalan Raya Kamasan Banjaran, RT.3/RW.9, Kabupaten Bandung, Jawa Barat 40377 (patokan Pertigaan Nagrak - Cangkuang). Melayani LPG 3 kg Tabung Melon, Bright Gas 5.5 kg, dan Bright Gas 12 kg untuk rumah tangga dan usaha.",
    image: `${SITE_URL}/images/hero-armada.webp`,
    url: SITE_URL,
    telephone: businessProfile.contacts[0].e164,
    hasMap: businessProfile.mapsUrl,
    priceRange: "$$",
    geo: {
      "@type": "GeoCoordinates",
      latitude: businessProfile.geo.lat,
      longitude: businessProfile.geo.lng,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: businessProfile.streetAddressSchema,
      addressLocality: "Kabupaten Bandung",
      addressRegion: "Jawa Barat",
      postalCode: businessProfile.postalCode,
      addressCountry: "ID",
    },
    areaServed: [...businessProfile.areaServedSchema],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [...businessProfile.hoursSchema.days],
        opens: businessProfile.hoursSchema.opens,
        closes: businessProfile.hoursSchema.closes,
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Katalog Produk Gas LPG Toko Jaya Berkah",
      itemListElement: lpgProducts.map((product) => ({
        "@type": "Offer",
        itemOffered: {
          // "@type": "Product",
          name: catalogSchemaNames[product.id] ?? product.shortName,
          description: product.summary,
          image: `${SITE_URL}${product.image}`,
          category: product.category,
        },
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessJsonLd),
        }}
      />

      {/* 1. Hero Section */}
      <section className="bg-surface-warm border-b border-surface-border py-10 sm:py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-surface-border bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-ink-secondary shadow-sm">
                <ShieldCheck
                  className="h-3.5 w-3.5 text-brand-accent shrink-0"
                  aria-hidden="true"
                />
                <span>{businessProfile.legalCategory}</span>
              </div>

              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.15] text-ink-primary">
                Suplai Gas LPG Resmi dengan Timbangan Akurat &amp; Pengiriman
                Tepat Waktu.
              </h1>

              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-xl">
                Melayani kebutuhan rumah tangga, warung pengecer,
                hingga kontrak pasokan rutin untuk restoran dan usaha Anda di area
                Banjaran, Soreang, Cimaung, Katapang, Kutawaringin, Margaasih, Margahayu, dan sekitarnya.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <a
                  href={orderWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Pesan gas LPG sekarang via WhatsApp Admin Toko Jaya Berkah"
                  className="inline-flex min-h-[48px] items-center justify-center gap-3 rounded-xl bg-surface-dark px-6 py-3 text-sm sm:text-base font-semibold text-white shadow-sm transition-all duration-200 hover:bg-slate-800 hover:-translate-y-0.5 active:scale-[0.98] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-dark focus-visible:ring-offset-2"
                >
                  <span>Pesan via WhatsApp</span>
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#22C55E] text-white">
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </a>

                <a
                  href={b2bWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Ajukan kontrak suplai B2B gas LPG via WhatsApp"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-surface-border bg-white px-6 py-3 text-sm sm:text-base font-semibold text-ink-primary transition-all duration-200 hover:bg-surface-subtle hover:-translate-y-0.5 active:scale-[0.98] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-dark focus-visible:ring-offset-2"
                >
                  <Building2
                    className="h-4 w-4 shrink-0 text-brand-accent"
                    aria-hidden="true"
                  />
                  <span>Ajukan Kontrak B2B</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-xs sm:text-sm text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Clock
                    className="h-4 w-4 text-brand-accent"
                    aria-hidden="true"
                  />
                  <span>{businessProfile.hours}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin
                    className="h-4 w-4 text-brand-accent"
                    aria-hidden="true"
                  />
                  <span>{businessProfile.shortAddress}</span>
                </span>
              </div>
            </div>

            {/* Hero Visual with explicit width/height */}
            <div className="lg:col-span-6">
              <div className="group relative overflow-hidden rounded-2xl border border-surface-border bg-white shadow-sm aspect-[16/10]">
                <Image
                  src="/images/hero-armada.webp"
                  alt="Armada pickup pengiriman Toko Jaya Berkah bermuatan tabung Bright Gas pink dan LPG 3 kg hijau melon bersegel resmi"
                  width={1280}
                  height={800}
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:transform-none"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust Pillars */}
      <section className="bg-surface py-12 sm:py-16 border-b border-surface-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Keunggulan Layanan
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-ink-primary">
                Standar Layanan Toko Jaya Berkah
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {trustPillars.map((item, idx) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={item.title} delayMs={idx * 70}>
                  <div className="group text-center flex flex-col items-center space-y-3 px-2">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-surface-subtle border border-surface-border text-brand-accent transition-transform duration-200 group-hover:-translate-y-1 group-hover:shadow-sm motion-reduce:transform-none">
                      <Icon
                        className="h-6 w-6 stroke-[1.75]"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-heading text-base sm:text-lg font-bold text-ink-primary">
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

      {/* 3. Katalog Produk Utama (Fokus 3 Kartu) */}
      <section
        id="produk"
        className="scroll-mt-20 bg-surface py-12 sm:py-16 lg:py-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Pilihan Tabung Resmi
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight uppercase text-ink-primary">
                Katalog Produk Utama
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                Tersedia layanan tukar tabung (refill) dan beli tabung perdana
                dengan jaminan segel resmi SPPBE.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {lpgProducts.map((product, idx) => (
              <ScrollReveal key={product.id} delayMs={idx * 90} className="flex">
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delayMs={180}>
            <div className="mt-10 flex justify-center">
              <Link
                href="/produk"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-surface-border bg-white px-5 py-2.5 text-sm font-semibold text-ink-primary transition-all duration-200 hover:bg-surface-subtle hover:-translate-y-0.5 active:scale-[0.98] motion-reduce:transform-none"
              >
                <span>Lihat Spesifikasi Teknis &amp; Skema Pembelian</span>
                <ArrowRight
                  className="h-4 w-4 text-brand-accent"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. Section Kemitraan & Kontrak Usaha B2B */}
      <section
        id="kemitraan-b2b"
        className="scroll-mt-20 bg-surface-warm border-y border-surface-border py-12 sm:py-16 lg:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <ScrollReveal className="lg:col-span-6 space-y-5">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  B2B Partnership
                </p>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight uppercase text-ink-primary">
                  Kemitraan &amp; Kontrak Usaha B2B
                </h2>
              </div>

              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                Penuhi kebutuhan pasokan gas restoran, kafe, katering, laundry,
                dan warung pengecer Anda dengan pengiriman terjadwal serta stok
                yang selalu terjaga.
              </p>

              <ul className="space-y-3 pt-1">
                {b2bBenefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-3 text-sm sm:text-base font-medium text-ink-primary"
                  >
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white border border-surface-border text-brand-accent">
                      <Check
                        className="h-3.5 w-3.5 stroke-[2.5]"
                        aria-hidden="true"
                      />
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href={b2bWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Konsultasi suplai gas LPG B2B via WhatsApp"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-surface-dark px-6 py-3 text-sm sm:text-base font-semibold text-white transition-all duration-200 hover:bg-slate-800 hover:-translate-y-0.5 active:scale-[0.98] motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface-dark focus-visible:ring-offset-2"
                >
                  <span>Konsultasi Suplai Usaha</span>
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#22C55E] text-white">
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </a>
                <Link
                  href="/tentang-kami"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-surface-border bg-white px-5 py-3 text-sm sm:text-base font-semibold text-ink-primary transition-all duration-200 hover:bg-surface-subtle active:scale-[0.98]"
                >
                  Pelajari SOP Keamanan
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={100} className="lg:col-span-6">
              <div className="group relative overflow-hidden rounded-2xl border border-surface-border bg-white shadow-sm aspect-[4/3]">
                <Image
                  src="/images/b2b-partnership.webp"
                  alt="Kemitraan suplai gas LPG B2B Toko Jaya Berkah untuk restoran, kafe, dan usaha kuliner"
                  width={1024}
                  height={768}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:transform-none"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 5. Area Jangkauan & Lokasi Pangkalan */}
      <section
        id="lokasi-kontak"
        className="scroll-mt-20 bg-surface py-12 sm:py-16 lg:py-24 border-b border-surface-border"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Info Column */}
            <ScrollReveal className="space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  Location &amp; Operational Hours
                </p>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold tracking-tight uppercase text-ink-primary">
                  Area Jangkauan &amp; Lokasi Gudang
                </h2>
                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                  Pilih kecamatan Anda di bawah ini untuk melihat estimasi
                  pengiriman dan langsung terhubung ke WhatsApp Admin.
                </p>
              </div>

              {/* Operational Hours Highlight Card */}
              <div className="rounded-2xl border border-surface-border bg-surface-subtle p-5 flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white border border-surface-border text-brand-accent">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-heading text-sm sm:text-base font-bold text-ink-primary">
                    Jam Operasional
                  </p>
                  <p className="text-sm text-ink-secondary">
                    {businessProfile.hours}
                  </p>
                </div>
              </div>

              {/* Interactive Service Areas */}
              <ServiceAreaInteractive />

              {/* Address & Contacts */}
              <div className="rounded-2xl border border-surface-border bg-white p-5 sm:p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin
                    className="h-5 w-5 shrink-0 text-brand-accent mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      Alamat Gudang / Toko
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-ink-primary">
                      {businessProfile.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone
                    className="h-5 w-5 shrink-0 text-brand-accent mt-0.5"
                    aria-hidden="true"
                  />
                  <div className="w-full">
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      WhatsApp Admin Resmi
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2.5">
                      {businessProfile.contacts.map((c) => (
                        <a
                          key={c.phone}
                          href={generateWhatsAppUrl(
                            c.phone,
                            "Halo Toko Jaya Berkah, saya mau tanya pengiriman gas LPG ke lokasi saya."
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Hubungi WhatsApp ${c.label} di nomor ${c.display}`}
                          className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-surface-border bg-surface-subtle px-3.5 py-2 text-sm font-semibold text-ink-primary transition-colors hover:bg-slate-100 active:scale-[0.98]"
                        >
                          <MessageCircle
                            className="h-4 w-4 text-[#16A34A]"
                            aria-hidden="true"
                          />
                          <span>
                            {c.display} ({c.label.split(" ")[1]})
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Map Facade Column */}
            <ScrollReveal delayMs={120}>
              <MapsFacade />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 6. FAQ Section (Accordion) */}
      <section className="bg-surface-subtle py-12 sm:py-16 lg:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center space-y-2 mb-8 sm:mb-10">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Pertanyaan Umum (FAQ)
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-ink-primary">
                Informasi Seputar Pemesanan &amp; Tabung
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary">
                Jawaban cepat untuk hal-hal yang paling sering ditanyakan
                pelanggan kami.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={80}>
            <FaqAccordion />
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
