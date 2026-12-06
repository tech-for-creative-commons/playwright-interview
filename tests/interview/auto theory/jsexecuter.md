Use `page.evaluate()` to run JavaScript code directly inside the browser — as if you typed it in the browser Console. This is useful when Playwright's built-in methods cannot do what you need.

```javascript

// Get the page title using JS
const title = await page.evaluate(() => document.title);

// Set a value in localStorage (for login token injection)
await page.evaluate(() => {
  localStorage.setItem('auth_token', 'test-token-123');
});

// Remove a blocking overlay or cookie banner using JS
await page.evaluate(() => {
  document.querySelector('.cookie-overlay')?.remove();
});

// Pass values from test into the browser
const discount = await page.evaluate((price) => {
  return price * 0.1;
}, 500); // returns 50