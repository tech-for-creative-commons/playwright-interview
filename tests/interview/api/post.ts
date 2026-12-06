import { test, expect } from '@playwright/test';

test('POST — Create a new user', async ({ request }) => {

  const response = await request.post('https://reqres.in/api/users', {
    data: {
      name: 'Rahul Sharma',
      job:  'QA Engineer'
    }
  });

  // 201 = Created successfully
  expect(response.status()).toBe(201);

  const body = await response.json();

  // Verify response has the data we sent
  expect(body.name).toBe('Rahul Sharma');
  expect(body.job).toBe('QA Engineer');

  // Server should have generated an ID
  expect(body.id).toBeTruthy();
  console.log('New user created with ID:', body.id);
});