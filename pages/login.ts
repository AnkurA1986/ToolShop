import {Page, Locator, expect} from '@playwright/test';
import { getUser } from '../utils/userStore';

export class login{

    page:Page;
    email:Locator;
    password:Locator;
    SignInButton:Locator;
    login_button:Locator;

    constructor(page:Page)
    {
        this.page=page;
        this.email=page.locator('#email');
        this.password=page.locator('#password');
        this.SignInButton=page.locator("[routerlink='/auth/login']");
        this.login_button=page.locator('.btnSubmit');
    }

    async login(email:string, pass:string)
    {
        await this.page.goto('/');
        await this.SignInButton.click();
        await expect(this.page).toHaveURL('/auth/login');
        await this.email.fill(email);
        await this.password.fill(pass);
        //await this.page.pause();
        await this.login_button.click();
    }
}