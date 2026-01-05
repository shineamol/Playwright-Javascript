const { test, expect } = require('@playwright/test');
const POManager = require('../pages/POManager');
const data = JSON.parse(JSON.stringify(require('../testData/ExamplePOTestData.json')));
const { faker } = require('@faker-js/faker');

test('Login with valid credentials', async ({ page }) => {
  await page.goto('/client/');
  const poManager = new POManager(page);
  const loginpage = poManager.getLoginPage();
  const productpage = poManager.getProductPage();
  await loginpage.login(data.email, data.password);
  await expect(productpage.signoutBtn).toBeVisible();
});

test('End to end test for place order', async ({ page }) => {
  await page.goto('/client/');
  const poManager = new POManager(page);
  const loginpage = poManager.getLoginPage();
  await loginpage.login(data.email, data.password);
  await page.waitForLoadState('networkidle');
  const productpage = poManager.getProductPage();
  await productpage.addProductToCart(data.productName);
  await productpage.goToCart();
  const checkoutpage = poManager.getCheckoutPage();
  await expect(checkoutpage.addedProductName).toHaveText(data.productName);
  await checkoutpage.clickCheckout();
  const placeOrderpage = poManager.getPlaceOrderPage();
  await placeOrderpage.selectMonth(data.month);
  await placeOrderpage.selectDate(data.date);
  await placeOrderpage.enterCvv(data.cvv);
  await placeOrderpage.enterName(data.name);
  await placeOrderpage.applyCouponCode(data.couponCode);
  await placeOrderpage.selectCountryToPlaceOrder(data.country);
  await placeOrderpage.placeOrder();
  const finalInfoPage = poManager.getFinalInfoPage();
  await expect(finalInfoPage.orderConfirmationMsg).toHaveText(" Thankyou for the order. ");
  await expect(finalInfoPage.productName).toHaveText(data.productName);

  const orderId = await finalInfoPage.getOrderId();
  await finalInfoPage.goToOrderHistoryPage();
  const orderHistorypage = poManager.getOrderHistoryPage();
  const id = await orderHistorypage.verifyOrderIdDisplayed(orderId);

  const orderSummarypage = poManager.getOrderSummaryPage();
  const mainId = await orderSummarypage.getMainId();
  expect(mainId).toBe(id);
});

test('Register new user', async ({ page }) => {
  const poManager = new POManager(page);
  const loginpage = poManager.getLoginPage();
  await loginpage.clickRegisterLink();
  const registerpage = poManager.getRegisterPage();
  await registerpage.enterFirstName(faker.person.firstName());
  await registerpage.enterLastName(faker.person.lastName());
  await registerpage.enterEmail(faker.internet.email());
  await registerpage.enterPhoneNumber(faker.string.numeric(10));
  await registerpage.selectOccupation(data.register.occupation);
  await registerpage.clickMaleRadioBtn();
  const confirmPass = await registerpage.enterPassword(faker.internet.password(8));
  await registerpage.enterConfirmPassword(confirmPass);
  await registerpage.checkTheCheckbox();
  await registerpage.clickRegisterBtn();
  await expect(registerpage.accountSuccessfulMsg).toHaveText('Account Created Successfully');
});