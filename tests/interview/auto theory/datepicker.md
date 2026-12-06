```typescript

// Type 1: Standard HTML date input — use fill() with YYYY-MM-DD format
await page.fill('input[type="date"]', '2024-12-25');

// Type 2: If fill() doesn't work — set value via JavaScript
await page.evaluate(() => {
  document.querySelector('input[type="date"]').value = '2024-12-25';
});

// Type 3: Custom calendar picker (click through month/day)
await page.click('.datepicker-input');         // open calendar
await page.click('text=December 2024');          // navigate to month
await page.click('[aria-label="December 25, 2024"]'); // pick the day