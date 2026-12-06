`What retry strategy would you use in CI?`

Locally, I generally prefer zero retries.
If my test fails locally, I want to see the failure immediately.

In CI, I may allow one or two retries depending on the project.
But retries should not become a solution for flaky tests.

If a test fails frequently and passes on retry, I still want to investigate the underlying reason.

My approach is:
Use retries for resilience, not to hide flaky tests.


`A test passes locally but consistently fails in CI. What do you do?`

I don’t immediately call it a flaky test.
I first compare the environments.

I would check:

browser version
operating system
viewport
headless/headed mode
timezone
locale
environment variables
test data
network latency
number of workers

Then I inspect the CI trace, screenshot and video if available.
I also try to reproduce the CI configuration locally.

For me, the important thing is:
Find the environmental difference instead of simply adding another wait.


`How to run pw tests in CI/CD using github actions?`
GitHub Actions automatically runs your Playwright tests every time code is pushed to the repository. If tests fail, the merge is blocked — this prevents broken code from going to production.

.github/workflows/playwright.yml

=================
name: Playwright Tests

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - uses: actions/setup-node@v3
        with:
          node-version: 18

      - name: Install dependencies
        run: npm ci

      - name: Install Playwright browsers
        run: npx playwright install --with-deps

      - name: Run Playwright tests
        run: npx playwright test

      - name: Upload HTML report
        if: always()
        uses: actions/upload-artifact@v3
        with:
          name: playwright-report
          path: playwright-report/



          Interview tip: This is a must-know for experienced candidates. Say — "After every code push, GitHub Actions automatically installs dependencies, installs browsers, runs all Playwright tests, and uploads the HTML report as an artifact. If any test fails, the pipeline fails and the merge is blocked."
