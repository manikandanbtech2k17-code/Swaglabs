import { test as base } from "@playwright/test";
import { Loginpageswag } from "../page/loginpageswag";
import { Productpage } from "../page/Productpage";
import { Cart } from "../page/cartpage";
import { checkout } from "../page/checkoutpage";
import { Finish } from "../page/finish";

type MyFixtures = {
    loginPage: Loginpageswag;
    productPage: Productpage;
    cartpage:Cart;
    checkout:checkout;
    Finish:Finish;
};

export const test = base.extend<MyFixtures>({

    loginPage: async ({ page }, use) => {
        await use(new Loginpageswag(page));
    },

    productPage: async ({ page }, use) => {
        await use(new Productpage(page));
    },
    cartpage: async ({ page }, use) => {
        await use(new Cart(page));
    },
    checkout:async({page}, use) =>{
        await use(new checkout(page));
    },
    Finish:async({page}, use) =>{
        await use(new Finish(page));
    },
});

export { expect } from "@playwright/test";