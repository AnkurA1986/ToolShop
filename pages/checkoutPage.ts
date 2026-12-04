import {Page, Locator, expect} from '@playwright/test';
import testData from '../testData/register.json';

export class checkoutPage {
    page: Page;
    cart: Locator;
    productTitle: Locator;
    cartTotal: Locator;
    proceedCart: Locator;
    proceedSignIn: Locator;
    country: Locator;
    postalCode: Locator;
    houseNumber: Locator;
    street: Locator;
    city: Locator;
    state: Locator;
    proceedBilling: Locator;
    paymentMethod: Locator;
    finish: Locator;
    paymentSuccess: Locator;
    orderConfirmation: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cart = page.locator('[data-test="nav-cart"]');
        this.productTitle = page.locator('[data-test="product-title"]');
        this.cartTotal = page.locator('[data-test="cart-total"]');
        this.proceedCart = page.locator('[data-test="proceed-1"]');
        this.proceedSignIn = page.locator('[data-test="proceed-2"]');
        this.country = page.locator('[data-test="country"]');
        this.postalCode = page.locator('[data-test="postal_code"]');
        this.houseNumber = page.locator('[data-test="house_number"]');
        this.street = page.locator('[data-test="street"]');
        this.city = page.locator('[data-test="city"]');
        this.state = page.locator('[data-test="state"]');
        this.proceedBilling = page.locator('[data-test="proceed-3"]');
        this.paymentMethod = page.locator('[data-test="payment-method"]');
        this.finish = page.locator('[data-test="finish"]');
        this.paymentSuccess = page.getByText('Payment was successful');
        this.orderConfirmation = page.locator('#order-confirmation');
    }

    async openCart() {
        await this.cart.click();
        await expect(this.page).toHaveURL(/\/checkout/);
        await expect(this.proceedCart).toBeVisible();
    }

    async proceedFromCart() {
        await this.proceedCart.click();
        await expect(this.proceedSignIn).toBeVisible();
        await this.proceedSignIn.click();
    }

    async fillBillingAddress() {
        await this.country.selectOption({label: testData.country});
        await this.postalCode.fill(testData.postalCode);
        await this.houseNumber.fill(testData.houseNumber);

        await Promise.all([
            expect(this.street).not.toHaveValue(''),
            expect(this.city).not.toHaveValue(''),
            expect(this.state).not.toHaveValue(''),
        ]);

        await this.proceedBilling.click();
        await expect(this.paymentMethod).toBeEnabled();
    }

    async payCashOnDelivery() {
        await this.paymentMethod.selectOption({label: 'Cash on Delivery'});
        await this.finish.click();
        await expect(this.paymentSuccess).toBeVisible();
        await this.finish.dispatchEvent('click');
        await expect(this.orderConfirmation).toContainText('Thanks for your order!');
        await expect(this.orderConfirmation).toContainText(/INV-\d+/);
    }
}
