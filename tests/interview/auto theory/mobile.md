Q57. How do you test responsive/mobile layouts without a device farm?
Playwright provides device descriptors.

I can emulate things like:

viewport
user agent
touch
device scale
This is useful for responsive layout and behavior testing.

However, I would not consider browser emulation a complete replacement for real-device testing.

For OS-specific behavior, real devices or a device farm may still be required.