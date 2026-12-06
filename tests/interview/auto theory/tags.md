Tags let you group and selectively run tests. In a large test suite, you might have smoke tests (quick sanity checks), regression tests (full coverage), and payment tests. Tags let you run only what you need.

// Add @tag in the test name
test('Login works @smoke', async ({ page }) => { ... });
test('Checkout flow @regression @payment', async ({ page }) => { ... });
test('Profile update @regression', async ({ page }) => { ... });

# Run only smoke tests (quick pre-deployment check)
npx playwright test --grep @smoke

# Run all regression tests
npx playwright test --grep @regression

# Run everything EXCEPT smoke tests
npx playwright test --grep-invert @smoke

# Run tests matching multiple tags
npx playwright test --grep "@smoke|@payment"

Common tagging strategy in teams: @smoke = 10-15 critical tests run on every deployment (takes 5 min). @regression = full suite run nightly (takes 1-2 hrs). @payment = payment-related tests run before any payment code change.


-------
