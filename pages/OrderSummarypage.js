class OrderSummarypage {
    constructor(page) {
        this.page = page;
        this.mainId = page.locator('.-main');
    }

    async getMainId() {
        await this.mainId.waitFor();
        return await this.mainId.textContent();
    }
}
module.exports = OrderSummarypage;