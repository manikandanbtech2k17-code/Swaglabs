import{test,expect,chromium}from"@playwright/test";
test('face', async({page}) =>
{
    await page.goto("https://www.facebook.com/");
    await expect(page).toHaveURL("https://www.facebook.com/");
    /* await page.getByRole("#_r_3_") .fill("Manikandanbtech2k17@gmail.com");
    await page.getByRole("#_r_6_") .fill("Mani@1996"); */

  await page.getByRole('textbox', { name: 'Email address or mobile number' }).click();
  await page.getByRole('textbox', { name: 'Email address or mobile number' }).fill('Manikandanbtech2k17@gmail.com');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('Mani@1996');
  await page.getByRole('button', { name: 'Log in' }).click();
await page.waitForTimeout(5000);
} ) 
