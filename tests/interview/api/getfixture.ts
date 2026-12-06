import { test, expect } from '@playwright/test';

test('GET — Verify user data is returned correctly', async ({ request }) => {

  // Send GET request
  const response = await request.get('https://reqres.in/api/users/1');

  // Verify status code is 200
  expect(response.status()).toBe(200);

  // Parse the JSON response body
  const body = await response.json();

  // Verify the response data
  expect(body.data.id).toBe(1);
  expect(body.data.email).toBeTruthy();
  console.log('User email:', body.data.email);
});