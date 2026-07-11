import{expect,Page,Locator} from "@playwright/test";
export class  loginpage {
page:Page;
username:Locator;
password:Locator;
termcheckbox:Locator;
signInbtn:Locator;
constructor(page:Page){
    this.page=page;
    this.username=page.getByLabel("username");
    this.password=page.getByLabel("password");
    this.termcheckbox= page.locator("#terms");
    this.signInbtn=page.getByRole("button",{name:"signin"});
}
async navigate(){
    await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await expect(this.page).toHaveURL("https://rahulshettyacademy.com/loginpagePractise/");
}
async loginmethod(){
    await this.username.fill('rahulshettyacademy')
    await this.password.fill('Learning@830$3mk2');
    await this.termcheckbox.check();
    await this.signInbtn.click();

}
async verifydashboard()
{
    await expect(this.page).toHaveTitle("Product");

}
};
