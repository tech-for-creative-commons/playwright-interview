`Q38. How do you create and clean up test data?`
I prefer using API-based setup where possible.

For example:

const user = await createTestUser();
Then after the test:

await deleteTestUser(user.id);

A fixture is a good place for this because it can create the data before the test and clean it up afterward.

That keeps tests independent and avoids leaving a large amount of test data behind.


`Q70. How do you manage environment-specific configuration?`
I don’t hard-code environment URLs and credentials into tests.

For example:

use: {
    baseURL: process.env.BASE_URL
}
The CI pipeline can provide the appropriate environment.

Credentials should come from the CI secret store.

The same code should ideally be able to run against different controlled environments without modifying the test itself.