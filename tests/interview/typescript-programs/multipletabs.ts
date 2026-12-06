import { test, expect } from '@playwright/test';

test('handle multiple tabs', async ({ page, context }) => {
  await page.goto('https://example.com');

  // Start waiting for the new page event before clicking
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.getByRole('link', { name: 'Open New Tab' }).click(),
  ]);

  await newPage.waitForLoadState();
  await expect(newPage).toHaveTitle(/New Tab Title/);
  await newPage.close();
});
