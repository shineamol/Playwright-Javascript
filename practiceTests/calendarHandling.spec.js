const { test, expect } = require('@playwright/test');

test('calendar handling test', async ({ page }) => {
    const date = '15';
    const month = 'January';
    const year = '2026';
    await page.goto('https://www.globalsqa.com/demo-site/datepicker/#Simple%20Date%20Picker');
    await page.frameLocator('iframe.demo-frame').nth(0).locator('#datepicker').click();
    const calendarMonth = await page.frameLocator('iframe.demo-frame').nth(0).locator('.ui-datepicker-month').textContent();
    const calendarYear = await page.frameLocator('iframe.demo-frame').nth(0).locator('.ui-datepicker-year').textContent();
    while (calendarMonth !== month || calendarYear !== year) {
        await page.frameLocator('iframe.demo-frame').nth(0).locator('.ui-datepicker-next').click();
        break;
    }
    const dates = await page.frameLocator('iframe.demo-frame').nth(0).locator('td a').count();
    for (let i = 0; i < dates; i++) {
        const dateText = await page.frameLocator('iframe.demo-frame').nth(0).locator('td a').nth(i).textContent();
        if (dateText === date) {
            await page.frameLocator('iframe.demo-frame').nth(0).locator('td a').nth(i).click();
            break;
        }
    }

});

test('Popup handling test', async ({ page }) => {
    await page.goto('https://demoqa.com/alerts');
    await page.on('dialog', dialog => dialog.accept());
    await page.locator('#alertButton').click();
    await page.locator('#timerAlertButton').click();
    await page.locator('#confirmButton').click();
    await page.locator('#promtButton').click();

});

test('Mouse hover handling test', async ({ page }) => {
    await page.goto('https://demoqa.com/tool-tips');
    await page.locator('#toolTipButton').hover();
    await page.locator('#toolTipTextField').hover();
});