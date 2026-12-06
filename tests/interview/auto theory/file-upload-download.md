`How do you handle file uploads?`
```javascript

// For a standard file input:
await page.getByLabel('Upload resume').setInputFiles('fixtures/resume.pdf');

// If clicking a custom button opens the file chooser,
// I wait for the event before clicking:

const chooserPromise = page.waitForEvent('filechooser');

await page.getByRole('button', {name: 'Upload file'}).click();

const chooser = await chooserPromise;
await chooser.setFiles('fixtures/resume.pdf');

-------------------------------
`Upload the file`

// The playwright provides a special command to upload a single file or multiple files. 
// The command setInputFile() or setInputFiles() is used for uploading the file in Playwright.

// Upload single file:
    await page.getByLabel(‘Upload file ‘).setInputFiles(‘myfile.pdf’);

// Upload multiple files:
    await page.getByLabel(‘Upload files’).setInputFiles([‘file1.pdf’, ‘file2.pdf’]);

// Note: Passing empty array to setInputFiles() makes unselect the files if you are already selected.
    await page.getByLabel(‘Upload file’).setInputFiles([]);

-------------------------------
`How do you handle and verify downloads?`
// I wait for the download event while triggering the download.

const downloadPromise = page.waitForEvent('download');

await page.getByRole('button', {name: 'Export CSV'}).click();

const download = await downloadPromise;

expect(download.suggestedFilename()).toBe('report.csv');
// If required, I can also inspect the actual downloaded file contents.

----------------------------
// the above can also be written in below way
const [ download ] = await Promise.all([
  page.waitForEvent(‘download’),
  page.locator(‘button#delayed-download’).click(),   // Perform the action that initiates download
]);

// Once the download is complete you can get the downloaded path using the command
const downloadedPath = await download.path();
----------------------------
