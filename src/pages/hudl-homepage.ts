import {type Locator, type Page} from '@playwright/test';

export class HudlHomePage {
    page: Page;
    searchBox: Locator;
    constructor(page: Page) {
        this.page = page;
        this.searchBox = page.locator('');
    }
}