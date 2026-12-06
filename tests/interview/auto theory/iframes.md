`How do you interact with elements inside an iframe?`

Playwright provides frameLocator().

const frame = page.frameLocator('#payment-frame');
await frame.getByLabel('Card number').fill('4111111111111111');
await frame.getByRole('button', { name: 'Pay' }).click();

One thing I like here is that I don’t have to manually switch into and out of the frame like we commonly do with Selenium.

================
An iframe is a web page embedded inside another web page. Common examples are payment gateways (Razorpay, PayU), Google Maps, and YouTube embeds. Elements inside an iframe cannot be accessed directly — you must use frameLocator() first.// Get the iframe using frameLocator()

const iframe = page.frameLocator('iframe[title="Payment Form"]');

// Now interact with elements INSIDE the iframe
await iframe.locator('#card-number').fill('4111 1111 1111 1111');
await iframe.locator('#expiry').fill('12/26');
await iframe.locator('#cvv').fill('123');
await iframe.locator('button.pay-now').click();

// You can also locate iframe by src URL
const mapFrame = page.frameLocator('iframe[src*="google.com/maps"]');

