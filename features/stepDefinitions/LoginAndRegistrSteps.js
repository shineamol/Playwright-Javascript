const { Given, When, Then } = require('@cucumber/cucumber');
const POManager = require('../../pages/POManager');
const { expect } = require('@playwright/test');
const { faker } = require('@faker-js/faker');
const data = JSON.parse(JSON.stringify(require('../../testData/ExamplePOTestData.json')));


Given('user is on login page', async function () {

    this.poManager = new POManager(this.page);
    this.loginpage = this.poManager.getLoginPage();
    await expect(this.loginpage.LoginText).toBeVisible();
});

When('user enters username {string} and password {string}', async function (username, password) {
    await this.loginpage.login(username, password);

});

Then('user should be redirected to the product page', async function () {
    const productpage = this.poManager.getProductPage();
    await expect(productpage.signoutBtn).toBeVisible();
});

When('user click on register link', async function () {
    await this.loginpage.clickRegisterLink();
});

Then('fill the new user registration form', async function () {
    this.registerpage = this.poManager.getRegisterPage();
    await this.registerpage.enterFirstName(faker.person.firstName());
    await this.registerpage.enterLastName(faker.person.lastName());
    await this.registerpage.enterEmail(faker.internet.email());
    await this.registerpage.enterPhoneNumber(faker.string.numeric(10));
    await this.registerpage.selectOccupation(data.register.occupation);
    await this.registerpage.clickMaleRadioBtn();
    const confirmPass = await this.registerpage.enterPassword(faker.internet.password(8));
    await this.registerpage.enterConfirmPassword(confirmPass);
    await this.registerpage.checkTheCheckbox();
});

Then('click on register button', async function () {
    await this.registerpage.clickRegisterBtn();
});

Then('user should see the {string} message', async function (message) {
    await expect(this.registerpage.accountSuccessfulMsg).toHaveText(message);
});