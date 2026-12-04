import {NavigateRegisterPage} from '../pages/NavigateRegisterPage';
import {RegisterNewUser} from '../pages/RegisterNewUser';
import {login} from '../pages/login';
import {homePage} from '../pages/homePage';
import {productPage} from '../pages/productPage';
import {checkoutPage} from '../pages/checkoutPage';
import {contactPage} from '../pages/contactPage';
import {test as base, expect} from '@playwright/test';

type fixtures={
    nav_register:NavigateRegisterPage;
    register_form:RegisterNewUser;
    log:login;
    home:homePage;
    product:productPage;
    checkout:checkoutPage;
    contact:contactPage;
}

export const test = base.extend<fixtures>({
    nav_register : async({page}, use)=>{
        await use (new NavigateRegisterPage(page));
    },

    register_form : async({page}, use)=>{
        await use (new RegisterNewUser(page));
    },
    log : async({page}, use)=>{
        await use (new login(page));
    },
    home : async({page}, use)=>{
        await use (new homePage(page));
    },
    product : async({page}, use)=>{
        await use (new productPage(page));
    },
    checkout : async({page}, use)=>{
        await use (new checkoutPage(page));
    },
    contact : async({page}, use)=>{
        await use (new contactPage(page));
    },
})
export {expect};

