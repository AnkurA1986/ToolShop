import {Page,Locator} from '@playwright/test';

export class NavigateRegisterPage
{
    page:Page;
    SignInButton:Locator;
    register:Locator;
    firstField:Locator;

    constructor(page:Page)
    {
        this.page=page;
        this.SignInButton=page.locator("[routerlink='/auth/login']");
        this.register=page.locator("[routerlink='/auth/register']");
        this.firstField=page.getByLabel('First name');
    }

    async nav_to_register()
    {
        await this.page.goto('/');
        await this.SignInButton.click();
        await this.register.click();
        await this.firstField.waitFor({state:"visible"});

    }
}