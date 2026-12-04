//import {test, expect} from '@playwright/test';
import { getUser } from '../utils/userStore';
import {test, expect} from '../fixtures/fixture_pageObject';

test('Login', async({page, log})=>{
    const user = getUser();
    await log.login(user.email, user.password);
    await expect(page).toHaveURL('/account');
    await expect(page.locator('h1')).toHaveText('My account');

})