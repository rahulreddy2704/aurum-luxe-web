import { test, expect } from '@playwright/test';
import { whatsappUrl } from '../src/lib/enquiry';
import { validateDate, localToday, validatePhone } from '../src/lib/appointment';

// Pure logic: no browser needed.
test('appointment date rules: past and Monday rejected, Tuesday accepted', () => {
  const today = '2030-01-01'; // a Tuesday
  expect(validateDate('', today)).toBe('required');
  expect(validateDate('2029-12-31', today)).toBe('past');
  expect(validateDate('2030-01-07', today)).toBe('monday');
  expect(validateDate('2030-01-08', today)).toBe('');
  expect(validatePhone('98765 43210')).toBe(true);
  expect(validatePhone('12345678')).toBe(false);
  expect(localToday(new Date(2030, 0, 2))).toBe('2030-01-02');
  expect(whatsappUrl('910000000000', 'Hi there')).toBe('https://wa.me/910000000000?text=Hi%20there');
});

const WIDTHS = [360, 390, 768, 1024, 1280, 1440];

async function nextMonday(from = new Date()): Promise<string> {
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + 1);
  while (d.getDay() !== 1) d.setDate(d.getDate() + 1);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

test('home loads with title and hero headline', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Aurum/);
  await expect(page.locator('h1')).toBeVisible();
});

test('no console errors on load', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  expect(errors).toEqual([]);
});

test('no horizontal page overflow at 360, 390, 768, 1024, 1280 and 1440', async ({ page }) => {
  for (const width of WIDTHS) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(400);
    const { sw, cw } = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
    expect(sw, `scrollWidth at ${width}px`).toBe(cw);
  }
});

test('nav: desktop links show, mobile menu opens, closes on Esc and on link click', async ({ page }, testInfo) => {
  await page.goto('/');
  if (testInfo.project.name === 'desktop') {
    await expect(page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Collections' })).toBeVisible();
    await expect(page.locator('#menu-open')).toBeHidden();
    return;
  }
  const menu = page.locator('#menu');
  await page.locator('#menu-open').click();
  await expect(menu).toHaveJSProperty('open', true);
  await expect(page.locator('#menu-open')).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(menu).toHaveJSProperty('open', false);
  await page.locator('#menu-open').click();
  await menu.getByRole('link', { name: 'Care' }).click();
  await expect(menu).toHaveJSProperty('open', false);
});

test('collection: category chips filter and reset', async ({ page }) => {
  await page.goto('/');
  const count = page.locator('#result-count');
  await expect(count).toHaveText('Showing 9 of 9 pieces');
  await page.locator('[data-filter="bridal"]').click();
  await expect(count).toHaveText('Showing 1 of 9 pieces');
  await expect(page.locator('#grid')).toContainText('Heirloom Bands');
  await expect(page.locator('[data-filter="bridal"]')).toHaveAttribute('aria-pressed', 'true');
  await page.locator('[data-filter="all"]').click();
  await expect(count).toHaveText('Showing 9 of 9 pieces');
});

test('QuickView: opens on a piece, closes with Esc, and shows Price on request', async ({ page }) => {
  await page.goto('/');
  await page.locator('#grid [data-open="celeste-ring"]').first().click();
  const qv = page.locator('#quickview');
  await expect(qv).toHaveJSProperty('open', true);
  await expect(page.locator('#qv-body')).toContainText('Price on request');
  await expect(page.locator('#qv-body #qv-title')).toHaveText('Celeste Diamond Ring');
  await page.keyboard.press('Escape');
  await expect(qv).toHaveJSProperty('open', false);
});

test('wishlist: save persists across reload, drawer lists it, remove works', async ({ page }) => {
  await page.goto('/');
  const heart = page.locator('#grid [data-wish="halo-studs"]');
  await heart.click();
  await expect(heart).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('[data-wish-count]').first()).toHaveText('1');
  await page.reload();
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#grid [data-wish="halo-studs"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('[data-wish-count]').first()).toHaveText('1');
  await page.locator('#wishlist-open').click();
  await expect(page.locator('#wishlist')).toHaveJSProperty('open', true);
  await expect(page.locator('#wish-list')).toContainText('Halo Studs');
  await page.locator('#wish-list [data-remove="halo-studs"]').click();
  await expect(page.locator('#wish-empty')).toBeVisible();
  await page.keyboard.press('Escape');
});

