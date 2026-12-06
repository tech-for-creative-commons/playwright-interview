`Critical test fails 30 minutes before production release`
Do not panic
— Open Trace Viewer immediately. Find out if it is a real application bug or a test issue (wrong locator, timing problem).

Reproduce manually
— Open the browser and manually test the same scenario in 2 minutes. If it fails manually, it is a real bug. If it passes manually, it is likely a test issue.

Communicate immediately
— Tell the release manager right away — "Critical test is failing, investigating now." Never stay silent hoping it will resolve itself.

If it is a real bug
— Raise a blocker ticket with screenshots. The release manager and developers decide whether to fix it, defer it, or release with a known issue.

If it is a test issue
— Quick fix the locator or wait condition, re-run the test, confirm it passes. Document what was wrong.

Document everything
— Write a brief incident note: what failed, what was the root cause, what was done. This prevents the same issue next time.

💡Best answer line: "My first job is to find out whether it is a real application bug or a test issue — these need completely different responses. I check manually first, communicate with the team immediately, and never make the release decision alone."


`How would you automate from scartch`
Step-by-step approach:

Understand the application
— Spend 1-2 weeks doing manual testing. Understand the key user flows, critical features, and existing bugs.

Set up the project
— Initialize Playwright with TypeScript, configure playwright.config.js with base URL, timeouts, retries, reporters.

Define folder structure
— Create /pages for POM, /tests for spec files, /fixtures for reusable setup, /test-data for data files.

Start with smoke tests
— Write 10-15 tests covering the most critical flows: login, main navigation, core business action. Get these stable first.

Set up CI/CD
— Add GitHub Actions workflow. Smoke tests run on every pull request. Full regression runs nightly.

Expand coverage gradually
— Add more tests every sprint. Prioritize tests for features with most bugs or highest business impact.

Report to team
— Share weekly test coverage metrics and failure reports so the team trusts and uses the automation.

💡Key point to mention: "I would not try to automate everything on day one. I would start with the critical smoke suite, make sure it is stable and running in CI, and then expand coverage sprint by sprint. Quality over quantity.



`How do you handle captcha?`
You should never try to solve or bypass the actual CAPTCHA in automation. That defeats the purpose of CAPTCHA. The correct approach is to make the test environment testable.

4 correct approaches — explain these in order:

Option 1 (Best): Ask the developer to disable CAPTCHA in the staging or test environment. Most apps have a flag for this.
Option 2: Developer adds a special header or test token that bypasses CAPTCHA when sent with the request.
Option 3: Mock the CAPTCHA verification API to always return success in tests.
Option 4 (Last resort): Use a CAPTCHA solving service — expensive, slow, and not reliable.

💡 Best interview answer: "I would work with the development team to disable CAPTCHA in the test environment or add a bypass token for automation. As a QA, my job is to test the business logic — not fight CAPTCHA. A good developer always provides a way to make features testable."


`OTP based login flow?`
3 approaches — explain all three in the interview:

Approach 1 — Test phone number with fixed OTP (Best)

Ask the developer to create a test mobile number like
9999999999
whose OTP is always a fixed value like
123456
in staging/test environment.

Approach 2 — Mock the OTP verification API

Never try to read the actual OTP from SMS in automation — it is complex, unreliable, and unnecessary. Always work with developers to make the test environment testable with fixed or mockable OTPs.


`How do you handle flaky test?`
Step 1 — Reproduce it: Run the test 10 times in a loop to confirm it is actually flaky and see how often it fails.

npx playwright test tests/checkout.spec.js --repeat-each=10

Step 2 — Identify the root cause:

Open Trace Viewer of a failed run — see exactly which step failed
Check if there is a waitForTimeout()
— replace with element-based wait
Check if element locator is unstable — switch to getByTestId or getByRole
Check if two parallel tests are using the same test data — make data unique per test
Check if an animation is still running when you try to click


`How do you handle when test passes locally and fails in CI/CD?`
Check the CI failure screenshot and trace — Playwright saves these on failure. Look at what the page looked like when it failed.

OS difference — Local is Windows or Mac, CI is Linux. Check if file paths, fonts, or case sensitivity differ.

Timing issues — CI servers are slower than local machines. Increase timeouts in config for CI.

Missing test data — CI has a fresh database. Data you have locally may not exist in CI.

Browser version mismatch — Run npx playwright install in CI to ensure the same browser version is used.

Environment variables missing — Check if API keys, base URLs are set in CI secrets correctly.

Hard-coded waits — Replace any waitForTimeout() with proper element waits.

💡Answer tip: Start with — "First I would check the Playwright Trace Viewer file from the failed CI run. It shows screenshots at every step so I can see exactly where the test broke without re-running anything."