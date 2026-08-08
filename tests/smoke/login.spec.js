// Login test scenarios

const { test, expect } = require('@playwright/test');
const LoginPage = require('../../pages/LoginPage');
const users = require('../../testData/users.json');

test.describe('Login Module', () => {

    test('Verify valid user can login successfully', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.navigate();

        await loginPage.login(
            users.validUser.username,
            users.validUser.password
        );

        await expect(page).toHaveURL(/inventory/);

    });

});

test('Verify invalid user cannot login', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
        users.invalidUser.username,
        users.invalidUser.password
    );

    await expect(page).toHaveURL('https://www.saucedemo.com/');

});

test('Verify locked user cannot login', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
        users.lockedUser.username,
        users.lockedUser.password
    );

    await expect(page).toHaveURL("https://www.saucedemo.com/");

});