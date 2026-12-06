```typescript

ACTIONS
await page.goto('/register');
await page.getByTestId('submit-button').click();
await page.getByTestId('email-input').fill('test@gmail.com');
await page.getByRole('checkbox', { name: 'I agree to terms' }).check();
await page.screenshot({ path: 'screenshot.png', fullPage: true });
await page.locator('.product-card').screenshot({ path: 'product.png' });
await page.waitForTimeout(2000);
await page.locator('.loading-spinner').waitFor({ state: 'hidden' });
await page.evaluate(t => localStorage.setItem('token', t), token);
await page.reload();
await page.pause();  // Test pauses here — Inspector opens — you can inspect live
waitFor({ state: 'visible' })
waitForResponse()


page.goForward() navigate forward
page.goBack() navigate backward


FETCH
await page.getByRole('heading', { name: 'Dashboard' });

// Get ALL text — includes text in hidden elements
const allText = await page.locator('.order-summary').textContent();

// Get only VISIBLE text — what user sees on screen
const visibleText = await page.locator('.order-summary').innerText();

// Use innerText() in most cases — it gives you what the user actually sees. Use textContent() only when you need data that might be inside a hidden span or element.


// Use getAttribute() to read any HTML attribute of an element — like href, src, value, placeholder, disabled, etc.
// Get the href of a link
const href = await page.locator('a.learn-more').getAttribute('href');
console.log(href); // e.g. '/courses/automation-testing'

// Get the src of an image
const imgSrc = await page.locator('img.logo').getAttribute('src');

// Check if a button has the disabled attribute
const isDisabled = await page.locator('#submit-btn').getAttribute('disabled');
// Returns null if not disabled, returns "" or "disabled" if disabled

// Get placeholder text of input
const placeholder = await page.locator('#search-box').getAttribute('placeholder');




// For input fields, you must use toHaveValue() — not toHaveText(). Input fields do not have text content — they have a value property. Using toHaveText() on an input will always fail.
// toHaveValue() for inputs, select dropdowns, and textareas.
// Fill a field and verify it was filled correctly; await page.fill('#mobile-number', '9876543210');
await expect(page.locator('#mobile-number')).toHaveValue('9876543210');
await expect(page.locator('#terms-checkbox')).toBeChecked(); // Check a checkbox is checked
await expect(page.locator('#newsletter')).not.toBeChecked(); // Check a checkbox is NOT checked
await expect(page.locator('#submit-btn')).toBeDisabled(); // Check submit button is disabled
await expect(page.locator('#submit-btn')).toBeEnabled(); // Check submit button is enabled




// ASSERTIONS
// Playwright assertions have auto-retry built in. If the element is not ready yet, Playwright keeps checking for up to 5 seconds before failing the test. This makes assertions very stable compared to Selenium.

await expect(locator).toBeVisible()
await expect(locator).toHaveText('Submitted')
await expect(page.locator('.msg')).toContainText('Successfully');
await expect(page).toHaveURL('/dashboard')
await expect(page).toHaveTitle('Home')
await expect(page.locator('#email-error')).toContainText('valid email');

// toBeAttached() — checks that the element exists in the HTML code. It may be hidden with display:none or visibility:hidden, but it is in the DOM.
await expect(page.locator('#toast')).toBeAttached(); // PASS — it is in HTML

// toBeVisible() — checks that the element is both in the DOM AND actually visible to the user on screen.
const isVisible = await page.locator('.success-msg').isVisible();
await expect(page.locator('.success-msg')).toBeVisible();
await expect(page.locator('.error-msg')).not.toBeVisible();

// Check if element exists in DOM (even if hidden)
const exists = await page.locator('#modal').count() > 0;
console.log(exists); // true if present in HTML
