import { Page, Locator } from '@playwright/test'

export class LoginPage {

    private readonly page: Page;
    private readonly txtEmailAddress: Locator;
    private readonly txtPassword: Locator;
    private readonly btnLogin: Locator;
    private readonly txtMsgError: Locator;

    constructor(page: Page) {
        this.page = page;
        this.txtEmailAddress = page.locator("#input-email");
        this.txtPassword = page.locator("#input-password");
        this.btnLogin = page.locator("input[value='Login']");
        this.txtMsgError = page.locator("div.alert ");
    }

    async fillEmail(email: string) {
        await this.txtEmailAddress.fill(email);
    }

    async fillPassword(password: string) {
        await this.txtPassword.fill(password);
    }

    async clickLogin() {
        await this.btnLogin.click();
    }


    /**
     * Performs complete login action
     * @param email - Email address to enter
     * @param password - Password to enter
     */
    async login(email: string, password: string) {
        await this.fillEmail(email);
        await this.fillPassword(password);
        await this.clickLogin();
    }

    async getLoginErrorMessage() {
        return (this.txtMsgError.textContent());
    }
}