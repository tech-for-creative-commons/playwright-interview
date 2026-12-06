import { test, expect } from '@playwright/test';

test.describe("navigation", () => {
  test("navigation", async ({ page }) => {
    await page.goto("https://playwright.dev/");
  });
});

// The page.goto() is used for navigating to a specific URL.
// The test.describe() hook is used for grouping the set of tests
// The test() contains actual tests with playwright commands.
