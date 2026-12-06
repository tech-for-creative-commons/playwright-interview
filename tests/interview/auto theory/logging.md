Network logs in Playwright?
The playwright provides a way to monitor browser network logs. You can capture all the request and response network logs and their status. Using the listener
page.on(‘request’, request =>
      console.log(‘>>’, request.method(), request.url()));
  page.on(‘response’, response =>
      console.log(‘<<‘, response.status(), response.url()));
  await page.goto(‘https://example.com’);
