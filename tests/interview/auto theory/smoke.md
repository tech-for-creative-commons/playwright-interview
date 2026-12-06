`Q45. How do you run smoke tests before a full regression?`
I can tag smoke tests.

For example:

test('checkout works @smoke', async ({ page }) => {
    // test
});
Then run:

npx playwright test --grep @smoke
The pipeline can run smoke tests during pull-request validation and the complete regression suite later.

This gives developers faster feedback.