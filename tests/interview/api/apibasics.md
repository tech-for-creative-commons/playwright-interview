HTTP Status codes to remember: 
200 = OK, 201 = Created, 204 = No Content (delete success)
400 = Bad Request, 401 = Unauthorized, 404 = Not Found
500 = Server Error.

Yes. Playwright has a built-in request object that lets you send HTTP requests — GET, POST, PUT, DELETE — directly inside your test code without opening a browser.

Say — "Playwright's API testing is not a replacement for Postman. Postman is great for exploring and manually testing APIs. Playwright is better when you want to automate API checks as part of your regression suite or combine API calls with UI tests."


![request fixture](image.png)

// request fixture — standalone, no browser cookies
test('API test', async ({ request }) => {
  const res = await request.get('/api/public-data');
});

// page.request — shares session with logged-in page
test('Logged-in API call', async ({ page }) => {
  await page.goto('/login');
  await page.fill('#email', 'user@test.com');
  await page.click('#login-btn');

  // This API call uses the same session as the logged-in browser
  const res = await page.request.get('/api/my-orders');
  expect(res.status()).toBe(200);
});