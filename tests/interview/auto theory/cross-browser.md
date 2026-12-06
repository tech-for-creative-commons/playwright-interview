`How do you run the same suite across Chromium, Firefox and WebKit?`
I define Playwright projects for the required browser engines.

For example:

projects: [
  { name: 'Chrome',  use: { ...devices['Desktop Chrome'] } },
  { name: 'Firefox', use: { ...devices['Desktop Firefox'] } },
  { name: 'Safari',  use: { ...devices['Desktop Safari'] } },
]

Then the same test suite can execute against each project.

I would still pay attention to browser-specific behavior such as rendering, focus, file handling and date controls.

====================
Does playwright support the safari browser if so can we execute the test on safari?
Unlike selenium, Playwright doesn’t support the Native safari browser. The Playwright supports the open-source version of Safari which is a Webkit browser.
You can execute the tests on the Safari Webkit browser using the configurations in the config file below:
const config = {
  use: {
    channel: ‘chrome’,
  },
};
By specifying in the command line parameter
npx playwright test –browser “webkit”
