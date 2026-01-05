
class Loginpage {
    constructor(page) {
        this.page = page;
        this.emailTxt = page.locator('#userEmail');
        this.passwordTxt = page.locator('#userPassword');
        this.loginBtn = page.locator('#login');
        this.registerLink = page.locator('.text-reset');
        this.LoginText = page.locator('h1[class=login-title]');
    }

    async login(email, password) {
        await this.emailTxt.fill(email);
        await this.passwordTxt.fill(password);
        await this.loginBtn.click();
    }

    async clickRegisterLink() {
        await this.registerLink.click();
    }
}
module.exports = Loginpage;
