`How do you test geolocation-dependent functionality?`
I can create a browser context with a specific location.

const context = await browser.newContext({
    geolocation: {
        latitude: 53.3498,
        longitude: -6.2603
    },
    permissions: ['geolocation']
});

Now I can test features such as: “Stores near me”
without relying on a physical device’s GPS.