`Actionability in Playwright?`
- Playwright architecture has a special type of checks before performing any actions on elements The checks are called actionability checks.

For example when you do click operation page.click(). It will perform many checks internally
•	Element is attached to DOM
•	Element is Visible
•	Element is Stable and animation is completed(if any)
•	Element is ready to receive the events
•	Element is enabled.

This mechanism is also called automatic waiting in the Playwright. Since the Playwright performs all the above checks by default one is no need to perform the above checks manually.






