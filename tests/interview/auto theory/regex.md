// Exact URL match
await expect(page).toHaveURL('https://example.com/dashboard');

// Partial match using regex — useful for dynamic URLs
await expect(page).toHaveURL(/dashboard/);
await expect(page).toHaveURL(/order\/\d+/); // matches /order/1234

// Using string includes — check URL contains this text
const url = page.url();
expect(url).toContain('/order/');
expect(url).toContain('status=success');


 After placing an order, the URL might be
/order/5892/confirmation
where 5892 is dynamic. Use regex
/order\/\d+\/confirmation/
to match any order ID number.