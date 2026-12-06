// Wait for element to become visible
await page.locator('.data-table').waitFor({ state: 'visible' });

// Wait for loading spinner to disappear
await page.locator('.loading-spinner').waitFor({ state: 'hidden' });

// Wait with custom timeout
await page.locator('.pdf-preview').waitFor({ state: 'visible', timeout: 20000 });

// Real example: After clicking Search, wait for spinner
// to disappear before checking results
await page.click('#search-btn');
await page.locator('.loading-spinner').waitFor({ state: 'hidden' });
await expect(page.locator('.search-results')).toBeVisible();

![waits pw](image-6.png)
// BAD — fixed sleep, unreliable and slow
await page.waitForTimeout(3000); // always waits 3 seconds even if ready in 0.5s

// GOOD — waits only until condition is true
await page.locator('.success-message').waitFor({ state: 'visible' });

// GOOD — wait for a page navigation
await page.waitForURL('**/dashboard');

// GOOD — wait for network request to finish
await page.waitForResponse('**/api/save');



`wait for a specific element in Playwright?`
- The playwright has an auto-waiting mechanism that reduces the usage of explicit waits in the test. However, in some scenarios, we might need to wait for specific elements in that case we can use the .waitFor()
Example:
```typescript
const someElement = page.locator(‘#myElement);
await someElement.waitFor();
```
By default waitFor() waits for the element to be visible, however, the behavior can be changed to waitFor attached, detached, hidden
```typescript
Example: await someElement.waitFor({ state: ‘attached’ })
```



`Q12. If Playwright has auto-waiting, why do flaky tests still happen?`

Auto-waiting solves element-level synchronization, but applications have other asynchronous states.

For example:

1. User clicks Submit.
2. Button is clickable.
3. API request starts.
4. Backend processes the request.
5. UI gets updated.
The button being clickable doesn’t mean step 5 has happened.

So I synchronize against the actual expected result.

```typescript
await expect(
    page.getByText('Order placed')
).toBeVisible();

or
await page.waitForResponse('**/api/orders');
```
I don’t immediately solve these problems by adding a sleep.



`Q13. page.waitForSelector() vs expect(locator).toBeVisible()?`
In modern Playwright Test, I generally prefer:

await expect(locator).toBeVisible();
because it’s a web-first assertion.

It waits and retries until the expected condition is satisfied.

waitForSelector() is more of an imperative wait and I don't normally reach for it first when a proper assertion expresses what I'm expecting.



`expect.poll()?`
expect.poll() keeps calling a function repeatedly until the return value matches the expected condition — or until timeout. Use it when Playwright's built-in assertions cannot handle your condition.

// Example: Wait until a background job is completed
// The job status API is polled every few seconds
await expect.poll(async () => {
  const response = await page.request.get('/api/job-status');
  const body = await response.json();
  return body.status;
}, {
  timeout: 30000,              // wait up to 30 seconds total
  intervals: [1000, 2000, 5000] // check after 1s, 2s, then every 5s
}).toBe('completed');

I can poll the API:

await expect.poll(async () => {
    const response = await request.get(`/orders/${orderId}`);
    return (await response.json()).status;
}, { timeout: 15000 }).toBe('CONFIRMED');

Real use case: Testing a report generation feature that takes 10-20 seconds. You keep polling the status API until it returns "completed", then verify the report appeared on the UI.




`How do you avoid hard-coded waits?`
I try not to use:

await page.waitForTimeout(5000);
as a synchronization mechanism.

Instead, I ask:

What exactly am I waiting for?

It could be:

await expect(locator).toBeVisible();
or:

await page.waitForResponse(...);
or:

await expect(locator).toHaveText(...);
The application determines when the condition is ready.

A fixed sleep just guesses.



`How do you handle a dashboard that loads through multiple sequential API calls?`
I don’t necessarily wait for every API call.

If my actual requirement is to verify that the dashboard is loaded, I prefer asserting the final user-visible state.

For example:

await expect(page.getByTestId('dashboard')).toBeVisible();

If I specifically need to validate one API response, then I wait for that particular response.

I try not to make the test dependent on implementation details such as “the application always makes exactly seven API calls.”



![waits page load](image-7.png)


// Default — wait for 'load' event
await page.goto('https://example.com');

// Wait until all API calls are finished (good for dashboards)
await page.goto('https://example.com/dashboard', { waitUntil: 'networkidle' });

// Best practice: navigate + wait for a key element to appear
await page.goto('https://example.com/dashboard');
await page.locator('.dashboard-content').waitFor();

The most reliable approach for modern web apps is to navigate to the URL and then wait for a specific element that confirms the page content has loaded — like the main heading or a data table appearing.



===============================
LOADING SPINNER

Many web applications show a loading spinner after clicking a button while data loads in the background. Your test must wait for the spinner to disappear before performing the next action — otherwise you may try to interact with elements that are not ready yet.

// Scenario: Search on an e-commerce site
// After clicking Search, a spinner shows while results load

// Step 1: Click the search button
await page.click('#search-btn');

// Step 2: Wait for spinner to disappear
await page.locator('.loading-spinner').waitFor({ state: 'hidden' });

// Step 3: Now results are ready — interact with them
await expect(page.locator('.search-results')).toBeVisible();
const count = await page.locator('.result-item').count();
console.log(`Found ${count} results`);

Interview tip: This is a very common real-world scenario. Always explain this as — "I wait for the spinner to reach the hidden state, then proceed. This is better than a fixed wait because it adapts to how long the actual load takes."
