class FinalInfoPage {
    constructor(page) {
        this.page = page;
        this.orderConfirmationMsg = page.locator('text= Thankyou for the order. ');
        this.productName = page.locator('text=ZARA COAT 3');
        this.orderIdActual = page.locator('.ng-star-inserted').nth(2);
        this.OrderHistoryPage = page.locator('label[routerlink="/dashboard/myorders"]')
    }

    async getOrderId() {
        const orderIdActualText = await this.orderIdActual.textContent();
        const orderId = orderIdActualText.split('|').map(x => x.trim()).filter(Boolean)[0];
        return orderId;
    }

    async goToOrderHistoryPage() {
        await this.OrderHistoryPage.click();
    }
}
module.exports = FinalInfoPage;