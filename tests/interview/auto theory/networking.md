`Q31. How do you test a WebSocket-based application?`
Playwright can observe WebSocket activity.
But I wouldn’t treat WebSockets exactly like HTTP routing.

For HTTP, I can intercept and fulfill requests.
For WebSockets, my approach depends on the application.

I may:

observe WebSocket frames
validate the UI state driven by WebSocket messages
use a controlled test server
use a test double
The important thing is to understand the communication mechanism before deciding how to automate it.


`Q64. How do you simulate slow or offline network conditions?`
For completely offline behavior:

await context.setOffline(true);
For slow APIs, I can intercept the request and introduce a controlled delay.

This lets me test:

loading indicators
skeleton screens
timeout behavior
offline messages
retry mechanisms
I prefer controlled simulation because it makes the scenario repeatable.