import { test, chromium } from '@playwright/test';

test('launch chrome and open new tab', async () => {

    const browser = await chromium.launch({
        channel: 'chrome'
    });

    const page = await browser.newPage();
    await page.goto('https://www.google.com');

    const [newTab] = await Promise.all([
        // browser.context().waitForEvent('page'),
        page.getByRole('link', { name: /GMail/ }).click(),
    ]);

    // await newTab.waitForLoadState('documentloaded');

    // Now we can perform any actions in new tab


});