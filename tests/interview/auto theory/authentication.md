`How do you avoid logging in through the UI in every test?`
I don’t want every test to repeat the login flow.
I would perform authentication once, save the authenticated browser state and reuse it.

await page.context().storageState({
    path: 'playwright/.auth/user.json'
});

Then the actual tests can start with an authenticated session.
This reduces execution time and removes unnecessary login-related failures from unrelated tests.


`How do you configure an authentication setup project?`
I create a separate setup project.

Conceptually:

setup
   ↓
chromium tests
   ↓
regression

The setup project performs authentication and creates the storage state.
The actual test projects depend on that setup.
This keeps authentication separate from the business tests.


`How do you handle multiple user roles?`
I would maintain separate authentication states.

For example:

admin.json
user.json
readonly.json

Then tests explicitly use the appropriate role.
This is better than having one shared session and changing permissions dynamically during the test.
It also makes authorization scenarios easier to understand.


`How do you automate applications protected by SSO/OAuth?`
I generally don’t want every E2E test to go through the real Google or Okta login UI.

It can be slow, may introduce CAPTCHA or bot-detection issues, and adds an external dependency.

For test environments, I prefer one of these approaches:

test identity provider
pre-authenticated state
backend-provided test authentication
API/token-based authentication

Then I can focus the E2E tests on the application’s functionality rather than testing the identity provider’s login page repeatedly.


`What if the authentication token expires in the middle of a long test run?`
I don’t want to depend on one static token surviving an entire CI run.

Depending on the application, I can:

use a suitable test-environment token lifetime
refresh the token
use a fixture to obtain a fresh token
handle refresh-token calls
The important part is that authentication should have a lifecycle strategy.

I wouldn’t hard-code a token and assume it will always remain valid.

=====================

`storageState` saves your logged-in browser session — cookies, localStorage, sessionStorage — to a JSON file. You can load this file in your tests so they start already logged in, skipping the login step completely.

Why this matters: If you have 50 tests that all need login, without storageState each test logs in and logs out — that is 50 extra login flows. With storageState, login happens only once and all 50 tests reuse that session.
```typescript
<!-- setup/auth.setup.js — Save session once -->

test('Save admin login session', async ({ page }) => {
  await page.goto('/login');
  await page.fill('#email',    'admin@test.com');
  await page.fill('#password', 'Admin@123');
  await page.click('#login-btn');
  await expect(page).toHaveURL('/dashboard');

  // Save the session to a file
  await page.context().storageState({ path: './auth/admin-session.json' });
});

<!-- playwright.config.js — Load session in all tests -->
use: {
  // All tests start already logged in as admin
  storageState: './auth/admin-session.json'
}

// Interview tip: This shows senior-level knowledge. Say — "I use storageState to avoid repeated login across tests. I run a one-time setup test that logs in and saves the session. All other tests load that session and start already authenticated."
