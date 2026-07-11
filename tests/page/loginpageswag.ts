import{test,expect,Page,Locator} from"@playwright/test";
export class Loginpageswag{
    Page:Page;
    Username:Locator;    Password:Locator;    Loginbtn:Locator;
constructor(page:Page){
    this.Page=page;    this.Username=page.getByPlaceholder("Username");
    this.Password=page.getByPlaceholder("Password");
    this.Loginbtn=page.getByRole("button",{name:"login-button"});
}async navigate(){
    await this.Page.goto("https://www.saucedemo.com/");
    await expect(this.Page).toHaveURL("https://www.saucedemo.com/");
}async loginmethod(){
    await this.Username.fill('standard_user')
    await this.Password.fill('secret_sauce');
    this.Loginbtn = this.Page.getByRole("button", { name: "login-button" });
    this.Loginbtn = this.Page.getByRole("button", { name: "Login" });
    await this.Loginbtn.click();
}async verifydashboard()
{
    await this.Page.waitForURL("https://www.saucedemo.com/inventory.html");
    console.log("Current URL:", await this.Page.url()); 
    /* await expect(this.Page).toHaveTitle("Swag Labs"); */

   
}

};