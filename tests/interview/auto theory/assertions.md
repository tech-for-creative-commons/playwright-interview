
`Web-first assertions`
are automated testing checks—popularized by frameworks like Playwright Assertions—that automatically wait and retry until an expected condition on a webpage is met or a timeout expires (5 seconds by default).


Why They Matter?
- No Manual Sleeps
- Handles Asynchronous UIs
- User-Visible Focus

```typescript
• await expect(locator).toBeVisible()
• await expect(locator).toHaveText('Submitted')
• await expect(page).toHaveURL('/dashboard')
• await expect(page).toHaveTitle('Home')
```

Key Characteristics
- Default Timeout: Most web-first assertions retry for up to 5 seconds by default before failing.
- Lazy Locators: The target element is resolved fresh on every single retry attempt, making tests resilient if elements are re-rendered.
- Contrast with Generic Assertions: Standard unit-test assertions (like generic toBe or toEqual) evaluate a static value once and fail immediately if it does not match, whereas web-first assertions are async and auto-retrying.


For example:

await expect(page.locator('.report-table')).toBeVisible({ timeout: 15000 }); // custom timeout


await expect(page.getByText('Order confirmed'))
    .toBeVisible();
This is different from:

expect(await locator.textContent())
    .toBe('Order confirmed');



`What is a soft assertion?`

A soft assertion records the failure but allows the test to continue.
For example:

await expect.soft(page.getByTestId('total'))
    .toHaveText('$499');

await expect.soft(page.getByTestId('tax'))
    .toHaveText('$49');
    
This is useful when I have several independent validations and want to see all failures in one execution.

I wouldn’t use soft assertions for dependent steps.

If login fails, continuing with ten more validations usually creates noise rather than useful information.



-------------
// Normal assertion — test STOPS if this fails
await expect(page.locator('h1')).toHaveText('Dashboard');

// Soft assertion — test CONTINUES even if this fails
await expect.soft(page.locator('h1')).toHaveText('Dashboard');
await expect.soft(page.locator('.user-name')).toHaveText('Rahul');
await expect.soft(page.locator('.plan-name')).toHaveText('Pro Plan');
await expect.soft(page.locator('.status')).toHaveText('Active');

// All soft failures are shown together at end of test

When to use: Use soft assertions when checking multiple fields on a profile or dashboard page. Instead of fixing one failure at a time, you get all failures in a single test run — saves time during bug reporting.


=========================

o	Playwright Test uses the jest expect library for assertions.
o	Negation: expect(a)not.toBe(10)
o	Soft Assertion: expect.soft(page.locator(‘#title’).toHaveText(‘Udemy’)
o	expect(value1).toBe(value2): This helps to compare two values. Like equals of two strings etc.
o	expect(<Boolean_value1).toBeTruthy(): Assert two boolean values to be true.
o	expect(locator).toBeVisible(): Ensured specified locator is Visible on DOM
o	expect(locator).toContainText(expected_text): Ensures the specific DOM element contains the given text
o	expect(locator).toHaveClass(expected_class): Ensures the locator has specified css class
o	expect(locator).toHaveCount(count): Ensures the given locator count in dom should be equal to “count”
o	expect(page).toHaveTitle(title): Verifies the page title is the same as expected
