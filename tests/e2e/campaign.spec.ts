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

test('settings persist and cancelling a restart keeps the bookmark', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Aloita kertomus' }).click();
  await page.getByRole('button', { name: 'Tauko ja asetukset' }).click();
  await page.getByLabel('Mykistä', { exact: true }).check();
  await page.getByLabel('Tarina-apu', { exact: false }).check();
  for (const name of ['Äänenvoimakkuus', 'Musiikki', 'Tehosteet']) {
    await page.getByRole('slider', { name, exact: true }).focus();
    await page.keyboard.press('Home');
    await page.keyboard.press('ArrowRight');
  }
  await expect(page.getByRole('link', { name: /Alkuperäisteos/ })).toHaveAttribute(
    'href',
    'https://www.gutenberg.org/ebooks/11940',
  );
  await page.getByRole('button', { name: 'Palaa alkusivulle' }).click();
  await page.reload();
  await page.getByRole('button', { name: 'Asetukset', exact: true }).click();
  await expect(page.getByLabel('Mykistä', { exact: true })).toBeChecked();
  await expect(page.getByLabel('Tarina-apu', { exact: false })).toBeChecked();
  for (const name of ['Äänenvoimakkuus', 'Musiikki', 'Tehosteet'])
    await expect(page.getByRole('slider', { name, exact: true })).toHaveValue('0.05');
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Aloita alusta' }).click();
  await page.getByRole('button', { name: 'Peruuta' }).click();
  await page.getByRole('button', { name: 'Jatka tallennuksesta' }).click();
  await expect(page.getByRole('heading', { name: 'Kuusi karkulaista' })).toBeVisible();
});
