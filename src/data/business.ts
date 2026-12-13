export const businessProfile = {
  name: "Toko Jaya Berkah",
  tagline: "Agen & Distributor Gas LPG Resmi",
  legalCategory: "Distribusi Gas LPG Resmi • Banjaran – Soreang",
  address:
    "Jl. Raya Kamasan Banjaran, RT.3/RW.9, Kab. Bandung, Jawa Barat 40377",
  shortAddress: "Jl. Raya Kamasan Banjaran, RT.3/RW.9, Kab. Bandung",
  streetAddressSchema: "Jalan Raya Kamasan Banjaran, RT.3/RW.9",
  postalCode: "40377",
  landmarkNote: "Pertigaan Nagrak - Cangkuang",
  hours: "Senin – Minggu, 06.00 – 21.00 WIB",
  hoursSchema: {
    opens: "06:00",
    closes: "21:00",
    days: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
  },
  contacts: [
    {
      label: "Admin 1 (Utama)",
      display: "0812 1483 5745",
      e164: "+6281214835745",
      phone: "6281214835745",
      waBase: "https://wa.me/6281214835745",
    },
    {
      label: "Admin 2 (Alternatif)",
      display: "0821 3064 2732",
      e164: "+6282130642732",
      phone: "6282130642732",
      waBase: "https://wa.me/6282130642732",
    },
  ],
  serviceAreas: [
    { name: "Banjaran", note: "Radius depot utama • antar cepat" },
    { name: "Soreang", note: "Rumah tangga, resto & perkantoran" },
    { name: "Cangkuang", note: "Pengiriman reguler & ekspres" },
    { name: "Nagrak", note: "Pengiriman reguler & ekspres" },
    { name: "Pameungpeuk", note: "Jadwal antar harian" },
    { name: "Katapang", note: "Suplai warung & kuliner" },
  ],
  areaServedSchema: [
    "Banjaran",
    "Soreang",
    "Cangkuang",
    "Kamasan",
    "Kabupaten Bandung",
  ],
  geo: {
    lat: -7.0440364,
    lng: 107.5595538,
  },
  mapsUrl:
    "https://www.google.com/maps/@-7.0440364,107.5595538,686a,75y,194.25h,86.65t/data=!3m7!1e1!3m5!1spnFuislrwdYfo85SNeJjqw!2e0!6shttps:%2F%2Fstreetviewpixels-pa.clients6.google.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D3.354995770746797%26panoid%3DpnFuislrwdYfo85SNeJjqw%26yaw%3D194.2493591946048!7i16384!8i8192?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D",
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=-7.0440364,107.5595538",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=-7.0440364,107.5595538&t=&z=17&ie=UTF8&iwloc=&output=embed",
} as const;

export const faqItems = [
  {
    id: "refill-vs-perdana",
    question: "Apa bedanya beli tabung perdana dengan tukar tabung (refill)?",
    answer:
      "Tukar tabung (refill) berarti Anda menukar tabung kosong yang sudah dimiliki dengan tabung baru tersegel penuh, sehingga hanya membayar harga isi gas. Beli tabung perdana ditujukan bagi pelanggan yang belum memiliki tabung kosong (harga mencakup unit tabung baja resmi beserta isi gasnya).",
  },
  {
    id: "garansi-segel-bocor",
    question: "Bagaimana jika segel rusak atau tabung terindikasi bocor saat diterima?",
    answer:
      "Setiap tabung melewati pengecekan fisik, segel resmi SPPBE, karet seal, dan uji kebocoran sebelum diserahkan. Apabila ditemukan kendala segel atau kebocoran pada katup saat pengiriman atau pemasangan awal, kami berikan garansi tukar unit langsung tanpa biaya tambahan.",
  },
  {
    id: "minimal-order",
    question: "Berapa minimal order untuk layanan antar dan gratis ongkir?",
    answer:
      "Untuk radius dekat sekitar Jl. Raya Kamasan Banjaran (RT.3/RW.9), pemesanan mulai 1 tabung non-subsidi sudah dapat dilayani kurir kami. Untuk wilayah Banjaran, Soreang, Katapang, Cangkuang, dan Pameungpeuk, gratis ongkir berlaku sesuai jarak dan kuota order — silakan konfirmasi titik lokasi melalui WhatsApp Admin.",
  },
  {
    id: "syarat-lpg-3kg",
    question: "Apa syarat pembelian LPG 3 kg Subsidi (Tabung Melon)?",
    answer:
      "Sesuai regulasi resmi pemerintah, LPG 3 kg Subsidi diperuntukkan khusus bagi rumah tangga pra-sejahtera, usaha mikro, nelayan, dan petani sasaran yang terdaftar. Pembelian wajib menunjukkan/menyertakan fotokopi atau data KTP penerima manfaat.",
  },
] as const;
