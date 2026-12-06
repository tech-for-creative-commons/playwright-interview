UI Mode is a visual test runner that opens in your browser. It shows all your test files, lets you run individual tests, watch them execute in real time, and see screenshots and traces for every step — all without writing any terminal commands.

npx playwright test --ui

Key features of UI Mode:

All tests listed in a sidebar — click any test to run it
Watch mode — test automatically reruns when you save your code
Time-travel debugging — scrub through screenshots at each step
Filter tests by file, status (pass/fail), or name
See network requests, console logs, and DOM snapshots side by side
💡
When to use UI Mode vs --debug: Use UI Mode when writing new tests and want a visual feedback loop. Use --debug when you have a specific failing test and need to step through it line by line to find the problem.