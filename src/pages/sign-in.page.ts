import { type Locator, type Page } from '@playwright/test';


export class SignInPage {
    page: Page
    userName; Locator;
    password: Locator;
    continue : Locator;

    constructor(page: Page) {
        this.page = page;
        this.userName = this.page.locator('#username');
        this.password = this.page.locator('#password');
        this.continue = this.page.getByRole('button', { name: 'Continue', exact: true });
    }

    async signIn(userName: string, password: string) {
        await this.userName.waitFor({ state: 'visible' });
        await this.userName.fill(userName);
        await this.password.fill(password);
        await this.continue.click();
        }
    }