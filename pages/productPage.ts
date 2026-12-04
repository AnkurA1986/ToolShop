import {Page, Locator, expect} from '@playwright/test';

export class productPage {
    page: Page;
    productName: Locator;
    unitPrice: Locator;
    addToCart: Locator;
    cartQuantity: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productName = page.locator('[data-test="product-name"]');
        this.unitPrice = page.locator('[data-test="unit-price"]');
        this.addToCart = page.locator('[data-test="add-to-cart"]');
        this.cartQuantity = page.locator('[data-test="cart-quantity"]');
    }

    async addProductToCart() {
        await expect(this.addToCart).toBeEnabled();
        await this.addToCart.click();
        await expect(this.cartQuantity).toHaveText('1');
    }
}
