import{Locator, Page, test} from"@playwright/test";
export class Productpage{
    page:Page;
    sort:Locator;
    cart:Locator;
    addtocart:Locator;

   constructor(page:Page) {
    this.page=page;
    this.sort=page.getByRole("button",{name: "product-sort-container"});
    this.addtocart=page.getByRole("button",{name : 'add-to-cart-sauce-labs-backpack'});
    this.cart=page.getByRole("button",{name: "shopping_cart_container"});
   }
async sortprod()
{
   await this.page.locator('[data-test="product-sort-container"]').selectOption('lohi');


}
async addcart(){
    await this.page.locator('[data-test="add-to-cart-sauce-labs-onesie"]').click();
}
async opencart(){
    await this.page.locator('[data-test="shopping-cart-link"]').click();
    await this.page.waitForTimeout(2000);
}

};