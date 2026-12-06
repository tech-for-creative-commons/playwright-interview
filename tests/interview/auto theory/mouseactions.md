Use hover() to move the mouse over an element — this triggers CSS :hover effects and shows tooltips or dropdown menus that appear on hover.

// Hover over user avatar to show profile dropdown menu
await page.hover('#user-avatar');

// After hover, dropdown appears — now click an option
await page.click('text=My Profile');

// Hover to reveal tooltip and verify its text
await page.locator('.info-icon').hover();
await expect(page.locator('.tooltip')).toBeVisible();
await expect(page.locator('.tooltip')).toContainText('Click to learn more');