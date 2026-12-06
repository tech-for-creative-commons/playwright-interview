Locator Strategy & Strict Mode

- Role → Label → Placeholder/Text → Test ID → CSS/XPath
- `User-Facing Locators:` Prioritize resilient locators that mirror how users see the page, starting with getByRole(), followed by getByLabel(), getByPlaceholder(), and getByText(). Use getByTestId() as a fallback and avoid brittle XPath or complex CSS selectors.

- `Strict Mode`: Playwright locators are strict by default, meaning an action will throw an error if the locator resolves to more than one element. You must know how to narrow results using .filter(), .first(), or .nth().

- `Iframes and Shadow DOM:` Playwright pierces open Shadow DOM automatically without extra code. For iframes, you must use page.frameLocator() to interact with elements inside the frame.


`- locators in the Playwright`
```typescript
// By role — most recommended, works with accessibility
page.getByRole('button', { name: 'Login' })
page.getByRole('textbox', { name: 'Email' })

// By visible text on screen
page.getByText('Welcome to STAD Solution')

// By placeholder text inside an input
page.getByPlaceholder('Enter your email')

// By label text (for form fields)
page.getByLabel('Password')

// By test ID — most stable for automation
page.getByTestId('submit-button')

// By CSS selector
page.locator('#email-input')
page.locator('.btn-primary')
```

`- types of text selectors available in Playwright?`
•	locator.(<some_text) : Matches the element that has passed text
•	Ex: await page.locator(‘text=Home menu’)
•	text-is(): this can be used inside the CSS selector, which will perform the exact match before finding the elements
•	Ex: await page.locator(‘#nav-bar :text-is(“Home”)’)
•	:has-text(): This is another pseudo-class, which matches the element which contains the passed text.
•	Example: await page.locator(‘:has-text(“Playwright”)’)


`Q2. What is the difference between first(), nth() and last()?`
locator.first()
locator.nth(2)
locator.last()

await page.getByRole('button', { name: 'Delete' }).first().click();


`Q3. How do you scope a locator to a specific table row?`
const row = page.locator('tr', { hasText: 'INV-1024' });
await row.getByRole('button', { name: 'Refund' }).click();


`Q4. What is the difference between filter() and hasText / has?`
Both can narrow down a locator, but I find filter() useful when I want to build the locator step by step.

const activeRows = page.locator('tr')
    .filter({ has: page.getByText('Active') });

page.locator('tr', { hasText: 'Cancelled' });

For simple one-time filtering, hasText is convenient.
When building more reusable or composable locators, I prefer filter().


`Q5. How do you handle a dynamic list when you need to validate the number of elements?`
I prefer Playwright’s web-first assertion:

await expect(page.getByRole('row')).toHaveCount(11);

The advantage is that Playwright retries the assertion while the page is still rendering the data.

I try to avoid:

const count = await page.getByRole('row').count();
expect(count).toBe(11);
when the application is still loading the data. That can introduce a race condition.


`Q8. How do you interact with elements inside Shadow DOM?`
Playwright supports open Shadow DOM through normal locator APIs.

So in many cases I don’t need to explicitly access the shadowRoot.

For example, regular locators can pierce an open Shadow DOM.

The important limitation is closed Shadow DOM.

If the component uses a closed shadow root, the browser itself doesn’t expose those elements normally, so Playwright can’t simply bypass that restriction.


`CSS vs XPath`
// CSS Selector examples
page.locator('#login-btn')           // by ID
page.locator('.submit-button')      // by class
page.locator('input[type="email"]')  // by attribute

// XPath examples
page.locator('//button[@id="login-btn"]')
page.locator('//button[text()="Login"]')





`When multiple elements match your locator — like a list of products or table rows — you can use .all() to get all of them and loop through, or .count() to get the total number.`

```typescript
// Example: Get all product names from a listing page
const products = page.locator('.product-name');

// Count how many products are there
const count = await products.count();
console.log(`Total products: ${count}`);

// Get text of each product one by one
const allProducts = await products.all();
for (const product of allProducts) {
  const name = await product.textContent();
  console.log(name);
}

// Get text of specific item — 3rd item (index starts at 0)
const thirdItem = await products.nth(2).textContent();
-----------------
// Say there are 5 products on the page
// All have the class 'product-card'

// Pick the FIRST product
page.locator('.product-card').first()

// Pick the LAST product
page.locator('.product-card').last()

// Pick the 3rd product (index starts from 0)
page.locator('.product-card').nth(2)

// Real example: Click 'Buy Now' button of the first product only
await page.locator('.product-card').first()
  .locator('button.buy-now').click();



`Chaining Locators`
You can chain locators — first find the parent container, then find the child element inside it. This is useful when the same element (like a button) appears inside multiple containers and you need to target a specific one.


// Problem: Each product card has its own 'Add to Cart' button
// You want to click 'Add to Cart' for the SECOND product only

// Step 1: Get the second product card
const secondCard = page.locator('.product-card').nth(1);

// Step 2: Find the button INSIDE that specific card
await secondCard.locator('button.add-to-cart').click();

// Another example: Find error message inside a specific form
const loginForm = page.locator('#login-form');
await expect(loginForm.locator('.error-text')).toBeVisible();


`Filter in locators`
// Example: You have a table of orders
// You want to click 'Cancel' only for orders with status "Pending"

const pendingRow = page
  .locator('tr.order-row')
  .filter({ hasText: 'Pending' });

await pendingRow.locator('button.cancel-btn').click();

// Filter by containing a specific child element
const activeUsers = page
  .locator('.user-card')
  .filter({ has: page.locator('.status-active') });


// If lcoator matches multiple elements
How to fix this:

Make your locator more specific — add parent container, add more attributes
Use .first(), .last(), or .nth() to pick a specific one
Use .filter() to narrow down based on text or child element

-------------------------------
Use toHaveCount() to assert the exact number of elements that match a locator.
// Verify exactly 5 products are shown on the page
await expect(page.locator('.product-card')).toHaveCount(5);

// Verify cart has 3 items
await expect(page.locator('.cart-item')).toHaveCount(3);

// Verify at least 1 result is shown after search
const count = await page.locator('.result-item').count();
expect(count).toBeGreaterThan(0);

// Verify no results when search finds nothing
await expect(page.locator('.result-item')).toHaveCount(0);