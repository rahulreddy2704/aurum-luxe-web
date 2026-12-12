// Builds WhatsApp links. Used by the piece QuickView, the wishlist drawer and the appointment form.
export function whatsappUrl(number: string, text: string): string {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

// A piece or occasion chosen elsewhere on the page pre-fills the appointment form.
export const APPOINTMENT_EVENT = 'aurum:appointment';
export interface AppointmentPrefill { occasion?: string; note?: string }
export function prefillAppointment(detail: AppointmentPrefill) {
  window.dispatchEvent(new CustomEvent(APPOINTMENT_EVENT, { detail }));
}
