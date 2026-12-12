// Builds WhatsApp links. Used by the piece QuickView, the wishlist drawer and the appointment form.
export function whatsappUrl(number: string, text: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