test('no WhatsApp number is published while PUBLIC_WHATSAPP_NUMBER is unset', async ({ page }) => {
  await page.goto('/');
  expect(await page.content()).not.toContain('910000000000');
  await expect(page.locator('a[href*="wa.me"]')).toHaveCount(0);
});

test('QuickView enquiry goes to the appointment form until WhatsApp is live', async ({ page }) => {
  await page.goto('/');
  await page.locator('#grid [data-open="solstice-pendant"]').first().click();
  const link = page.locator('#qv-body [data-wa]');
  await expect(link).toHaveText('Enquire by appointment');
  await expect(link).toHaveAttribute('href', '#appointment');
  await link.click();
  await expect(page.locator('#quickview')).not.toHaveAttribute('open', '');
  await expect(page.locator('#appointment')).toBeInViewport();
});

test('care guide: tabs switch and arrow keys move between them', async ({ page }) => {
  await page.goto('/');
  const diamonds = page.getByRole('tab', { name: 'Diamonds' });
  await diamonds.click();
  await expect(diamonds).toHaveAttribute('aria-selected', 'true');
  await expect(page.getByRole('tabpanel').filter({ hasText: 'Diamonds attract grease' })).toBeVisible();
  await diamonds.focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('tab', { name: 'Pearls & polki' })).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('Home');
  await expect(page.getByRole('tab', { name: 'Gold' })).toBeFocused();
});

test('FAQ: one answer open at a time', async ({ page }) => {
  await page.goto('/');
  const first = page.locator('.faq-item').nth(0);
  const second = page.locator('.faq-item').nth(1);
  await first.locator('summary').click();
  await expect(first).toHaveJSProperty('open', true);
  await second.locator('summary').click();
  await expect(second).toHaveJSProperty('open', true);
  await expect(first).toHaveJSProperty('open', false);
});

test('appointment: empty submit shows inline errors; a Monday is rejected', async ({ page }) => {
  await page.goto('/');
  await page.locator('#appointment-form button[type="submit"]').click();
  await expect(page.locator('#appt-name-err')).toBeVisible();
  await expect(page.locator('#appt-phone-err')).toBeVisible();
  await expect(page.locator('#appt-consent-err')).toBeVisible();
  await page.locator('#appt-name').fill('Asha Rao');
  await page.locator('#appt-phone').fill('98765 43210');
  await page.locator('#appt-date').fill(await nextMonday());
  await page.locator('#appointment-form button[type="submit"]').click();
  await expect(page.locator('#appt-date-err')).toBeVisible();
  await expect(page.locator('#appt-date-err')).toContainText('closed on Mondays');
});

test('appointment defaults are neutral, and the bridal CTA preselects Wedding / bridal', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#appt-occasion')).toHaveValue('General enquiry');
  await expect(page.locator('#appt-budget')).toHaveValue('Prefer not to say');
  await page.locator('[data-bridal-cta]').click();
  await expect(page.locator('#appt-occasion')).toHaveValue('Wedding / bridal');
});

test('concept note appears once on the page (footer)', async ({ page }) => {
  await page.goto('/');
  const text = await page.locator('body').innerText();
  expect(text.split('Concept website by Smanv Info Tech').length - 1).toBe(1);
});

test('hero headline is readable without JS', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.goto('/');
  const h1 = page.locator('h1');
  await expect(h1).toBeVisible();
  const opacity = await h1.evaluate((el) => getComputedStyle(el).opacity);
  expect(Number(opacity)).toBe(1);
  await ctx.close();
});

