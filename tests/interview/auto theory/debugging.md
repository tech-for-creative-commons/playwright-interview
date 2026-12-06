`How do you debug a single failing test locally?`

I can use:

npx playwright test login.spec.ts --debug

This opens Playwright’s debugging experience and lets me step through the test.
I can inspect locators and understand what is happening at each step.
This is much easier than repeatedly running a headless test and looking only at console output.


`What is Playwright UI Mode?`
UI Mode gives me an interactive way to work with tests.

I can see:

test steps
execution timeline
DOM snapshots
locator information
test results

I find it useful while developing tests because I can quickly rerun a test and inspect exactly what happened.


`How do you attach custom debugging artifacts?`
Playwright allows custom attachments through testInfo.attach().

For example, if my test depends on an API response, I can attach that response to the report.

I could also attach:

JSON data
database output
generated files
request/response information

This becomes especially useful when the reason for a UI failure is actually outside the browser.

---------------------

# 1. Run with visible browser — see what is happening
npx playwright test --headed

# 2. Debug mode — opens Inspector, run step by step
npx playwright test --debug

# 3. UI mode — visual test runner with time-travel
npx playwright test --ui

# 4. Run only the failing test file
npx playwright test tests/login.spec.js --headed
