import { test, expect } from '@playwright/test';
import { PageObjectManager } from '../pages/page-object.manager';
import { USERNAME, PASSWORD } from '../setup/credentials';

test.describe('Validate hudl login page', () => {
    let pageObjectManager: PageObjectManager

    test.beforeEach(async ({ page }) => {
        pageObjectManager = new PageObjectManager(page);
        await page.goto('https://www.hudl.com/en_gb/');
    });

    test('Verify user can log into Hudl', async ({ page }) => {
        await expect(pageObjectManager.hudlPage.loginTab).toBeVisible();
        await pageObjectManager.hudlPage.loginTab.click();
        await expect(pageObjectManager.hudlPage.loginPage).toBeVisible();
        await pageObjectManager.hudlPage.loginPage.click();
        await pageObjectManager.signInPage.userName.fill(USERNAME);
        await pageObjectManager.signInPage.continue.click();
        await pageObjectManager.signInPage.password.fill(PASSWORD);
        await pageObjectManager.signInPage.continue.click();
        await expect(page).toHaveURL('https://www.hudl.com/home');
    });
});