import { test, expect } from '@playwright/test';

// PUT — update existing record
test('PUT — Update user details', async ({ request }) => {
  const response = await request.put('https://reqres.in/api/users/2', {
    data: {
      name: 'Rahul Sharma',
      job:  'Senior QA'
    }
  });
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.job).toBe('Senior QA');
});

// DELETE — remove a record
test('DELETE — Remove a user', async ({ request }) => {
  const response = await request.delete('https://reqres.in/api/users/2');

  // 204 = No Content — deleted successfully
  expect(response.status()).toBe(204);
});