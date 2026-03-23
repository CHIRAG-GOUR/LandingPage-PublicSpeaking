const puppeteer = require('puppeteer');
(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  page.on('console', msg => console.log('PAGE LOG:', msg.type(), msg.text()));
  page.on('pageerror', error => console.log('PAGE ERROR:', error.message));
  page.goto('http://localhost:5175').catch(e => console.log(e.message));
  await new Promise(r => setTimeout(r, 5000));
  const content = await page.content();
  console.log('CONTENT LENGTH:', content.length);
  const elements = await page.evaluate(() => document.body.innerHTML);
  console.log('BODY:', elements);
  await browser.close();
})();
