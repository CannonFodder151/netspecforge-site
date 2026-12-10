import { test, expect } from '@playwright/test';

const pages = ['/', '/features.html', '/pricing.html', '/docs.html', '/screenshots.html'];

for (const p of pages) {
  test(`page loads: ${p}`, async ({ page }) => {
    await page.goto(p);
    await expect(page).toHaveTitle(/NetSpecForge/i);
    await expect(page.locator('.trust')).toHaveCount(0);
    const imgs = page.locator('img');
    const n = await imgs.count();
    if (n > 0) {
      await expect(imgs.first()).toBeVisible();
    }
  });
}

test('navigation works', async ({ page }) => {
  await page.goto('/');
  await page.click('a[href="index.html#features"]');
  await expect(page.locator('#features')).toBeVisible();
  await page.goto('docs.html');
  await expect(page).toHaveURL(/docs\.html/);
  await page.goto('screenshots.html');
  await expect(page).toHaveURL(/screenshots\.html/);
  await page.goto('index.html');
  await expect(page).toHaveURL(/index\.html$/);
});

test('screenshots page has images', async ({ page }) => {
  await page.goto('/screenshots.html');
  const imgs = page.locator('img');
  await expect(imgs).not.toHaveCount(0);
});

test('trust section absent on all pages', async ({ page }) => {
  for (const p of pages) {
    await page.goto(p);
    await expect(page.locator('.trust')).toHaveCount(0);
  }
});