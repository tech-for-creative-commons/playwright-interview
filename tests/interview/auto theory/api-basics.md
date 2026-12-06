`How do you make a pure API request using Playwright?`
Playwright provides an API request context.

const response = await request.post('/api/orders', {
    data: {
        sku: 'ABC123',
        quantity: 2
    }
});

expect(response.ok()).toBeTruthy();

I find this particularly useful for test-data setup.
Instead of creating an order through ten UI steps, I can create it through the API and then validate the result through the UI.
That makes the test faster.


`How do you mock a 500 API response?`
I can intercept the request and provide my own response.

await page.route('**/api/orders', async route => {
    await route.fulfill({
        status: 500,
        body: JSON.stringify({
            error: 'Internal error'
        })
    });
});

Then I can verify that the UI displays the appropriate error message.
This is much easier than trying to reproduce an actual backend failure every time.


`route.fulfill(), route.continue() and route.abort()?`

fulfill()
I control the response.
Useful for mocking.

continue()
The request continues to the actual server.
Useful when I want to modify something before sending it.

abort()
The request is stopped.
Useful for testing network failures or blocked requests.


`How do you test a page depending on a slow third-party API?`
I don’t want my test suite to depend on the actual third-party service’s response time.
I would intercept and mock that API.

For example, I can return a controlled response.
This gives me deterministic tests.
I may still have a separate integration test that verifies the real third-party integration.

But my functional E2E suite shouldn’t become flaky because another service is slow.


`How do you validate the actual POST request payload?`
I can capture the request using waitForRequest().

const requestPromise = page.waitForRequest(
    req =>
        req.url().includes('/api/checkout') &&
        req.method() === 'POST'
);

await page.getByRole('button', {
    name: 'Checkout'
}).click();

const request = await requestPromise;

expect(request.postDataJSON()).toMatchObject({
    currency: 'EUR'
});

This is useful because validating only the response doesn’t necessarily tell me whether the frontend sent the correct payload.


`How do you globally mock API calls?`
If I need the same mocks across multiple tests, I don’t want to duplicate the route setup.
I can register the route in beforeEach or, depending on the requirement, in a fixture.

test.beforeEach(async ({ page }) => {

   await page.route('**/api/**', async route => {
        // mock response
    });
});

The important thing is that the route should be registered before the application makes the relevant request.