export const DEFAULT_WHATSAPP_PHONE = "6281214835745";
export const SECONDARY_WHATSAPP_PHONE = "6282130642732";

export function generateWhatsAppUrl(
  phone: string = DEFAULT_WHATSAPP_PHONE,
  message: string
): string {
  const sanitizedPhone = phone.replace(/[^\d]/g, "");
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${sanitizedPhone}?text=${encodedMessage}`;
}

export function buildProductWhatsAppUrl(
  productName: string,
  area: string = "Banjaran / Soreang / Cangkuang",
  phone: string = DEFAULT_WHATSAPP_PHONE
): string {
  const message = `Halo Toko Jaya Berkah, saya mau tanya harga dan ketersediaan ${productName}. Lokasi saya di ${area}.`;
  return generateWhatsAppUrl(phone, message);
}

export function buildB2BWhatsAppUrl(
  businessName: string = "[Nama Usaha/Restoran/Warung]",
  phone: string = DEFAULT_WHATSAPP_PHONE
): string {
  const message = `Halo Toko Jaya Berkah, saya ingin konsultasi mengenai suplai rutin gas LPG untuk usaha ${businessName}.`;
  return generateWhatsAppUrl(phone, message);
}
