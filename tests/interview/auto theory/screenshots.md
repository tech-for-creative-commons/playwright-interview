`screenshots in Playwright?`

// Capture full page screenshot
await page.screenshot({ path: 'screenshot.png', fullPage: true });

// Capture only a specific element
await page.locator('.product-card').screenshot({ path: 'product.png' });

// In config — auto capture on every test failure
use: { screenshot: 'only-on-failure' }
