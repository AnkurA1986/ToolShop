import {Page, Locator, expect} from '@playwright/test';

export class homePage {
    page: Page;
    searchInput: Locator;
    searchSubmit: Locator;
    productNames: Locator;
    cart: Locator;
    cartQuantity: Locator;

    constructor(page: Page) {
        this.page = page;
        this.searchInput = page.locator('[data-test="search-query"]');
        this.searchSubmit = page.locator('[data-test="search-submit"]');
        this.productNames = page.locator('[data-test="product-name"]');
        this.cart = page.locator('[data-test="nav-cart"]');
        this.cartQuantity = page.locator('[data-test="cart-quantity"]');
    }

    async open() {
        await this.page.goto('/');
        await expect(this.productNames.first()).toBeVisible();
    }

    async searchProduct(name: string) {
        await this.searchInput.fill(name);
        await this.searchSubmit.click();
        await expect(this.productNames.filter({hasText: name}).first()).toBeVisible();
    }

    async openProduct(name: string) {
        await this.productNames.filter({hasText: name}).first().click();
    }
}