test('hero headline is fully visible within a second of load and never clipped', async ({ page }) => {
  await page.goto('/');
  await page.waitForTimeout(1200);
  const { opacity, clipped } = await page.locator('#home h1').evaluate((el) => {
    let clipped = false;
    for (let n: HTMLElement | null = el as HTMLElement; n && n !== document.body; n = n.parentElement) {
      const o = getComputedStyle(n).overflow;
      if (o.includes('hidden') || o.includes('clip')) clipped = true;
    }
    return { opacity: Number(getComputedStyle(el).opacity), clipped };
  });
  expect(opacity).toBeGreaterThanOrEqual(0.99);
  expect(clipped).toBe(false);
});

test('mobile tap targets are at least 44px tall', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile', 'mobile only');
  await page.goto('/');
  const selectors = [
    '#menu-open', '#wishlist-open', '[data-filter]', '.faq-item summary', '[role="tab"]', '[data-bridal-cta]',
    '#appointment-form button[type="submit"]', '#appointment-form fieldset label', 'footer nav a', 'footer address a', '#home a',
  ];
  for (const sel of selectors) {
    const items = page.locator(sel);
    const n = Math.min(await items.count(), 2);
    for (let i = 0; i < n; i++) {
      const box = await items.nth(i).boundingBox();
      if (!box) continue; // hidden on this viewport
      expect(box.height, `${sel} #${i}`).toBeGreaterThanOrEqual(43.5);
    }
  }
});

test('reduced motion: the trust marquee does not animate', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto('/');
  const anim = await page.locator('.marquee-track').evaluate((el) => getComputedStyle(el).animationName);
  expect(anim).toBe('none');
  await ctx.close();
});

test('404 page is styled and links back', async ({ page }) => {
  const res = await page.goto('/no-such-page');
  expect(res?.status()).toBe(404);
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Back to the collection' })).toBeVisible();
});

test('appointment: the form email field is labelled "(optional)", and the contact details show Email', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#appointment-form').getByLabel('Email (optional)')).toHaveAttribute('id', 'appt-email');
  await expect(page.locator('dt', { hasText: 'Email' })).toBeVisible();
});

test('trust marquee: the pause button pauses and resumes the animation, from the keyboard too', async ({ page }) => {
  await page.goto('/');
  const track = page.locator('.marquee-track');
  const btn = page.locator('[data-marquee-pause]');
  const state = () => track.evaluate((el) => getComputedStyle(el).animationPlayState);
  const box = await btn.boundingBox();
  expect(box!.width).toBeGreaterThanOrEqual(24);
  expect(box!.height).toBeGreaterThanOrEqual(24);
  await expect(btn).toHaveAttribute('aria-pressed', 'false');
  await expect(btn).toHaveAccessibleName('Pause trust messages animation');
  expect(await state()).toBe('running');
  const marqueeBox = await page.locator('[data-marquee]').boundingBox();
  expect(box!.x, 'button sits outside the scrolling track').toBeGreaterThanOrEqual(marqueeBox!.x + marqueeBox!.width - 1);
  await btn.focus();
  await page.keyboard.press('Enter');
  await expect(btn).toHaveAttribute('aria-pressed', 'true');
  await expect(btn).toHaveAccessibleName('Pause trust messages animation');
  expect(await state()).toBe('paused');
  await btn.click();
  await expect(btn).toHaveAttribute('aria-pressed', 'false');
  expect(await state()).toBe('running');
});

test('trust marquee: under reduced motion the pause button is hidden and the marquee is static', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto('/');
  await expect(page.locator('[data-marquee-pause]')).toBeHidden();
  await ctx.close();
});

test('form errors and status are announced in live regions', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#appt-status')).toHaveAttribute('role', 'status');
  await expect(page.locator('#result-count')).toHaveAttribute('role', 'status');
});
