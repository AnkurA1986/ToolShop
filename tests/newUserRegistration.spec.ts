import {test, expect} from '../fixtures/fixture_pageObject';

test('Register new user', async({page, nav_register, register_form})=>{
    await nav_register.nav_to_register();
    await register_form.fill_registrationForm();
    await expect(page).toHaveURL('/auth/login');
    await expect(page.locator('h3')).toHaveText('Login');
})