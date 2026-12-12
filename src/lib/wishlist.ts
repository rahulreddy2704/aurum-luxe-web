// Wishlist: slugs saved in localStorage. Every read and write is wrapped in try/catch
// (private mode and blocked storage throw). Changes are announced with WISHLIST_EVENT.
export const WISHLIST_KEY = 'aurum-wishlist';
export const WISHLIST_EVENT = 'aurum:wishlist';

export function readWishlist(): string[] {
  try {
    const value = JSON.parse(localStorage.getItem(WISHLIST_KEY) ?? '[]');
    return Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string') : [];
  } catch {
    return [];
  }
}

function write(list: string[]) {
  try { localStorage.setItem(WISHLIST_KEY, JSON.stringify(list)); } catch { /* storage unavailable: keep in memory only */ }
  window.dispatchEvent(new CustomEvent(WISHLIST_EVENT));
}

/** Adds or removes a piece. Returns true when it is now saved. */
export function toggleWishlist(slug: string): boolean {
  const list = readWishlist();
  const i = list.indexOf(slug);
  if (i >= 0) list.splice(i, 1); else list.push(slug);
  write(list);
  return i < 0;
}

export function removeWishlist(slug: string) {
  write(readWishlist().filter((s) => s !== slug));
}

/** Updates every heart / save button on the page and the nav count. */
export function syncWishlistUI() {
  const saved = new Set(readWishlist());
  document.querySelectorAll<HTMLElement>('[data-wish]').forEach((el) => {
    const on = saved.has(el.dataset.wish!);
    el.setAttribute('aria-pressed', String(on));
    el.dataset.saved = on ? 'true' : 'false';
    const label = on ? el.dataset.labelOn! : el.dataset.labelOff!;
    el.setAttribute('aria-label', label);
    const heart = el.querySelector('[data-heart]');
    if (heart) heart.textContent = on ? '♥' : '♡';
    const text = el.querySelector('[data-wish-text]');
    if (text) text.textContent = label;
  });
  document.querySelectorAll<HTMLElement>('[data-wish-count]').forEach((el) => (el.textContent = String(saved.size)));
}
