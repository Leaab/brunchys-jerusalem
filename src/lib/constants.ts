export const WHATSAPP_NUMBER = "972587047337";
export const WHATSAPP_DISPLAY = "058-704-7337";
export const INSTAGRAM_HANDLE = "@brunchys_";
export const INSTAGRAM_URL = "https://www.instagram.com/brunchys_/";
export const DELIVERY_FEE = 40;
export const BUSINESS_NAME = "Brunchy's";
export const TAGLINE = "Le brunch que vous rêvez de recevoir ✨";

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
