class Productpage {
    constructor(page) {
        this.page = page;
        this.signoutBtn = page.getByRole('button', { name: ' Sign Out ' });
        this.products = page.locator('.card-body');
        this.cartBtn = page.locator('button[routerlink="/dashboard/cart"]')
    }

    async addProductToCart(productName) {
        const numberOfProducts = await this.products.count();
        for (let i = 0; i < numberOfProducts; i++) {
            const productName = await this.products.nth(i).locator('b').textContent();
            if (productName === productName) {
                await this.products.nth(i).locator('button:has-text("Add To Cart")').click();
                break;
            }
        }

    }

    async goToCart() {
        await this.cartBtn.click();
    }

}
module.exports = Productpage;