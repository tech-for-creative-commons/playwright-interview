import { expect, test } from '@playwright/test';

test('Verify new order appears in order list', async ({ page, request }) => {

  // Step 1: Create order via API — fast, no UI clicks needed
  const apiResponse = await request.post('/api/orders', {
    // headers: { 'Authorization': `Bearer ${process.env.API_TOKEN}` },
    data:    { product: 'Selenium Course', amount: 4999 }
  });
  const order   = await apiResponse.json();
  const orderId = order.id;

  // Step 2: Open UI and verify the order appears on screen
  await page.goto('/orders');
  await expect(page.locator(`#order-row-${orderId}`)).toBeVisible();
  await expect(page.locator(`#order-row-${orderId} .status`)).toHaveText('Pending');
});

// Why this is powerful: In a pure UI test, creating an order requires: 
// login → navigate to products → search → add to cart → checkout → fill address → pay. 
// That is 7+ steps. With API setup, it is 1 API call. 
// Your test becomes faster and focused only on what actually matters —
// verifying the UI display.
