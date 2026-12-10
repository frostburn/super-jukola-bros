import { test, expect } from '@playwright/test';
test('enter, search, pause and resume the production game with the keyboard', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('requestfailed', (r) => errors.push(r.url()));
  await page.goto('/');
  await expect(page).toHaveTitle('Super Jukola Bros.');
  await page.getByRole('button', { name: 'Aloita kertomus' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { name: 'Kuusi karkulaista' })).toBeVisible();
  for (const k of ['ArrowRight', 'ArrowRight', 'ArrowDown', 'ArrowRight', 'e'])
    await page.keyboard.press(k);
  await expect(page.getByRole('status')).toContainText('savupatsas');
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByLabel('Tarina-apu', { exact: false }).check();
  await page.keyboard.press('Escape');
  await page.reload();
  await page.getByRole('button', { name: 'Jatka tallennuksesta' }).click();
  await expect(page.locator('.maphead')).toContainText('Savu');
  await expect(page.locator('html')).toHaveAttribute('lang', 'fi');
  expect(errors).toEqual([]);
});
