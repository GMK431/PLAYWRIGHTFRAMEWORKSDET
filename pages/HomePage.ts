import { Page, Locator } from '@playwright/test'

export class HomePage {

    private readonly page: Page;
    private readonly linkMyAccount: Locator;
    private readonly linkRegister: Locator;
    private readonly linkLogin: Locator;
    private readonly txtSearchbox: Locator;
    private readonly btnSearch: Locator;

    constructor(page: Page) {
        this.page = page;
        this.linkMyAccount = this.page.getByTitle("My Account");
        this.linkRegister = this.page.getByRole('link', { name: 'Register' });
        this.linkLogin = this.page.getByRole('link', { name: 'Login' });
        this.txtSearchbox = this.page.getByPlaceholder("Search");
        this.btnSearch = this.page.locator('span.input-group-btn > button');
    }

    async isHomePageExists() {

        let title = await this.page.title();

        if (title) {
            return true;
        }
        return false;
    }


    async clickMyAccount() {
        try {
            await this.linkMyAccount.click();
        } catch (error) {
            console.log(`Exception Occured : ${error}`);
            throw error;
        }
    }

    async clickRegister() {
        try {
            await this.linkRegister.click();
        } catch (error) {
            console.log(`Exception Occured : ${error}`);
            throw error;
        }
    }

    async clickLogin() {
        try {
            await this.linkLogin.click();
        } catch (error) {
            console.log(`Exception Occured : ${error}`);
            throw error;
        }
    }

    async enterproductName(pName: string) {
        try {
            await this.txtSearchbox.fill(pName);
        } catch (error) {
            console.log(`Exception Occured : ${error}`);
            throw error;
        }
    }

    async clickSearch() {
        try {
            await this.btnSearch.click();
        } catch (error) {
            console.log(`Exception Occured : ${error}`);
            throw error;
        }
    }
}