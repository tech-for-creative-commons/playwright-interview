`Q54. How do you implement visual regression testing?`

Playwright provides screenshot assertions.

await expect(page)
    .toHaveScreenshot('dashboard.png');
The current screenshot is compared against a baseline.

The difficult part isn’t taking the screenshot.

The difficult part is maintaining stable baselines.

Things such as:

fonts
browser versions
animations
timestamps
advertisements
dynamic content
can create false differences.

So I prefer controlling the environment and masking genuinely dynamic areas.


`Q55. How do you handle animations during visual testing?`
Animations can cause screenshots to capture different frames.

For visual testing, I prefer disabling animations or ensuring the page reaches a stable state before the screenshot.

The goal is simple:

Compare the actual UI, not an animation frame.



test(‘Visual test homepage’, async ({ page }) => {
  await page.goto(‘https://playwright.dev’);
  await expect(page).toHaveScreenshot();
});
•	During the first run, the playwright stores the reference image of the homepage, and the next run will be compared against the reference image.
•	Optionally we can pass the pixel differences if we need to ignore the minor differences in the image.
test(‘example test’, async ({ page }) => {
  await page.goto(‘https://playwright.dev’);
  await expect(page).toHaveScreenshot({ maxDiffPixels: 100 });
});
