`How do you handle a new browser tab?`
I wait for the new page at the same time that I click the link.

const [newPage] = await Promise.all([
    context.waitForEvent('page'),

page.getByRole('link', {
        name: 'Open in new tab'
    }).click()
]);

await newPage.waitForLoadState();
await expect(newPage).toHaveURL(/checkout/);
This avoids a race condition.

=========================
When clicking a link that opens in a new tab, use context.waitForEvent('page') to capture the new tab and work on it.

// Click a link that opens in a new tab
const [newTab] = await Promise.all([
  context.waitForEvent('page'),         // listen for new tab
  page.click('a[target="_blank"]')    // click link
]);

// Wait for new tab to fully load
await newTab.waitForLoadState();

// Work on the new tab
await expect(newTab).toHaveURL(/terms-and-conditions/);
await expect(newTab.locator('h1')).toBeVisible();

// Close new tab and go back to original tab
await newTab.close();
// 'page' variable still refers to the original tab

=========================
open multiple windows in Playwright?
•	In Playwright each window is called Pages.
•	const pageOne = await context.newPage();
•	const pageTwo = await context.newPage();

=======================
browser context?
•	Browser context provides a way to operate multiple independent browser sessions. The browser class provides newContext() method which helps to create a new browser context.
•	Example: const contxt = browser.newContext()

