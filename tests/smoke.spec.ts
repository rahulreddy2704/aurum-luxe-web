import { test, expect } from '@playwright/test';

// Starter test. Extend as sections are built (filters, quick-view, EMI maths, form validation, mobile menu).
test('home page loads with title and hero', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Aurum/);
  await expect(page.locator('h1')).toBeVisible();
});

test('no console errors on load', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await page.goto('/');
  expect(errors).toEqual([]);
});
