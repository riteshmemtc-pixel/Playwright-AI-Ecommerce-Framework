const { test, expect } = require('@playwright/test');
const LoginPage = require('../../pages/LoginPage');
const ProductPage = require('../../pages/ProductPage');
const users = require('../../testData/users.json');

test('Verify product list', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const productPage = new ProductPage(page);

    await loginPage.navigate();

    await loginPage.login(
        users.validUser.username,
        users.validUser.password
    );

    const productCount = await productPage.getProductCount();
    expect(productCount).toBeGreaterThan(0);

    const productNames = await productPage.getProductNames();
    expect(productNames.length).toBeGreaterThan(0);

    const productPrices = await productPage.getProductPrices();
    expect(productPrices.length).toBeGreaterThan(0);
});

// add to cart 

test('Verify user can add product to cart', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const productPage = new ProductPage(page);

    await loginPage.navigate();

    await loginPage.login(
        users.validUser.username,
        users.validUser.password
    );

    await productPage.addProductToCart('Sauce Labs Backpack');

    const cartCount = await productPage.getCartItemCount();

    expect(cartCount).toBe('1');

    await productPage.openCart();

    await expect(
        page.getByText('Sauce Labs Backpack')
    ).toBeVisible();
});



// PART 3 — Checkout test


test('Verify user can complete checkout', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const productPage = new ProductPage(page);

    await loginPage.navigate();

    await loginPage.login(
        users.validUser.username,
        users.validUser.password
    );

    await productPage.addProductToCart(
        'Sauce Labs Backpack'
    );

    const cartCount =
        await productPage.getCartItemCount();

    expect(cartCount).toBe('1');

    await productPage.openCart();

    await expect(
        page.getByText('Sauce Labs Backpack')
    ).toBeVisible();

    await productPage.clickCheckout();

    await productPage.fillCheckoutInformation(
        'Ritesh',
        'Srivastava',
        '201001'
    );

    await productPage.clickContinue();

    await expect(
        page.getByText('Checkout: Overview')
    ).toBeVisible();

    await productPage.clickFinish();

    await expect(
        page.getByText('Thank you for your order!')
    ).toBeVisible();

});

// PART 4 — Complete E2E test
test('Verify complete e-commerce purchase flow', async ({ page }) => {

    const loginPage = new LoginPage(page);
    const productPage = new ProductPage(page);

    await loginPage.navigate();

    await loginPage.login(
        users.validUser.username,
        users.validUser.password
    );

    const productCount =
        await productPage.getProductCount();

    expect(productCount).toBeGreaterThan(0);

    await productPage.addProductToCart(
        'Sauce Labs Backpack'
    );

    const cartCount =
        await productPage.getCartItemCount();

    expect(cartCount).toBe('1');

    await productPage.openCart();

    await expect(
        page.getByText('Sauce Labs Backpack')
    ).toBeVisible();

    await productPage.clickCheckout();

    await productPage.fillCheckoutInformation(
        'Ritesh',
        'Srivastava',
        '201001'
    );

    await productPage.clickContinue();

    await expect(
        page.getByText('Checkout: Overview')
    ).toBeVisible();

    await productPage.clickFinish();

    await expect(
        page.getByText('Thank you for your order!')
    ).toBeVisible();

    expect(true).toBe(false);

});