import { test, expect } from '@playwright/test';

test("multiple Window Handling", async ({ browser }) => {

    const mainPage = await browser.newPage();

  const [newpage] = await Promise.all([
    mainPage.waitForEvent("popup"),
    mainPage.getByRole("button", { name: "New Tab" }).click(),
  ]);

  await newpage.waitForLoadState();

  await expect(newpage).toHaveURL("https://www.pavantestingtools.com/");

  await newpage.locator('[name="q"]').fill("Playwright");
  await newpage.locator('[value="Search"]').click();

  await newpage.bringToFront();

  await mainPage.getByRole("button", { name: "Popup Windows" }).click();

  await mainPage
    .locator("#Wikipedia1_wikipedia-search-input")
    .fill("API Testing");

  await mainPage.waitForTimeout(2000);

  await newpage.bringToFront();

  await newpage.waitForTimeout(2000);
});