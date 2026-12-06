```typescript

// Check error message text is red
await expect(page.locator('.error-msg'))
  .toHaveCSS('color', 'rgb(220, 38, 38)');

// Check button has correct background color
await expect(page.locator('#submit-btn'))
  .toHaveCSS('background-color', 'rgb(26, 86, 219)');

// Check element is hidden using CSS display
await expect(page.locator('.tooltip'))
  .toHaveCSS('display', 'none');

// Use toHaveCSS() to assert CSS property values of an element. This is useful for verifying UI styling — like checking an error message appears in red.

// CSS color values in Playwright are always in rgb() format, not hex. So #ff0000 becomes rgb(255, 0, 0). Check the actual computed style in browser DevTools to get the correct value.