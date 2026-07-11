import{test,chromium} from "@playwright/test";
test('insta', async({page}) =>
{
    await page.goto("https://www.instagram.com/accounts/login/?hl=en");
    
 await page.getByRole('textbox', { name: 'Mobile number, username or' }).click();
  await page.getByRole('textbox', { name: 'Mobile number, username or' }).fill('Manismart_46');
    await page.getByRole('textbox', { name: 'Password' }).click();
    await page.getByRole('textbox', { name: 'Password' }).fill("Mani@1996");
    await page.getByRole('button', { name: 'Log In', exact: true }).click();
    await page.waitForTimeout(5000);
  
})