export type ProductVariant = "bright" | "melon";
export type ProductCategory = "Subsidi" | "Non-Subsidi";

export interface LpgProduct {
  id: string;
  name: string;
  shortName: string;
  badge: string;
  category: ProductCategory;
  categories: ProductCategory[];
  variant: ProductVariant;
  image: string;
  imageAlt: string;
  summary: string;
  targetUse: string;
  highlights: string[];
  specs: {
    emptyWeight: string;
    contentWeight: string;
    totalWeight: string;
    dimensions: string;
    valveType: string;
  };
  requiresIdCard?: boolean;
  showOnHome: boolean;
}

export const lpgProducts: LpgProduct[] = [
  {
    id: "lpg-3kg-subsidi",
    name: "LPG 3 kg Hijau Melon",
    shortName: "LPG 3 kg Subsidi",
    badge: "LPG 3 kg Subsidi",
    category: "Subsidi",
    categories: ["Subsidi"],
    variant: "melon",
    image: "/images/product-lpg-3kg.webp",
    imageAlt: "Tabung LPG 3 kg Subsidi hijau melon dengan segel resmi",
    summary:
      "Gas bersubsidi pemerintah khusus rumah tangga pra-sejahtera dan usaha mikro terdaftar.",
    targetUse: "Rumah tangga pra-sejahtera & usaha mikro terdaftar.",
    highlights: [
      "Isi bersih 3 kg • Berat total 8,0 kg",
      "Wajib menunjukkan KTP penerima manfaat",
      "Segel resmi SPPBE & lolos cek katup K3",
    ],
    specs: {
      emptyWeight: "5,0 kg",
      contentWeight: "3,0 kg",
      totalWeight: "8,0 kg",
      dimensions: "Ø 26 cm × T 36 cm",
      valveType: "Standard Domestic Valve SNI",
    },
    requiresIdCard: true,
    showOnHome: true,
  },
  {
    id: "bright-gas-5-5kg",
    name: "Bright Gas 5.5 kg Pink",
    shortName: "Bright Gas 5.5 kg",
    badge: "Bright Gas 5.5 kg",
    category: "Non-Subsidi",
    categories: ["Non-Subsidi"],
    variant: "bright",
    image: "/images/product-bright-5kg.webp",
    imageAlt: "Tabung gas Bright Gas 5.5 kg warna pink fuchsia bersegel resmi",
    summary:
      "Pilihan praktis dan ringan untuk dapur rumah tangga modern dengan perlindungan katup ganda.",
    targetUse: "Rumah tangga modern, pasangan muda, dan dapur ringkas.",
    highlights: [
      "Isi bersih 5,5 kg • Berat total 12,6 kg",
      "Teknologi Double Spindle Valve System",
      "Segel optik hologram resmi anti pemalsuan",
    ],
    specs: {
      emptyWeight: "7,1 kg",
      contentWeight: "5,5 kg",
      totalWeight: "12,6 kg",
      dimensions: "Ø 23,5 cm × T 46 cm",
      valveType: "Double Spindle Valve System",
    },
    showOnHome: true,
  },
  {
    id: "bright-gas-12kg",
    name: "Bright Gas 12 kg Pink",
    shortName: "Bright Gas 12 kg",
    badge: "Bright Gas 12 kg",
    category: "Non-Subsidi",
    categories: ["Non-Subsidi"],
    variant: "bright",
    image: "/images/product-bright-12kg.webp",
    imageAlt: "Tabung gas Bright Gas 12 kg warna pink fuchsia bersegel resmi",
    summary:
      "Kapasitas besar untuk keluarga, katering, restoran, dan kafe yang butuh pasokan stabil dan aman.",
    targetUse: "Keluarga besar, warung makan, kafe, dan usaha katering.",
    highlights: [
      "Isi bersih 12 kg • Berat total 27,0 kg",
      "Katup pengaman ganda mengurangi risiko bocor",
      "Mendukung kontrak suplai rutin B2B & grosir",
    ],
    specs: {
      emptyWeight: "15,0 kg",
      contentWeight: "12,0 kg",
      totalWeight: "27,0 kg",
      dimensions: "Ø 30 cm × T 56 cm",
      valveType: "Double Spindle Valve System",
    },
    showOnHome: true,
  },
];

export const variantStyles: Record<
  ProductVariant,
  {
    bgLight: string;
    border: string;
    badgeBg: string;
    textAccent: string;
    accentHex: string;
  }
> = {
  bright: {
    bgLight: "bg-gas-bright-light",
    border: "border-gas-bright-border",
    badgeBg: "bg-gas-bright",
    textAccent: "text-gas-bright",
    accentHex: "#DF1683",
  },
  melon: {
    // WCAG AA: teks putih selalu di atas #3F7D10 (gas-melon-dark), tidak pernah di atas #78BE20
    bgLight: "bg-gas-melon-light",
    border: "border-gas-melon-border",
    badgeBg: "bg-gas-melon-dark",
    textAccent: "text-gas-melon-dark",
    accentHex: "#3F7D10",
  },
};
