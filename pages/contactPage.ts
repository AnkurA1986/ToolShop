import {Page, Locator, expect} from '@playwright/test';

export class contactPage {
    page: Page;
    contactNav: Locator;
    firstName: Locator;
    lastName: Locator;
    email: Locator;
    subject: Locator;
    message: Locator;
    send: Locator;
    success: Locator;

    constructor(page: Page) {
        this.page = page;
        this.contactNav = page.locator('[data-test="nav-contact"]');
        this.firstName = page.locator('[data-test="first-name"]');
        this.lastName = page.locator('[data-test="last-name"]');
        this.email = page.locator('[data-test="email"]');
        this.subject = page.locator('[data-test="subject"]');
        this.message = page.locator('[data-test="message"]');
        this.send = page.locator('[data-test="contact-submit"]');
        this.success = page.locator('.alert-success');
    }

    async open() {
        await this.page.goto('/');
        await this.contactNav.click();
        await expect(this.page).toHaveURL(/\/contact/);
        await expect(this.send).toBeVisible();
    }

    async submitMessage(data: {firstName: string; lastName: string; email: string; subject: string; message: string}) {
        await this.firstName.fill(data.firstName);
        await this.lastName.fill(data.lastName);
        await this.email.fill(data.email);
        await this.subject.selectOption({label: data.subject});
        await this.message.fill(data.message);
        await this.send.click();
        await expect(this.success).toContainText('Thanks for your message');
    }
}
