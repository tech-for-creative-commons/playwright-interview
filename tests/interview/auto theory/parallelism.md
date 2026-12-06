`Q39. How does Playwright achieve parallelism?`
Playwright runs tests in parallel by default — multiple tests run at the same time using separate workers. Each worker gets its own browser and BrowserContext so tests are completely isolated.
// Run all tests in all files in parallel
fullyParallel: true,

// Control how many tests run at the same time
workers: 4,  // 4 tests run simultaneously

// Run tests in a specific FILE one after another
// Use when tests in a file depend on each other
test.describe.configure({ mode: 'serial' });


<!-- Important: Parallel tests must be independent — they should not share test data or depend on each other's results. Each test should set up its own data and clean up after itself. Otherwise parallel tests will interfere with each other. -->


I think of it this way:

Worker = execution process
Project = test configuration

A project could represent:
Chromium
Firefox
WebKit
Mobile
API

Tests belonging to a project can then be distributed across available workers.


`Q40. What is fullyParallel: true?`
By default, Playwright can execute test files in parallel while tests inside the same file may run sequentially.

With:

fullyParallel: true
individual tests can also run in parallel.

But this only works well when tests are properly isolated.

If two tests modify the same shared data, parallel execution can expose race conditions.

So I see parallelization and test isolation as closely connected.



•	The playwright supports parallel execution. Parallel execution can be achieved at the global level or test level in the playwright.

Parallel in test file level
•	The mode: ‘parallel’ can be passed to describe.configure() function to achieve parallelism.
Example:
test.describe.configure({ mode: ‘parallel’ });
test(‘runs in parallel 1’, async ({ page }) => { /* … */ });
test(‘runs in parallel 2’, async ({ page }) => { /* … */ });

Parallel option in the playwright config file
•	We can mention the fullyParallel option in the configuration file, this makes the tests run parallelly to all tests.
//playwright.config.js
const config = {
  fullyParallel: true,
};
module.exports = config;





`serial mode in Playwright?`
In some scenarios, tests may be interdependent. The second test might need the output of the first one. Running tests parallelly in such cases will create the test cases to fail and it’s like a false failure. The serial mode allows running the tests serially one after the another. If one test fails all remaining tests are skipped and can be retried as a group again.
Example:

test.describe.configure({ mode: ‘serial’ });
let page;
test.beforeAll(async ({ browser }) => {
  page = await browser.newPage();
});
test.afterAll(async () => {
  await page.close();
});
test(‘runs first’, async () => {
  await page.goto(‘https://playwright.dev/’);
});
test(‘runs second’, async () => {
  await page.getByText(‘Get Started’).click();
});
