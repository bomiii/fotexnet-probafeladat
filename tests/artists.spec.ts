import { test, expect } from '@playwright/test';

test.describe('Artists oldal', () => {
  test('artists oldal betölt és lista megjelenik', async ({ page }) => {
    await page.goto('/artists');

    await expect(
      page.getByRole('heading', { name: 'Előadók' })
    ).toBeVisible();

    // legalább 1 elem
    const items = page.locator('li');
    await expect(items.first()).toBeVisible();
  });
});

test('keresés Enter lenyomására működik', async ({ page }) => {
  await page.goto('/artists');

  const input = page.getByPlaceholder('Keresés előadó nevére...');

  await input.fill('Szabo');
  await input.press('Enter');

  // URL frissül
  await expect(page).toHaveURL(/search=Szabo/);

  // találatok
  await expect(
    page.getByText(/album/)
  ).toBeVisible();
});

test('rendezés név szerint A–Z', async ({ page }) => {
  await page.goto('/artists');
  const select = page.locator('select');

  await select.selectOption('alpha-asc');

  const names = await page.locator('h4').allTextContents();
  const sorted = [...names].sort((a, b) => a.localeCompare(b));

  expect(names).toEqual(sorted);
});

test('rendezés album szám szerint csökkenő', async ({ page }) => {
  await page.goto('/artists');

  await page.locator('select').selectOption('album-desc');

  const albumTexts = await page.locator('p:text-matches("album")').allTextContents();
  const numbers = albumTexts.map(t => parseInt(t));

  const sorted = [...numbers].sort((a, b) => b - a);
  expect(numbers).toEqual(sorted);
});

test('nincs találat esetén üzenet jelenik meg', async ({ page }) => {
  await page.goto('/artists');

  const input = page.getByPlaceholder('Keresés előadó nevére...');
  await input.fill('Metallica');
  await input.press('Enter');

  await expect(
    page.getByText('Nincs találat a keresésre.')
  ).toBeVisible();
});

test('lapozás következő oldalra', async ({ page }) => {
  await page.goto('/artists');

  // második oldal
  await page.getByRole('button', { name: '2' }).click();

  await expect(page).toHaveURL(/page=2/);
});
