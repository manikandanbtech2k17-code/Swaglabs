import{test,chromium, expect}from "@playwright/test";
test("insta",  async({page})=>
    {
await page.goto("https://playwright.dev/docs/");
const logo =  page.getByAltText('Playwright logo');
await expect(logo).toBeVisible();



/* await page.locator("#name").fill("Manikandan");

await page.locator("#email").fill("Manikandan@gmail.com");
await page.locator("#phone").fill("7639504021");
await page.locator("#textarea").fill("pillaiyar koil st,chennai-600116");
await page.locator("input[@type='radio']").first().click();
await page.getByLabel('Monday').click(); */
await page.waitForTimeout(5000);
});




