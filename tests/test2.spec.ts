import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
await page.locator("#name").fill("Manikandan");
 await page.locator("#email").fill("Manikandan@gmail.com");
await page.locator("#phone").fill("7639504021");
await page.locator("#textarea").fill("pillaiyar koil st,chennai-600116");
 await page.locator('.form-check').first().click();
  await page.check('Tuesday');
  await page.getByLabel('Country:').selectOption('Brazil');
  await page.getByLabel('Colors:').selectOption('blue');
  await page.getByLabel('Sorted List:').selectOption('fox');
   await page.locator('#datepicker').click();
  await page.getByRole('link', { name: '23' }).click();
  await page.locator('#txtDate').click();
  await page.locator('#ui-datepicker-div').getByRole('cell', { name: '16' }).click();
  await page.getByPlaceholder('Start Date').fill('2026-06-25');
  await page.getByPlaceholder('End Date').fill('2026-06-30');
  await page.locator('#post-body-1307673142697428135').getByRole('button', { name: 'Submit' }).click();
  await page.locator('#input1').click();
  await page.waitForTimeout(21000);
});