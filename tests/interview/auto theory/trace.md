`Q46. What is Playwright Trace Viewer?`
Trace Viewer is like a complete recording of your test run. It records every action, every network request, every screenshot, and every DOM snapshot step by step. When a test fails — especially on a CI server where you cannot see the browser — Trace Viewer shows you exactly what happened.

What Trace Viewer shows you:

A screenshot of the page at every test step
The exact line of code that failed
All network requests made during the test
Console logs and errors from the browser
DOM snapshot — inspect any element at any point in time
It provides a timeline of the test execution.

A screenshot tells me what the page looked like when the test failed.
A trace can help me understand how the test reached that state.


use: {
  // Record trace only when test fails
  trace: 'retain-on-failure'
}

# After a test fails, open the trace file
npx playwright show-trace test-results/trace.zip


<!-- Interview tip: Trace Viewer is one of Playwright's most powerful features — no other automation tool has this. Always mention it when asked about debuggring or test failure analysis. It shows you are aware of professional debugging practices. -->


`Q47. trace: 'on' vs on-first-retry?`
With:

trace: 'on'
I capture traces for every test.

That gives maximum information, but it also creates more artifacts.

For CI, I generally prefer something like:

trace: 'on-first-retry'
This gives me diagnostic information when a test fails without generating large trace files for every successful test.

