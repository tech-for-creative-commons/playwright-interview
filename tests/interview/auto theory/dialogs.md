`How do you handle browser dialogs?`
Browser dialogs (alert, confirm, prompt) are handled using the dialog event. You must register the handler BEFORE triggering the action that opens the dialog.
```javascript

// Handle Alert — click OK
page.on('dialog', dialog => dialog.accept());
await page.click('#show-alert-btn');

// Handle Confirm — click Cancel
page.on('dialog', dialog => dialog.dismiss());
await page.click('#delete-btn');

// Handle Prompt — type a value and click OK
page.on('dialog', async dialog => {
  console.log('Dialog message:', dialog.message());
  await dialog.accept('Rahul Sharma'); // type this in the prompt
});

await page.click('#enter-name-btn');


======================
page.once('dialog', dialog => {dialog.accept();});

await page.getByRole('button', {name: 'Delete account'}).click();

// This applies to alert, confirm and prompt dialogs.

// One important point is that I don’t register a generic handler without understanding the expected behavior.

// If the test expects a confirmation dialog, I want to explicitly validate that behavior.