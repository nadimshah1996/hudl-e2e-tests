import { Page } from '@playwright/test';
import { SignInPage } from './sign-in.page';
import { HudlPage } from './hudl-page';
import { HudlHomePage } from './hudl-homepage';

export class PageObjectManager {
    private _signInPage: SignInPage;
    private _hudlPage: HudlPage;
    private _hudlHomePage: HudlHomePage;

    constructor(page: Page) {
        this._signInPage = new SignInPage(page);
        this._hudlPage = new HudlPage(page);
        this._hudlHomePage = new HudlHomePage(page);
    }

    get signInPage(): SignInPage {
        return this._signInPage;
    }
    
    get hudlPage(): HudlPage { 
        return this._hudlPage;
    }
    get hudlHomePage(): HudlHomePage {
        return this._hudlHomePage;
    }
}