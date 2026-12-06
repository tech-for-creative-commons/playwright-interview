`How do you implement POM in Playwright with TypeScript?`
I keep page-specific locators and business actions inside a page class.

For example:

```typescript

export class LoginPage {

   constructor(private page: Page) {}

readonly emailInput =
        this.page.getByLabel('Email');
    readonly passwordInput =
        this.page.getByLabel('Password');
    readonly signInButton =
        this.page.getByRole('button', { name: 'Sign in' });
    async login(email: string, password: string) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.signInButton.click();
    }
}
```
I prefer this because the test then focuses on business flow rather than low-level implementation.

====================
Page Object Model is a design pattern where you create a separate class (file) for each page of the application. This class stores all the locators and actions for that page. Your test files then use these classes instead of writing locators and actions directly inside tests.

Why teams use POM:

If a locator changes, you update it in ONE place — not in 50 test files
Tests become shorter and easier to read
Same page class is reused across multiple test files
New team members can understand tests faster


POM Structure
📄 pages/
LoginPage.js   +

📄 pages/
DashboardPage.js
→

🧪 tests/
login.spec.js

Interview tip: Always say — "POM separates the test logic from the page structure. If the UI changes, I only update the Page Object class — not every test file. This makes the test suite easy to maintain."
====================
A Page Object class has two parts — the constructor where you define locators, and methods where you define actions that can be performed on that page.
```javascript
loginpage.js

class LoginPage {

  constructor(page) {
    this.page = page;

    // Define all locators here — one place to update if UI changes
    this.emailInput    = page.locator('#email');
    this.passwordInput = page.locator('#password');
    this.loginButton   = page.getByRole('button', { name: 'Login' });
    this.errorMessage  = page.locator('.error-msg');
  }

  // Action methods — reusable across multiple tests
  async goto() {
    await this.page.goto('/login');
  }

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async getErrorMessage() {
    return await this.errorMessage.textContent();
  }
}

module.exports = { LoginPage };


login.spec.js

const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test('Valid login works', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('user@test.com', 'Pass@123');
  await expect(page).toHaveURL('/dashboard');
});

test('Wrong password shows error', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('user@test.com', 'wrongpass');
  await expect(page.locator('.error-msg')).toBeVisible();
});



========================
A well-structured Playwright project separates test files, page objects, test data, and utilities into different folders.

my-playwright-project/
│
├── pages/                  ← Page Object classes
│   ├── LoginPage.js
│   ├── DashboardPage.js
│   └── CheckoutPage.js
│
├── tests/                  ← Test files
│   ├── login.spec.js
│   ├── checkout.spec.js
│   └── dashboard.spec.js
│
├── test-data/              ← Test input data
│   ├── users.json
│   └── products.json
│
├── utils/                  ← Helper functions
│   └── helpers.js
│
├── auth/                   ← Saved login sessions
│   └── admin-session.json
│
└── playwright.config.js    ← Main config file