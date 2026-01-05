class OrderHistoryPage {
    constructor(page) {
        this.page = page;
        this.ordersTable = page.locator('tbody');
        this.rows = page.locator('tbody tr');

    }

    async verifyOrderIdDisplayed(orderId) {

        await this.ordersTable.waitFor();
        const orderCount = await this.rows.count();
        let id = null;
        for (let i = 0; i < orderCount; i++) {
            id = await this.rows.nth(i).locator('th').textContent();
            if (orderId.includes(id)) {
                await this.rows.nth(i).locator('td').locator('button[class*=btn-primary]').click();
                break;
            }
        }
        return id;
    }
}
module.exports = OrderHistoryPage;