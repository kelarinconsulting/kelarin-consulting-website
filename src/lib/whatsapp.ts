export const KELARIN_WHATSAPP_NUMBER = "6281278990146";
export const KELARIN_WHATSAPP_DISPLAY = "+62 812-7899-0146";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${KELARIN_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
