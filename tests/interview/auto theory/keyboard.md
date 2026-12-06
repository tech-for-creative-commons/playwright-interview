`How do you test keyboard-only navigation?`
I use keyboard actions such as:
```typescript
await page.keyboard.press('Tab');
Then I verify focus:

await expect(
    page.getByLabel('Email')
).toBeFocused();
I can also test:

Tab
Shift+Tab
Enter
Escape
This is useful for accessibility as well as functional keyboard behavior.

======================
// Press Enter after typing in search box
await page.fill('#search', 'Playwright');
await page.press('#search', 'Enter');

// Press Tab to move focus to next field
await page.press('#email', 'Tab');

// Press Escape to close a modal
await page.keyboard.press('Escape');

// Ctrl+A to select all text in a field
await page.press('#text-editor', 'Control+A');

// Shift+Click to select multiple items in a list
await page.click('.item:nth-child(1)');
await page.click('.item:nth-child(5)', { modifiers: ['Shift'] });