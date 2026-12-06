import { test, expect } from '@playwright/test';

test('mock API response in UI test', async ({ page }) => {
  // Intercept the API call and return mock JSON
  await page.route('**/api/users', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([{ id: 1, name: 'Test User' }]),
    });
  });

  await page.goto('https://example.com/users');
  await expect(page.getByText('Test User')).toBeVisible();
});


// Network interception lets you intercept any network request your page makes and 
// return fake data instead of hitting the real server. 
// This is useful for testing specific UI states without depending on the backend.
// When to use mocking: Use it when the real API is slow, unreliable, or not yet built.
//  Also useful for testing error states — like "what happens when the API returns a 500 error" 
//  — which is hard to reproduce with a real server.


test('mock API response for courses', async ({ page }) => {

  // Mock an API — return fake response instead of real server
  await page.route('**/api/courses', route => {
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([
        { id: 1, name: 'Selenium Course', price: 4999 },
        { id: 2, name: 'Playwright Course', price: 5999 }
      ])
    });
  });

  // Now when page loads, it shows your fake data
  await page.goto('/courses');
  await expect(page.locator('.course-card')).toHaveCount(2);

  // Block all image requests to speed up tests
  await page.route('**/*.{png,jpg,jpeg,gif,webp}', route => route.abort());
});



// Use route interception to simulate server errors and then verify the UI 
// shows a proper error message to the user.

test('Shows error message when API fails', async ({ page }) => {

  // Make the products API return a 500 server error
  await page.route('**/api/products', route => {
    route.fulfill({ status: 500, body: 'Internal Server Error' });
  });

  await page.goto('/products');

  // UI should show a user-friendly error message
  await expect(page.locator('.error-banner')).toBeVisible();
  await expect(page.locator('.error-banner')).toContainText('Something went wrong');

  // A retry button should appear
  await expect(page.locator('button.retry')).toBeVisible();
});

test('Shows 404 message when product not found', async ({ page }) => {
  await page.route('**/api/products/999', route => {
    route.fulfill({ status: 404, body: 'Not Found' });
  });
  await page.goto('/products/999');
  await expect(page.locator('.not-found-msg')).toBeVisible();
});

