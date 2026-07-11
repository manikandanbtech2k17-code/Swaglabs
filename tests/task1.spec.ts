import {test, chromium } from "@playwright/test";
    
test ("task1",  async({page}) =>
    {
await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
await page.locator("[value='radio2']").check();

await page.locator('.inputs.ui-autocomplete-input').fill('India')
await page.locator('#autocomplete').click();
await page.locator('#dropdown-class-example').selectOption('option2');
await page.locator('#checkBoxOption3').check();
await page.waitForTimeout(2000);

/* await page.locator('#openwindow').click() */
});