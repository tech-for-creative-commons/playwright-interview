import { test, expect } from '@playwright/test';

test('Custom header', async ({ request }) => {
    // Send request with Authorization header (Bearer token)
    const response = await request.get('https://api.example.com/orders', {
        headers: {
            // 'Authorization': `Bearer ${process.env.API_TOKEN}`,
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        }
    });

    expect(response.status()).toBe(200);

    // You can also set headers globally for all requests
    // in playwright.config.js
    use: {
        extraHTTPHeaders: {
            // 'Authorization': `Bearer ${process.env.API_TOKEN}`
        }
    }
});