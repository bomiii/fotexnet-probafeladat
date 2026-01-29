import { test, expect } from '@playwright/test';

test.describe('Mobil menü', () => {
  test('hamburger menü megnyílik és bezáródik', async ({ page }) => {
    // Mobil viewport
    await page.setViewportSize({ width: 375, height: 812 });

    // Főoldal betöltése
    await page.goto('/');

    // 🔹 Hamburger ikon (data-testid)
    const menuButton = page.getByTestId('hamburger-button');
    await menuButton.waitFor({ state: 'visible' });
    await menuButton.click();

    // 🔹 Mobil menü megjelenik
    const mobileMenu = page.getByTestId('mobile-menu');
    await expect(mobileMenu).toBeVisible();

    // 🔹 Menü linkre kattintás (Előadók)
    const artistsLink = page.getByRole('link', { name: 'Előadók' });
    await artistsLink.click();

    // 🔹 Menü bezáródik
    await expect(mobileMenu).not.toBeVisible();
  });
});
