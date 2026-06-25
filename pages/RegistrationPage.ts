import { Page, Locator } from '@playwright/test'

export class RegistrationPage {

    private readonly page: Page;

    private readonly txtFirstName: Locator;
    private readonly txtLastName: Locator;
    private readonly txtEmail: Locator;
    private readonly txtTelephone: Locator;
    private readonly txtPassword: Locator;
    private readonly txtConfirmPassword: Locator;
    private readonly chkdPolicy: Locator;
    private readonly btnContinue: Locator;
    private readonly msgConfirmation: Locator;

    constructor(page: Page) {
        this.page = page;

        this.txtFirstName = page.locator("#input-firstname");
        this.txtLastName = page.locator("#input-lastname");
        this.txtEmail = page.locator("#input-email");
        this.txtTelephone = page.locator("#input-telephone");
        this.txtPassword = page.locator("#input-password");
        this.txtConfirmPassword = page.locator("#input-confirm");
        this.chkdPolicy = page.locator('[name="agree"]');
        this.btnContinue = page.locator('input[type="submit"]');
        this.msgConfirmation = page.locator("h1:has-text('Your Account Has Been Created!')");
    }

    //@param fname
    async fillFirstName(fname: string) {
        await this.txtFirstName.fill(fname);
    }

    async fillLastName(lname: string) {
        await this.txtLastName.fill(lname);
    }

    async fillEmail(email: string) {
        await this.txtEmail.fill(email);
    }

    async fillTelephone(tel: string) {
        await this.txtTelephone.fill(tel);
    }

    async fillPassword(pswd: string) {
        await this.txtPassword.fill(pswd);
    }

    async fillConfirmPassword(pswd: string) {
        await this.txtConfirmPassword.fill(pswd);
    }

    async checkPrivacyPolicy() {
        await this.chkdPolicy.check();
    }

    async clickContinue() {
        await this.btnContinue.click();
    }

    async getMsgConfirmation(): Promise<string> {
        return await this.msgConfirmation.textContent() ?? '';
    }

}