const { Before, After, Status, AfterStep } = require('@cucumber/cucumber');
const playwright = require('@playwright/test');
const POManager = require('../../pages/POManager');
const path = require('path');

Before(async function () {
    const browser = await playwright.chromium.launch({ headless: false });
    const context = await browser.newContext();
    this.page = await context.newPage();
    await this.page.goto('https://rahulshettyacademy.com/client/');
    this.poManager = new POManager(this.page);
});

AfterStep(async function ({result}) {
if(result.status === Status.FAILED) {
   await this.page.screenshot({path: `Screenshots/screenshot-${Date.now()}.png`});
}
});

After(async function () {
    await this.page.close();
});