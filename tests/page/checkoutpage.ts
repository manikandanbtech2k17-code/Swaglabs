import { Locator, Page } from "@playwright/test";

export class checkout {

    Page: Page;
    Firstname: Locator;
    Lastname: Locator;
    Zipcode: Locator;
    ContinueBtn: Locator;

    constructor(Page: Page) {

        this.Page = Page;

        this.Firstname = Page.locator("#first-name");
        this.Lastname = Page.locator("#last-name");
        this.Zipcode = Page.locator("#postal-code");
        this.ContinueBtn = Page.locator("#continue");
    }

    async final() {

        await this.Firstname.fill("Manikandan");
        await this.Lastname.fill("Ramesh");
        await this.Zipcode.fill("600056");

        await this.ContinueBtn.click();
    }
}