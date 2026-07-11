import{test, chromium, expect} from "@playwright/test";
test("alerts", async({page})=>
{    await page.goto("https://sweetalert2.github.io/");
    const pict:boolean = await page.getByAltText("logo-spinner").isVisible();
    console.log(pict)
    expect(pict).toBeTruthy();
    expect(pict).not.toBeFalsy();
    await page.getByLabel("Try me! Example: A basic message").click(); 

await page.waitForTimeout(2000);


});