Playwright comes with a built-in HTML reporter that generates a beautiful, interactive report showing all test results — pass, fail, skip — with screenshots and traces attached to failed tests.

    reporter: [ ['html', { outputFolder: 'playwright-report', open: 'never' }], ['list'] // also shows results in terminal ],

The HTML report is a single folder you can zip and share with your manager or client. It shows which tests passed, which failed, how long each test took, and has screenshots and videos attached for every failed test.
=======================


Playwright has two powerful built-in tools for understanding test results:

HTML Report — A visual report showing all test results with pass/fail status, screenshots, error messages, and test duration. You can share this with your team or manager after a test run.

Trace Viewer — A step-by-step recording of everything that happened during a test — every click, every network call, every DOM snapshot. When a test fails, you open the trace to see exactly what went wrong.

reporter: ['html'],  // generates HTML report

use: {
  trace: 'retain-on-failure',       // save trace only when test fails
  screenshot: 'only-on-failure',    // save screenshot on failure
  video: 'retain-on-failure',        // save video on failure
}

Trace Viewer is one of Playwright's most powerful features. It shows you DOM snapshots at every step, network calls, console logs, and the exact line of code that failed — all in one timeline view. No other tool offers this level of debugging detail.
