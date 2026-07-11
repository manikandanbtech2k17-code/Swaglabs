/*import{test,expect,Page,Locator} from"@playwright/test";
export class Cart{
    
Page:Page;
remove:Locator; continueshopping:Locator; Checkout:Locator;

constructor(Page:Page){
    this.Page=Page;
    this.remove= Page.getByRole("button",{name:"remove-sauce-labs-onesie"});
    this.continueshopping=Page.getByRole("button",{name:"continue-shopping"});
    this.Checkout=Page.getByRole("button",{name:"checkout"});
}
async removeprod(){
     await this.Page.getByRole("button",{name:"remove-sauce-labs-onesie"}); 
   await this.remove.click();

}
async continueshp(){
   await this.Page.getByRole("button",{name:"continue-shopping"}); 
    await this.continueshopping.click();
}
async checkoutprod(){
     await this.Page.getByRole("button",{name:"checkout"}).click(); 
    await this.Checkout.click();
}
};*/

import { Page, Locator } from "@playwright/test";

export class Cart {
  page: Page;
  remove: Locator;
  continueShopping: Locator;
  checkout: Locator;
   cartItem: Locator;

  constructor(page: Page) {
    this.page = page;
    this.remove = page.locator("#remove-sauce-labs-onesie");
    this.continueShopping = page.locator("#continue-shopping");
    this.checkout = page.locator("#checkout");
    this.cartItem = page.locator(".cart_item");
  }

async removeprod() {
        if (await this.remove.isVisible()) {
            console.log("Product found. Removing product...");
            
        } else {
            console.log("Product not found in the cart.");
        }
    }

    async continueshp() {
        if (await this.continueShopping.isVisible()) {
            await this.continueShopping.click();
        } else {
            console.log("Continue Shopping button is not visible.");
        }
    }

    async checkoutprod() {
        if (await this.cartItem.count() > 0) {
            console.log("Product available in cart. Clicking Checkout...");
            await this.checkout.click();
        } else {
            console.log("Cart is empty. Checkout skipped.");
        }
   
    console.log(await this.page.url());

    }
};