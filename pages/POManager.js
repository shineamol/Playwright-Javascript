const Loginpage = require('./Loginpage');
const Productpage = require('../pages/Productpage');
const Checkoutpage = require('../pages/Checkoutpage');
const PlaceOrderpage = require('../pages/PlaceOrderpage');
const FinalInfoPage = require('../pages/FinalInfoPage');
const OrderHistorypage = require('../pages/OrderHistorypage');
const OrderSummarypage = require('../pages/OrderSummarypage');
const Registerpage = require('../pages/Registerpage');

class POManager {
    constructor(page) {
        this.page = page;
        this.loginpage = new Loginpage(this.page);
        this.productpage = new Productpage(this.page);
        this.checkoutpage = new Checkoutpage(this.page);
        this.placeOrderpage = new PlaceOrderpage(this.page);
        this.finalInfoPage = new FinalInfoPage(this.page);
        this.orderHistorypage = new OrderHistorypage(this.page);
        this.orderSummarypage = new OrderSummarypage(this.page);
        this.registerpage = new Registerpage(this.page);
    }

    getLoginPage() {
        return this.loginpage;
    }

    getProductPage() {
        return this.productpage;
    }

    getCheckoutPage() {
        return this.checkoutpage;
    }

    getPlaceOrderPage() {
        return this.placeOrderpage;
    }

    getFinalInfoPage() {
        return this.finalInfoPage;
    }

    getOrderHistoryPage() {
        return this.orderHistorypage;
    }

    getOrderSummaryPage() {
        return this.orderSummarypage;
    }

    getRegisterPage() {
        return this.registerpage;
    }
}
module.exports = POManager;