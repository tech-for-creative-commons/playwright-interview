`How do you test drag-and-drop?`
For standard drag-and-drop:
```typescript

await page.getByText('Task A').dragTo(page.getByTestId('in-progress-column'));

// For custom implementations, such as canvas-based drag behavior, I may need to use mouse events:

await source.hover();
await page.mouse.down();
await target.hover();
await page.mouse.up();

// The approach depends on how the application implements drag-and-drop.