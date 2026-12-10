import { expect, test } from '@playwright/test';

test('the production build opens as an honest Finnish placeholder without browser errors', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('requestfailed', (request) => errors.push(`Failed request: ${request.url()}`));

  await page.goto('/');

  await expect(page).toHaveTitle('Super Jukola Bros.');
  await expect(page.locator('html')).toHaveAttribute('lang', 'fi');
  await expect(page.getByRole('heading', { name: 'Super Jukola Bros.', level: 1 })).toBeVisible();
  await expect(page.getByRole('status')).toContainText('Pelattavaa sisältöä ei vielä ole.');
  await expect(page.getByRole('link', { name: /Lue alkuperäisteos/ })).toHaveAttribute(
    'href',
    'https://www.gutenberg.org/ebooks/11940',
  );
  expect(errors).toEqual([]);
});

test('the project description opens and closes with the keyboard', async ({ page }) => {
  await page.goto('/');

  const summary = page.locator('summary');
  const description = page.getByText('Jukolasta Impivaaraan ja takaisin.', { exact: false });

  await expect(description).toBeHidden();
  await page.keyboard.press('Tab');
  await expect(summary).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(description).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(description).toBeHidden();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: /Lue alkuperäisteos/ })).toBeFocused();
});
