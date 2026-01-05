const { time } = require("console");

class PlaceOrderpage {
    constructor(page) {
        this.page = page;
        this.expiryMonth = page.locator('.ddl').nth(0);
        this.expiryDate = page.locator('.ddl').nth(1);
        this.cvvCode = page.locator('.small input').nth(0);
        this.nameOnCard = page.locator('input[class*="input"]').nth(2);
        this.applyCoupon = page.locator('input[name*="coupon"]');
        this.applyCouponBtn = page.locator('button[class*=btn-primary]');
        this.selectCountry = page.locator('input[placeholder*=Select]');
        this.clickCountry = page.locator('.ta-item');
        this.placeOrderBtn = page.locator('.action__submit ');
    }

    async selectMonth(month) {
        await this.expiryMonth.selectOption(month);
    }

    async selectDate(date) {
        await this.expiryDate.selectOption(date);
    }

    async enterCvv(cvv) {
        await this.cvvCode.fill(cvv);
    }

    async enterName(name) {
        await this.nameOnCard.fill(name);
    }

    async applyCouponCode(couponCode) {
        await this.applyCoupon.fill(couponCode);
        await this.applyCouponBtn.click();
    }

    async selectCountryToPlaceOrder(country) { 
        await this.selectCountry.waitFor();
        await this.selectCountry.fill('');
        await this.selectCountry.pressSequentially(country, { delay: 1000});
        await this.clickCountry.filter({hasText: country}).waitFor();
        await this.clickCountry.filter({ hasText: country }).click();
    }

    async placeOrder() {
        await this.placeOrderBtn.click();
    }
}
module.exports = PlaceOrderpage;