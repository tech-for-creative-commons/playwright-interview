`How do you handle a custom dropdown or autocomplete?`

First, I check whether it is actually a native <select>.

If it’s a custom component, I automate the user interaction.
For example:
```javascript
await page.getByRole('combobox', { name: 'Country' }).click();
await page.getByRole('option', { name: 'Ireland' }).click();
```
If typing is required:

await page.getByRole('combobox', { name: 'Country' }).fill('Ire');

Then I wait for the option to appear and select it.
I don’t treat a custom dropdown like a native HTML select.

`Native <select> vs custom dropdown?`
For a native <select>, I use selectOption().

```javascript
await page.getByLabel('Country').selectOption({ label: 'Ireland' });
```

For a custom dropdown, selectOption() won't work because there is no actual <select> element.
In that case I interact with the component through clicks, typing and option selection.
