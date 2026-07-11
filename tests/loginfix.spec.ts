import { test, expect } from "./fixture.js/fixtures";
import { Productpage } from "./page/Productpage";
import { Cart } from "./page/cartpage";
import { loginpage } from "./fixture.js/loginpage";
import { checkout } from "./page/checkoutpage";
import { Finish } from "./page/finish";


test("SauceDemo Login Test", async ({ loginPage, productPage,cartpage,checkout,Finish  }) => {

    await loginPage.navigate();
    
    await loginPage.loginmethod();

    await loginPage.verifydashboard();

    await productPage.sortprod();

    await productPage.addcart();

    await productPage.opencart();

    await cartpage.removeprod();
    await cartpage.checkoutprod();
    await cartpage.continueshp();

   await checkout.final();

   await Finish.Finally();


});