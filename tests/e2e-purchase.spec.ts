import {getUser} from '../utils/userStore';
import {test, expect} from '../fixtures/fixture_pageObject';

test('Customer can search, add a product to cart, and complete checkout', async ({
    page,
    log,
    home,
    product,
    checkout,
}) => {
    const user = getUser();
    const productName = 'Combination Pliers';

    await log.login(user.email, user.password);
    await expect(page).toHaveURL('/account');

    await home.open();
    await home.searchProduct(productName);
    await home.openProduct(productName);

    await expect(product.productName).toHaveText(productName);
    await product.addProductToCart();

    await checkout.openCart();
    await expect(checkout.productTitle).toHaveText(productName);
    await expect(checkout.cartTotal).not.toHaveText('$0.00');

    await checkout.proceedFromCart();
    await checkout.fillBillingAddress();
    await checkout.payCashOnDelivery();
});
