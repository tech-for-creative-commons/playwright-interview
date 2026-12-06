// Scroll a specific element into view
await page.locator('#footer-section').scrollIntoViewIfNeeded();

// Scroll to bottom of page (for lazy loading)
await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

// Scroll to top of page
await page.evaluate(() => window.scrollTo(0, 0));

// Scroll inside a specific container (like a modal)
await page.locator('.modal-body').evaluate(
  el => el.scrollTop = el.scrollHeight
);