import { test, expect } from '@playwright/test'
import { HomePage } from '../pages/HomePage'
import { LoginPage } from '../pages/LoginPage'
import { TestConfig } from '../test.config'
import { MyAccountPage } from '../pages/MyAccountPage'

let homePage: HomePage;
let loginPage: LoginPage;
let testConfig: TestConfig;
let myAccountPage: MyAccountPage;

test.beforeEach("Basic Steps", async ({ page }) => {

    testConfig = new TestConfig();
    await page.goto(testConfig.appUrl);
    homePage = new HomePage(page);
    loginPage = new LoginPage(page);
    myAccountPage = new MyAccountPage(page);
})


test("Login @master @sanity @regression", async () => {

    await homePage.clickMyAccount();
    await homePage.clickLogin();
    await loginPage.fillEmail(testConfig.email);
    await loginPage.fillPassword(testConfig.password);
    await loginPage.clickLogin();
    expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();

})



test.afterEach("Basic Steps", async ({ page }) => {

    await page.waitForTimeout(5000);
    await page.close();
})