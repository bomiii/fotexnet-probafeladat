import { test, expect } from '@playwright/test';

test('desktop menü – Előadók oldalra navigál', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');

  await page.getByRole('link', { name: 'Előadók' }).click();

  await expect(page).toHaveURL('/artists');
});
