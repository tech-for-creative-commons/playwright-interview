Playwright has dedicated methods for checkboxes — check() and uncheck(). For radio buttons, use check() as well.


// Check a checkbox
await page.check('#terms-checkbox');

// Uncheck a checkbox
await page.uncheck('#newsletter-checkbox');

// Verify checkbox is checked
await expect(page.locator('#terms-checkbox')).toBeChecked();

// Verify checkbox is NOT checked
await expect(page.locator('#newsletter')).not.toBeChecked();

// Select a radio button
await page.check('input[value="online"]');

// Check using isChecked() method — returns true/false
const isChecked = await page.locator('#terms-checkbox').isChecked();
console.log('Is checked:', isChecked);