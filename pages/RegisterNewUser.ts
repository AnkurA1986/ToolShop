import {Page,Locator, expect} from '@playwright/test';
import testData from '../testData/register.json';
import { saveUser } from '../utils/userStore';

export class RegisterNewUser
{
    page:Page;
    firstName:Locator;
    lastName:Locator;
    dob:Locator;
    country:Locator;
    postalCode:Locator;
    houseNumber:Locator;
    street:Locator;
    city:Locator;
    state:Locator;
    phone:Locator;
    email:Locator;
    password:Locator;
    register_button:Locator;
    TextAfterRegister:Locator;

    constructor(page:Page)
    {
        this.page=page;
        this.firstName=page.locator('#first_name');
        this.lastName=page.locator('#last_name');
        this.dob=page.locator('#dob');
        this.country=page.locator('#country');
        this.postalCode=page.locator('#postal_code');
        this.houseNumber=page.locator('#house_number');
        this.street=page.locator('#street');
        this.city=page.locator('#city');
        this.state=page.locator('#state');
        this.phone=page.locator('#phone');
        this.email=page.locator('#email');
        this.password=page.locator('#password');
        this.register_button=page.locator('.btnSubmit');
        this.TextAfterRegister=page.locator('h3');
    }

    async fill_registrationForm()
    {
        await this.firstName.fill(testData.firstName);
        await this.lastName.fill(testData.lastName);
        await this.dob.fill(testData.dob);
        await this.country.selectOption({label:testData.country});
        await this.postalCode.fill(testData.postalCode);
        await this.houseNumber.fill(testData.houseNumber);

        await Promise.all([
            expect(this.street).not.toHaveValue(''),
            expect(this.city).not.toHaveValue(''),
            expect(this.state).not.toHaveValue(''),
        ]);

        await this.phone.fill(testData.phone);

        const email = testData.firstName.toLowerCase()+testData.lastName.toLowerCase()+Date.now()+'@gmail.com';
        console.log("Email- "+email);
        await this.email.fill(email);
        await this.password.fill(testData.password);

        saveUser({ email, password: testData.password }); 

        //await this.page.pause();
        await this.register_button.click();
        await this.TextAfterRegister.waitFor({state:"visible"});
    }

}