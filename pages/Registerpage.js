class Registerpage {
    constructor(page) {
        this.page = page;

        this.firstName = page.locator('#firstName');
        this.lastName = page.locator('#lastName');
        this.email = page.locator('#userEmail');
        this.phoneNumber = page.locator('#userMobile');
        this.occupation = page.locator('select');
        this.maleRadioBtn = page.locator('input[value=Male]');
        this.password = page.locator('#userPassword');
        this.confirmPassword = page.locator('#confirmPassword');
        this.checkbox = page.locator('input[formcontrolname=required]');
        this.registerBtn = page.locator('#login');
        this.accountSuccessfulMsg = page.locator('div[class*=login] h1')
    }

    async enterFirstName(firstName) {
        await this.firstName.fill(firstName);
    }

    async enterLastName(lastName) {
        await this.lastName.fill(lastName);
    }

    async enterEmail(email) {
        await this.email.fill(email);
    }

    async enterPhoneNumber(phoneNumber) {
        await this.phoneNumber.fill(phoneNumber);
    }

    async selectOccupation(occupation) {
        await this.occupation.selectOption(occupation);
    }

    async clickMaleRadioBtn() {
        await this.maleRadioBtn.click();
    }

    async enterPassword(password) {
        await this.password.fill(password);
        const confirmPass = await this.password.inputValue();
        return confirmPass;
    }

    async enterConfirmPassword(confirmPassword) {
        await this.confirmPassword.fill(confirmPassword);
    }
    async checkTheCheckbox() {
        await this.checkbox.check();
    }

    async clickRegisterBtn() {
        await this.registerBtn.click();
    }
}
module.exports = Registerpage;