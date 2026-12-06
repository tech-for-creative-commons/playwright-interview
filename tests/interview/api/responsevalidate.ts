import { test, expect } from '@playwright/test';
// After parsing the response body, you can check individual fields, data types, array lengths, 
// and nested objects. For complex schemas, use a library like zod or ajv.

test('Verify full API response structure', async ({ request }) => {

  const response = await request.get('https://reqres.in/api/users?page=1');
  expect(response.status()).toBe(200);

  const body = await response.json();

  // Check top-level fields exist
  expect(body).toHaveProperty('data');
  expect(body).toHaveProperty('total');
  expect(body).toHaveProperty('per_page');

  // Check data is an array with items
  expect(Array.isArray(body.data)).toBe(true);
  expect(body.data.length).toBeGreaterThan(0);

  // Check structure of first user in the array
  const firstUser = body.data[0];
  expect(firstUser).toHaveProperty('id');
  expect(firstUser).toHaveProperty('email');
  expect(firstUser).toHaveProperty('first_name');

  // Check data types
  expect(typeof firstUser.id).toBe('number');
  expect(typeof firstUser.email).toBe('string');

  // Check email format using regex
  expect(firstUser.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
});


// Interview tip: When asked about API testing,
//  always mention — "I verify the status code, the response body structure, 
// the data types of fields, and for arrays I check that the length is as expected.
//  For critical APIs I also verify the response time is within acceptable limits."
