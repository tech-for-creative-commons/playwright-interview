`Browser, BrowserContext, Page
`
These are the 3 core building blocks of Playwright. Think of it like opening a browser manually:
Playwright Object Hierarchy

 Browser: Chrome / Firefox / Safari
→
 BrowserContext: Like an Incognito window
→
 Page: One tab / one URL


- Browser — The actual browser that Playwright opens. Can be Chrome, Firefox, or Safari.
- BrowserContext — An isolated session inside that browser. Like opening a new incognito window .Each context has its own cookies, login state, and storage. You can run multiple contexts in parallel.
- Page — One single tab inside a context. This is where you do all your actions — click, type, navigate, assert.

Real example: You want to test login as two different users at the same time. Create 2 BrowserContexts — each has its own session. Both run in parallel without affecting each other.
