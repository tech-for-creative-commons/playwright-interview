`What are testDir, testMatch and testIgnore?`

testMatch-Defines which files should be included.
testIgnore-Defines which files should be excluded.
```typescript


const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',       // where your test files are
  fullyParallel: true,      // run tests in parallel
  retries: 1,               // retry failed test once
  timeout: 30000,           // max 30 seconds per test
  use: {
    baseURL: 'https://your-website.com',
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },
});