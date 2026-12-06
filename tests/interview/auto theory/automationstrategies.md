- "TypeScript provides static type checking, better IDE support, improved code navigation, and compile-time error detection. In a large automation framework, it helps maintain consistency and makes reusable components easier to develop and maintain."


- Playwright is a Node.js library to automate Chromium, Firefox, and WebKit with a single API. It is designed for testing modern web applications and offers features such as auto-waiting, network interception, and multi-page support. It is well-suited for end-to-end testing and can handle complex scenarios with ease.


• Playwright vs. Selenium. Playwright communicates directly with browsers using a persistent WebSocket connection via the Chrome DevTools Protocol (CDP), making it significantly faster than Selenium's HTTP-based WebDriver. It also ships with a complete test runner (@playwright/test), built-in assertions, and reporting out of the box.
• Browser Contexts. A Browser Context is an isolated, incognito-like session within a single browser instance. Creating a new context takes milliseconds and keeps cookies, cache, and local storage completely separate between tests.
• Auto-Waiting & Actionability. Playwright automatically checks that an element is attached to the DOM, visible, stable (not animating), enabled, and receiving events before performing actions like click() or fill(). This eliminates the need for manual sleep statements or explicit waits



3. Framework Design & Scalability

For mid-to-senior SDET roles, discussions heavily focus on suite architecture and CI/CD execution.
• Custom Fixtures. Fixtures replace traditional beforeEach and afterEach hooks by providing isolated, reusable setup and teardown logic (such as an authenticated page or API client).
• Authentication State (storageState). Instead of logging in via the UI before every test, authenticate once in a global setup script, save the cookies and local storage to a JSON file using storageState, and reuse that state across tests.
• Parallelism & Sharding. Playwright runs test files in parallel using isolated worker processes. For massive suites in CI/CD, you can split tests across multiple machines using the --shard flag.

4. Network Interception & Debugging

• API Mocking (page.route). Be ready to demonstrate how to intercept network requests to mock backend responses (route.fulfill()), abort unnecessary assets, or test error states like 500 server errors.
• Trace Viewer. Explain how you debug CI failures using the Playwright Trace Viewer, which captures a timeline of DOM snapshots, network logs, console errors, and action videos for every step of a failed test.


- Selenium vs Playwright
The playwright is ready to use a framework one can install and start using.	Selenium Provides API/Libraries you need to build the framework
Playwright shipped with in-built assertion libraries	Selenium doesn’t provide any assertions, we need to integrate using JUnit or TestNG
The playwright uses the WebSocket connection to communicate with the browser	Selenium uses the Webdriver API/HTTP to communicate with the browser
The playwright is faster compared to Selenium	Selenium comparatively slower
The playwright doesn’t support the safari stock browser rather it uses the open-source, Webkit browser to test safari	Selenium supports Safari
Playwright officially supports Java, Python, .NET C#, TypeScript, and JavaScript.         	Selenium officially supports Java, Python, C#, Ruby, Perl, PHP, and JavaScript

![pw architecture](image-3.png)

- Advantages of a Playwright?
•	The playwright is easy to install and learn
•	Playwright supports Java, Python, .NET C#, TypeScript, and JavaScript.
•	It supports both API and end-to-end testing
•	Playwright supports Chromium-based browsers, Firefox, Safari (Webkit)
•	As Playwright doesn’t use the webdriver API the execution is comparatively faster
•	Playwright automatically waits before making any actions where a user doesn’t have to provide implicit or explicit waits
•	Playwright allows Network traffic control. Mocks etc.
•	Edge case scenarios like File upload and download can be handled easily in playwright


- Disadvantages of Playwright.
•	Playwright doesn’t support Mobile automation (They might introduce it in the future)
•	Playwright doesn’t support legacy IE Automation
•	Playwright doesn’t support Safari stock browser
•	Some of the build tools like Teamcity is not directly support
•	Some of the features like Ordering, Priority, and Dependancy tests which are available in TestNG are not available in Playwright yet.


- page class 
in playwright is the main class, which provides the methods to interact with the browser. It also provides a set of event handlers that helps to execute a set of actions as soon as the event triggers.


- @playwright/test package in Playwright?
The Playwright can be used with different test runners such as Mocha, Jasmine, Jest, etc. Similar way playwright has its own test runner called the playwright test. The playwright test is the default test runner for the playwright.


- Configuration File in Playwright explain?
•	As the name indicates the configuration file is the place where we configure the execution behavior of the playwright. The configuration file is typically named playwright.config.ts(/js).
•	Using the configuration file we can configure headless mode, fullscreen, screenshot options, baseURL, browser options.

![pw.config.ts details](image-1.png)

![ps config ts details](image-2.png)






![to speed up execution time](image.png)



![debugging strategy](image-4.png)


`How would you approach component testing with Playwright?`
Component testing makes sense when I want to test a component in isolation rather than going through a complete business flow.

For example, if I have a reusable checkout component, I can test its behavior, properties and events without executing the complete application flow.

I would use:

Component testing → component-level behavior
E2E testing → complete user journey

Both have their place.