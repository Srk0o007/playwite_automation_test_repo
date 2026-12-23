

//import the playwright

import {test, expect} from "@playwright/test";

test("My First Test", async ({page}) => {
    await test.step("Go to the portfolio mohdshahrukh.in", async () => {
        await page.goto("https://www.youtube.com/");
    });

    //assertion test to be visible, editable,enable,empty

    await test.step("Verify the search input is visible", async () => {
        await expect(page.getByPlaceholder('Search', { exact: true })).toBeVisible();
    });

    await test.step("Verify the search input is editable", async () => {
        await expect(page.getByPlaceholder('Search', { exact: true })).toBeEditable();
    });

    await test.step("Verify the search input is enabled", async () => {
        await expect(page.getByPlaceholder('Search', { exact: true })).toBeEnabled();
    });



    // await test.step("Verify the search input is having title", async () => {
    //     await expect.soft(page).toHaveTitle('nnnnnns');
    // });

        await test.step("Verify the search input is empty", async () => {
        await expect(page.getByPlaceholder('Search', { exact: true })).toBeEmpty();
    });

    // verify the tohave url, title, count, disable

    await test.step("Verify the search input is having url", async () => {
        await expect(page).toHaveURL('https://www.youtube.com/');
    });

    // await test.step("Verify the search input is having count", async () => {
    //     await expect(page.locator('span[id="title"]')).toHaveCount(3);
    // });

    // await test.step("Verify the search input is disabled", async () => {
    //     await expect(page.locator('span[id="title"]')).toBeDisabled();
    // });
});
