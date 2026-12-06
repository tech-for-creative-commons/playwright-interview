`test() function` is how you define a single test case. It takes a test name and a function that contains the actual steps. Every test you write is inside this function.

```typescript
const { test, expect } = require('@playwright/test');

test('User can login successfully', async ({ page }) => {

  // Step 1: Go to the website
  await page.goto('https://example.com/login');

  // Step 2: Fill in credentials
  await page.fill('#email', 'test@gmail.com');
  await page.fill('#password', 'Password@123');

  // Step 3: Click login button
  await page.click('#login-btn');

  // Step 4: Verify login was successful
  await expect(page).toHaveURL('/dashboard');
});
```


`test.step()`
    allows me to group actions into meaningful business steps.

For example:

await test.step('Add product to cart', async () => {
    await page.getByRole('button', {name: 'Add to cart'}).click();

    await expect(page.getByText('1 item in cart')).toBeVisible();
});

This becomes useful in reports and traces because I can quickly identify which business step failed.

For long E2E scenarios, I find this much easier to troubleshoot than looking at dozens of individual actions.



`How do you avoid test interdependency?`
I want every test to be independently executable.
Playwright provides a fresh browser context for tests by default, which helps with isolation.
I also avoid relying on another test to create data.
Instead, I prefer fixtures or APIs to create the required data.
If I need a customer for a test, the test should be able to create or obtain that customer itself.
I also like running tests in parallel because it exposes hidden ordering assumptions early.


`There are two ways to run a specific test — from terminal or from inside your test file.`
# Run all tests
npx playwright test

# Run only one specific test file
npx playwright test tests/login.spec.js

# Run tests with a specific name or keyword
npx playwright test --grep "login"

# Run only on Chrome browser
npx playwright test --project=chromium

# Run in debug mode — opens browser step by step
npx playwright test --debug

// Skip this test completely
test.skip('Payment test — gateway is down in staging', async ({ page }) => {
  // will not run
});

// Run ONLY this test (remove before committing!)
test.only('Login test', async ({ page }) => {
  // only this runs
});

// Known bug — test runs but failure is expected
test.fixme('Cart count is wrong — BUG-1234', async ({ page }) => {
  // documents the known bug
});

// Conditional skip — skip on Firefox only
test('Chrome-only feature test', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'This feature is Chrome-only');
  // rest of test
});

// Always remove test.only() before pushing code to your repository. If you forget, only that one test will run in CI/CD and all other tests will be skipped — which is a common mistake in real teams.


`test.describe()` is used to group related tests together — like a folder. It gives a name to a group of tests that test the same feature or page.

`test.beforeEach()` runs a block of code before every test inside that group. This avoids repeating the same setup steps in each test.


```typescript
test.describe('Login Page Tests', () => {

  // This runs before EVERY test in this group
  test.beforeEach(async ({ page }) => {
    await page.goto('https://example.com/login');
  });

  test('Valid login works', async ({ page }) => {
    await page.fill('#email', 'valid@gmail.com');
    await page.fill('#password', 'Valid@123');
    await page.click('#login-btn');
    await expect(page).toHaveURL('/dashboard');
  });

  test('Wrong password shows error message', async ({ page }) => {
    await page.fill('#email', 'valid@gmail.com');
    await page.fill('#password', 'wrongpass');
    await page.click('#login-btn');
    await expect(page.locator('.error-msg')).toBeVisible();
  });

});
```



 testInfo Object?
testInfo object contains information about tests that are currently running such as duration, errors, project, status,  etc. Using the testInfo object we can control the test execution.

testError Object?
The testError object in PLaywright contains information about errors thrown during the test execution such as error message, stack, and value.
