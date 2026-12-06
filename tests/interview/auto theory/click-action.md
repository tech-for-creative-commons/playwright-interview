What is the difference between `page.click()` and `locator.click()` in Playwright?

page.click()	  |locator.click()
Style	Old way  	|New recommended way
Auto retry on failure	No|	Yes — retries automatically
Strict mode	No	|Yes — fails if multiple elements match


Both methods click an element, but `locator.click()` is generally safer and preferred for maintainable tests.

- **`page.click(selector)`**
  - Takes a selector string directly.
  - Playwright finds the element and clicks it in one operation.
  - Example:
    ```javascript
    await page.click('#submit');
    ```
  - It is useful for simple cases, but the selector is tied directly to that action and is less reusable.

- **`locator.click()`**
  - First creates a locator object, and then performs the click:
    ```javascript
    const submitButton = page.getByRole('button', { name: 'Submit' });
    await submitButton.click();
    ```
  - Locators support Playwright’s automatic waiting and action checks, such as visibility, stability, enabled state, and whether the element can receive the click.
  - They are easier to reuse for multiple actions and assertions:
    ```javascript
    const submitButton = page.getByRole('button', { name: 'Submit' });

    await expect(submitButton).toBeVisible();
    await expect(submitButton).toBeEnabled();
    await submitButton.click();
    ```
- In my framework, I prefer `locator.click()` with stable role-based or test-identifier locators. I use `page.click()` mainly for simple legacy cases or quick scripts.


`What if an element is visible but covered by another element?`
Maybe:

cookie banner
modal
sticky header
loading overlay
another element intercepting the click

If the cookie banner is blocking the application, I handle the cookie banner.

I don’t immediately use:
{ force: true }
because that can hide a genuine UI problem.

I consider force a last resort, not a standard solution for flaky clicks.
=========================
Use `waitForResponse()` to wait until a specific API call is completed. This is very useful when clicking a button triggers an API call and you want to wait for that call to finish before asserting the UI.

```typescript

// Wait for API response when clicking Save button
const [response] = await Promise.all([
  page.waitForResponse('**/api/save-profile'), // wait for this API
  page.click('#save-btn')                        // trigger it by clicking
]);

// Verify API returned success status
expect(response.status()).toBe(200);

// Also verify the response body content
const body = await response.json();
expect(body.success).toBe(true);

// <!-- Why use Promise.all here? If you wait for the response AFTER clicking, you might miss it — the API could already respond before your waitForResponse is set up. Promise.all sets up the wait and triggers the click at the same time. -->


right-click on Playwright?
•	The playwright doesn’t have a separate command for right click, in order to right click we need to use the click action with the button parameter
•	Example: locator.click({button:right})
•	click(): action is used for clicking any element on the page.
•	dblclick: The dblclick() is used to perform the double click on the element.
•	Both of the above click takes multiple parameters for example:
•	force: PLaywright waits for actionability it internally checks for if the element is ready to click. The force option helps bypass this option
•	locator.click({force:true});
•	position: Position can be used to perform the coordinates with respect to the element.
•	delay: can be used for time between mouseup and mousedown
