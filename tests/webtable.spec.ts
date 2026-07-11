import { test } from '@playwright/test';

test('Amazon Screenshot', async ({ page }) => {
//Screenshot
  await page.goto('https://www.amazon.in/');

  // Wait until the Amazon logo is visible
  await page.locator('#nav-logo-sprites').waitFor();

  // Take screenshot
  await page.screenshot({
    path: 'D:\\homepage.png',
    fullPage: true
  });

});