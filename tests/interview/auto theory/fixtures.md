`How do custom fixtures improve a traditional POM framework?`

POM organizes page behavior.
Fixtures manage setup and lifecycle.

For example, instead of creating a LoginPage manually in every test, I can create it as a fixture.
```typescript
type MyFixtures = {
    loginPage: LoginPage;
};

export const test = base.extend<MyFixtures>({
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    }
});
```
Then the test can simply request loginPage.

As the framework grows, fixtures become especially useful for authentication, API clients, test data and other reusable dependencies.


`Test-scoped vs worker-scoped fixtures?`

A test-scoped fixture is created for each test.
A worker-scoped fixture is created once for a worker and reused by tests running in that worker.
I would use worker scope for something expensive and safely reusable.

For example:

database connection pool
mock server
reusable API client
I would avoid putting mutable test-specific state into a worker-scoped fixture because that can create test dependencies.


`How do you merge fixtures from multiple files?`
I prefer separating fixture responsibilities.

For example:

auth.fixtures.ts
pom.fixtures.ts
testdata.fixtures.ts
Then I can combine them rather than maintaining one giant fixture file.

The benefit is that each fixture file has a clear responsibility.


=====================
Fixtures are reusable setup blocks that are injected directly into test functions. They are more powerful than beforeEach because they are lazy — they only run if a test actually uses them.


![fixtures vs beforeEach](image-9.png)

<!-- define fixture -->
const { test: base } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

const test = base.extend({

  // loginPage fixture — auto creates LoginPage for every test
  loginPage: async ({ page }, use) => {
    const login = new LoginPage(page);
    await login.goto();
    await use(login);  // provide it to the test
  }
});

module.exports = { test };


<!-- use fixture -->
const { test } = require('../fixtures');
const { expect } = require('@playwright/test');

// loginPage is injected automatically — no new LoginPage() needed
test('Valid login works', async ({ loginPage, page }) => {
  await loginPage.login('user@test.com', 'Pass@123');
  await expect(page).toHaveURL('/dashboard');
});


========================

Test fixtures are used to establish an environment for each test. Some of the pre-defined fixtures are page, context, browser, browserName. The fixture is isolated for each test.

Consider you have multiple tests like below
test(‘basic test’, async ({ page }) => {
  await page.goto(‘https://playwright.dev/’);
});
test(‘basic click, async ({ page }) => {
  await page.locator(‘#logo’).click();
});
Though you expect the above test to be executed one after the other, the test runs and fails. As the page fixture is isolated.
You can override the default fixtures like below.
For example, the above test can be rewritten to execute correctly
let todoPage;
test.beforeEach(async ({ page }) => {
    todoPage = new TodoPage(page);
  });
test(‘basic test’, async () => {
  await todoPage.goto(‘https://playwright.dev/’);
});
test(‘basic click, async () => {
  await todoPage.locator(‘#logo’).click();
});
You can notice that the todoPage is shared between tests.
