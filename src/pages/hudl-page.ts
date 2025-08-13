import {type Locator, type Page} from '@playwright/test';

export class HudlPage {
    page: Page;
    loginTab: Locator;
    loginPage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.loginTab = page.locator('[data-qa-id="login-select"]');
        this.loginPage = page.locator('[data-qa-id="login-hudl"]');
    }

}