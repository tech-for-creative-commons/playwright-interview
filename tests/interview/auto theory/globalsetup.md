`How do you define global setup and teardown?`
Global setup is useful for things that genuinely need to happen once before the overall test run.

For example:

- starting shared infrastructure
- preparing a mock service
- initializing a test environment
- Global teardown can clean up afterward.

I wouldn’t put normal test-specific data creation into global setup because that can make tests dependent on shared state.


`global setup and tear down explain?`
- The global setup is one-time setup that is needed for test execution. The global setup is executed before starting any tests. For example, if you want to set up some files, and URLs you can utilize this function.
- Similarly, the global teardown is a one-time teardown option provided by Playwright. The global teardown will be executed after all the tests are executed. This will be helpful to generate custom reports, sending emails, freeing up resources, etc.

- Example Global Set up
```typescript
// global-setup.js
module.exports = async config => {
  const {storageState } = config.projects[0].use;
};
// playwright.config.js
const config = {
  globalSetup: require.resolve(‘./global-setup’),
  use: {
    storageState: ‘state.json’,
  },
};
module.exports = config;

// Example Global Teardown
// global-teardown.js
module.exports = async config => {
 //Some code
};
// playwright.config.js
const config = {
  globalTeardown: require.resolve(‘./global-teardown),
  use: {
    storageState: ‘state.json’,
  },
};
 module.exports = config;
