![fill() vs type()](image-8.png)

```typescript

// fill() — use for most inputs
await page.fill('#email', 'test@gmail.com');

// type() — use for autocomplete search inputs
// Each keypress triggers a suggestion list update
await page.locator('#city-search').type('Mumbai');
await page.locator('.suggestion-item').first().click();

// pressSequentially() - works like type(), but the delay between keystrokes can be configured

// Always use fill() as the default. Switch to type() only when the input has a live search or autocomplete feature that listens to each individual keypress event.
