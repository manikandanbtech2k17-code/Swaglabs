import{test,chromium} from "@playwright/test";
test ("task2",  async({page}) =>
{

await page.goto("https://letcode.in/forms#google_vignette");
await page.locator('#firstname').fill("Manikandan");
await page.locator('#lasttname').fill("Ramesh");
await page.locator('#email').fill("Manikandan@gmail.com");
await page.locator('//label[@id="countrycode"]/following::div[@class="relative"]/select').first().selectOption("91");
await page.fill('[placeholder="Phone Number"]', '7639504021');
await page.locator('#Addl1').fill("13 KGT Nagar");
await page.fill('[placeholder="State"]', 'Tamilnadu');

await page.waitForTimeout(2000);

})