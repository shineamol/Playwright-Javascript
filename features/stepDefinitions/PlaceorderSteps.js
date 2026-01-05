const { Given, When, Then } = require('@cucumber/cucumber');
const POManager = require('../../pages/POManager');
const { expect } = require('@playwright/test');
const data = JSON.parse(JSON.stringify(require('../../testData/ExamplePOTestData.json')));


Given('user login to the application successfully with valid username {string} and password {string}', async function (username, password) {
    this.poManager = new POManager(this.page);
    const loginpage = this.poManager.getLoginPage();
    await loginpage.login(username, password);
});

When('user add products to the cart', async function () {
    this.productpage = this.poManager.getProductPage();
    await this.page.waitForLoadState('networkidle');
    await this.productpage.addProductToCart(data.productName);
});

When('click on the cart icon', async function () {
    await this.productpage.goToCart();
});

Then('verify added product in the cart', async function () {
    this.checkoutpage = this.poManager.getCheckoutPage();
    await expect(this.checkoutpage.addedProductName).toHaveText(data.productName);
});

Then('click on checkout button', async function () {
    await this.checkoutpage.clickCheckout();
});

When('user fill the place order form', async function () {
    this.placeOrderpage = this.poManager.getPlaceOrderPage();
    await this.placeOrderpage.selectMonth(data.month);
    await this.placeOrderpage.selectDate(data.date);
    await this.placeOrderpage.enterCvv(data.cvv);
    await this.placeOrderpage.enterName(data.name);
    await this.placeOrderpage.applyCouponCode(data.couponCode);
    await this.placeOrderpage.selectCountryToPlaceOrder(data.country);

});

When('click on the place order button', async function () {
    await this.placeOrderpage.placeOrder();
});

Then('verify order placed successfully with message {string}', async function (message) {
    this.finalInfoPage = this.poManager.getFinalInfoPage();
    await expect(this.finalInfoPage.orderConfirmationMsg).toHaveText(message);
});

Then('verify the product name in the order details', async function () {
    await expect(this.finalInfoPage.productName).toHaveText(data.productName);
});

When('user click on the order history page link', async function () {
    await this.finalInfoPage.goToOrderHistoryPage();
});

When('verify the matching order id in the order table and view that order details in summary page', async function () {
    const orderId = await this.finalInfoPage.getOrderId();
    const orderHistorypage = this.poManager.getOrderHistoryPage();
    this.id = await orderHistorypage.verifyOrderIdDisplayed(orderId);
});

Then('verify summary page product id is same as the ordered product id', async function () {
    const orderSummarypage = this.poManager.getOrderSummaryPage();
    const mainId = await orderSummarypage.getMainId();
    expect(mainId).toBe(this.id);
});