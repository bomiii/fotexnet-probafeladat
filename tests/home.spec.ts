import { test, expect } from '@playwright/test';

test.describe('Főoldal', () => {
  test('főoldal betölt és alap elemek látszanak', async ({ page }) => {
    await page.goto('/');

    // Header - logo
    await expect(
      page.getByAltText('Logo')
    ).toBeVisible();

    // Footer
    await expect(
      page.getByText(/Fotexnet Kft/)
    ).toBeVisible();

    // Szekciók
    await expect(page.getByRole('heading', { name: '1. szekció' })).toBeVisible();
    await expect(page.getByRole('heading', { name: '5. szekció' })).toBeVisible();
  });
});
