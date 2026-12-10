import{test,expect} from '../../fixtures/appFixtures';

test.describe('Login Page tests', () => {
    test('should login with valid credentials',{tag:'@smoke'}, async ({ loginPage, productsPage }) => {
        await loginPage.navigateTo();
        await expect(loginPage.isSwagelabsLogoVisible()).resolves.toBe(true);
        await loginPage.login('standard_user');
        await expect(productsPage.isProductPageLoaded()).resolves.toBe(true);
        //after login in logout from application
        await productsPage.logout();
    });
    test('should show error msg with locked out user',{tag:'@regression'}, async ({ loginPage }) => {
        await loginPage.navigateTo();
        await expect(loginPage.isSwagelabsLogoVisible()).resolves.toBe(true);
        await loginPage.login('locked_out_user');
        const errorMessage = await loginPage.getErrorMessage();
        await expect(errorMessage).toBe('Epic sadface: Sorry, this user has been locked out.');
    });
    test('should show error msg with invalid user',{tag:'@sanity'}, async ({ loginPage }) => {
        await loginPage.navigateTo();
        await expect(loginPage.isSwagelabsLogoVisible()).resolves.toBe(true);
        await loginPage.login('INVALID_USER');
        const errorMessage = await loginPage.getErrorMessage();
        await expect(errorMessage).toBe('Epic sadface: Username and password do not match any user in this service');
    });

})
