import{Locator, Page, test} from "@playwright/test"
export class Finish{

      Page: Page;
    cancelbtn:Locator;
    finishbtn:Locator;

    constructor(page:Page){
         this.Page = page;
        this.cancelbtn= page.locator("#cancel");
        this.finishbtn= page.locator("#finish");
    }
    async Finally()
{
    
    await this.finishbtn.click();
     await this.Page.waitForURL("**/checkout-complete.html");
}

};