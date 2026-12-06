`@playwright/test vs playwright-core?`
@playwright/test gives me the complete Playwright testing experience:

test runner
fixtures
assertions
parallel execution
retries
projects
reporters
configuration

@playwright-core provides the browser automation APIs without the complete test-runner layer.

For a normal automation test framework, I would use:
@playwright/test


`Playwright vs Selenium — what are the important architectural differences?`

![pw vs sel](image-5.png)

I don’t look at it as:
“Selenium is old and Playwright is new.”
Both are valuable.

The main difference I see from a practical framework perspective is the level of functionality Playwright provides out of the box.

With Selenium, automation typically communicates with the browser through the WebDriver ecosystem and browser drivers.

With Playwright, the browser automation architecture is more integrated with the Playwright library.

Playwright also provides features such as:
auto-waiting
browser contexts
network interception
tracing
built-in test runner
parallel execution
modern locator APIs
With Selenium, we often build some of these capabilities ourselves through framework utilities and supporting libraries.

The browser context model is also something I particularly like in Playwright because it gives strong isolation between sessions without needing a completely separate browser process for every test.

So if an interviewer asks me:

“Is Playwright better than Selenium?”
I wouldn’t simply say yes.
I would say:

For many modern web applications, Playwright provides a cleaner out-of-the-box automation experience and can reduce a lot of framework boilerplate. But Selenium is still a mature and widely adopted solution. The right choice depends on the application, existing framework investment, browser requirements and team expertise.

That’s how I would answer it based on my experience rather than turning it into a tool-vs-tool argument.



`What Playwright + TypeScript best practices would you enforce in a real project?`

If I were responsible for a Playwright framework that needed to run for several years, I would focus on maintainability first.

1. Use stable locators
Prefer user-facing locators where possible.

2. Keep tests independent
A test shouldn’t depend on another test running before it.

3. Use POM appropriately
Keep page and component behavior separate from test scenarios.

4. Use fixtures
Fixtures are useful for authentication, test data and reusable setup.

5. Avoid hard-coded waits
Synchronize with the actual application state.

6. Use API-based test data setup
Don’t create everything through the UI if an API can do it faster.

7. Keep authentication efficient
Use storage state instead of logging in through the UI for every test.

8. Design for parallel execution
But only after ensuring that tests are isolated.

9. Use traces for CI debugging
A good failure report saves a lot of investigation time.

10. Don’t hide flaky tests
Retries are useful, but a flaky test still needs to be fixed.

11. Keep TypeScript strict
The type system should help catch framework mistakes before execution.

12. Keep the framework simple
I don’t want to create abstractions just because we can.
The framework should make tests easier to write, understand and maintain.

For me, the ultimate goal is:
Fast feedback + reliable tests + maintainable code.

