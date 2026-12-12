// Validation for the appointment form. Returns an error message key, or '' when valid.
// Pure functions so the rules can be read and tested in one place.
export const PHONE_RE = /^[6-9]\d{9}$/;
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateName(v: string): boolean {
  return v.trim().length >= 2;
}

export function validatePhone(v: string): boolean {
  return PHONE_RE.test(v.replace(/\s+/g, ''));
}

export function validateEmail(v: string): boolean {
  return v.trim() === '' || EMAIL_RE.test(v.trim());
}

/** A visit date must be today or later, and not a Monday (the showroom is closed). */
export function validateDate(iso: string, todayIso: string): '' | 'required' | 'past' | 'monday' {
  if (!iso) return 'required';
  if (iso < todayIso) return 'past';
  const [y, m, d] = iso.split('-').map(Number);
  if (new Date(y, m - 1, d).getDay() === 1) return 'monday';
  return '';
}

/** Today's date in local time as YYYY-MM-DD (matches the date input's value format). */
export function localToday(now = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}
