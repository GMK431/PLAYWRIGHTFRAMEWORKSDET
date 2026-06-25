import { test, expect } from '@playwright/test'
import { HomePage } from '../pages/HomePage'
import { LoginPage } from '../pages/LoginPage'
import { MyAccountPage } from '../pages/MyAccountPage'
import { TestConfig } from '../test.config'
import { dataProvider } from '../utils/dataProvider'


let homePage: HomePage;
let loginPage: LoginPage;
let testConfig: TestConfig;
let myAccountPage: MyAccountPage;

//Load JSON test data from file
const jsonfilePath = 'testdata/loginData.json';
const jsontestData = dataProvider.jsonReader(jsonfilePath);

for (const data of jsontestData) {
    test(`Login Test with JSON Data: ${data.testName} @datadriven`, async ({ page }) => {

        testConfig = new TestConfig();
        await page.goto(testConfig.appUrl);
        homePage = new HomePage(page);
        loginPage = new LoginPage(page);
        myAccountPage = new MyAccountPage(page);

        await homePage.clickMyAccount();
        await homePage.clickLogin();
        await loginPage.fillEmail(data.email);
        await loginPage.fillPassword(data.password);
        await loginPage.clickLogin();

        if (data.expected.toLowerCase() == 'success') {
            expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
        } else {
            expect(await loginPage.getLoginErrorMessage()).toContain("Warning: No match for E-Mail Address and/or Password.");
        }

    })
}



//Load JSON test data from file
const csvfilePath = 'testdata/loginData.csv';
const csvtestData = dataProvider.csvReader(csvfilePath);

for (const data of csvtestData) {
    test(`Login Test with CSV Data: ${data.testName} @datadriven`, async ({ page }) => {

        testConfig = new TestConfig();
        await page.goto(testConfig.appUrl);
        homePage = new HomePage(page);
        loginPage = new LoginPage(page);
        myAccountPage = new MyAccountPage(page);

        await homePage.clickMyAccount();
        await homePage.clickLogin();
        await loginPage.fillEmail(data.email);
        await loginPage.fillPassword(data.password);
        await loginPage.clickLogin();

        if (data.expected.toLowerCase() == 'success') {
            expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
        } else {
            expect(await loginPage.getLoginErrorMessage()).toContain("Warning: No match for E-Mail Address and/or Password.");
        }

    })
}