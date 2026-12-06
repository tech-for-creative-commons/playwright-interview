import { expect, test } from '@playwright/test';

// Notice how login is done via API — not through the UI.
// This saves time and makes the test focused only on the checkout flow itself. 
// Always use API for setup when possible.

test('Complete checkout flow', async ({ page, request }) => {

  // Step 1: Login via API (faster than UI login)
  const loginRes = await request.post('/api/login', {
    data: { email: 'user@test.com', password: 'Test@123' }
  });
  const { token } = await loginRes.json();

  // Step 2: Set auth token in browser
  await page.goto('/products');
  await page.evaluate(t => localStorage.setItem('token', t), token);
  await page.reload();

  // Step 3: Search and add product
  await page.fill('#search-box', 'Selenium Course');
  await page.press('#search-box', 'Enter');
  await page.locator('.product-card').first().locator('.add-to-cart').click();
  await expect(page.locator('.cart-count')).toHaveText('1');

  // Step 4: Checkout
  await page.click('#cart-icon');
  await page.click('#proceed-to-checkout');
  await page.fill('#delivery-address', '123 Test Street, Ahmedabad');

  // Step 5: Place order and verify
  const [response] = await Promise.all([
    page.waitForResponse('**/api/orders'),
    page.click('#place-order-btn')
  ]);
  expect(response.status()).toBe(201);
  await expect(page.locator('.order-success-msg')).toBeVisible();
});