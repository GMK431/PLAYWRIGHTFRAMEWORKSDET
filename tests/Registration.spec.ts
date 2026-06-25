
import { test, expect } from '@playwright/test'
import { HomePage } from '../pages/HomePage'
import { RegistrationPage } from '../pages/RegistrationPage'
import { randomDataGenerator } from '../utils/randomDataGenerator'
import { TestConfig } from '../test.config'

//Declaring objects globally, so can be accessed through out the tests
let homePage: HomePage;
let regPage: RegistrationPage;
let testConfig = new TestConfig();

test.beforeEach("Basic Steps", async ({ page }) => {

    testConfig = new TestConfig();
    await page.goto(testConfig.appUrl);
    homePage = new HomePage(page);
    regPage = new RegistrationPage(page);
})

test("Fill registration Form @master @sanity @regression", async () => {

    expect(homePage.isHomePageExists()).toBeTruthy();
    await homePage.clickMyAccount();
    await homePage.clickRegister();


    await regPage.fillFirstName(randomDataGenerator.generateFirstName());
    await regPage.fillLastName(randomDataGenerator.generateLastName());
    await regPage.fillEmail(randomDataGenerator.generateEmail());
    await regPage.fillTelephone(randomDataGenerator.generateTelephone());

    const randomPassword = randomDataGenerator.generatePassword()
    await regPage.fillPassword(randomPassword);
    await regPage.fillConfirmPassword(randomPassword);
    await regPage.checkPrivacyPolicy();
    await regPage.clickContinue();

    const successMsg = await regPage.getMsgConfirmation();
    expect(successMsg).toContain("Your Account Has Been Created!");

})

test.afterEach("Basic Steps", async ({ page }) => {

    await page.waitForTimeout(5000);
    await page.close();
})