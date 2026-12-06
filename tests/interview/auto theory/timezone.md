Q63. How do you test different locales and timezones?
I can configure them at the browser context level.

const context = await browser.newContext({
    locale: 'de-DE',
    timezoneId: 'Europe/Berlin'
});
Then I can validate things such as:

date format
currency
number format
translated content
timezone-dependent behavior
This is particularly useful when the application is used across multiple countries.