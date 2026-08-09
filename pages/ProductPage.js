class ProductPage {
    constructor(page) {
        this.page = page;

        this.productList = page.locator('.inventory_item');
        this.productNames = page.locator('.inventory_item_name');
        this.productPrices = page.locator('.inventory_item_price');
        this.addToCartButtons = page.getByRole('button', {
            name: /Add to cart/i
        });

        // cart locators
        this.cartLink = page.locator('.shopping_cart_link');
        this.cartBadge = page.locator('.shopping_cart_badge');
    }

    async getProductCount() {
        return await this.productList.count();
    }

    async getProductNames() {
        return await this.productNames.allTextContents();
    }

    async getProductPrices() {
        return await this.productPrices.allTextContents();
    }

    async addProductToCart(productName) {
        await this.productList
            .filter({ hasText: productName })
            .getByRole('button', { name: /Add to cart/i })
            .click();
    }

    //add cart methods

    async getCartItemCount() {
        return await this.cartBadge.textContent();
}

    async openCart() {
        await this.cartLink.click();
}

    // add checkout methods

    // checkout methods

    async clickCheckout() {
        await this.page.getByRole('button', { name: 'Checkout' }).click();
}

    async fillCheckoutInformation(firstName, lastName, postalCode) {
        await this.page.getByPlaceholder('First Name').fill(firstName);
        await this.page.getByPlaceholder('Last Name').fill(lastName);
        await this.page.getByPlaceholder('Zip/Postal Code').fill(postalCode);
}

    async clickContinue() {
        await this.page.getByRole('button', { name: 'Continue' }).click();
}

    async clickFinish() {
        await this.page.getByRole('button', { name: 'Finish' }).click();
}

}

module.exports = ProductPage;