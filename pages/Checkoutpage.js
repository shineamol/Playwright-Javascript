class Checkoutpage {
    constructor(page) {
        this.page = page;
        this.addedProductName = page.locator('.cartSection h3');
        this.checkoutBtn = page.locator('button:has-text("Checkout")')
    }

    async clickCheckout() {
        await this.checkoutBtn.click();
    }
}
module.exports = Checkoutpage;