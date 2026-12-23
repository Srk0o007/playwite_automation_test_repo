

//import the playwright

import {test, expect} from "@playwright/test";

test("My First Test", async ({page, browser}) => {
    await test.step("Go to the portfolio mohdshahrukh.in", async () => {
        await page.goto("https://mohdshahrukh.in/");
    });

    await test.step("Verify the page is loaded and the title is correct", async () => {
        await expect(page).toHaveTitle('Mohd Shahrukh | Frontend Engineer – React.js, Next.js, TypeScript');
    });

    await test.step("Verify the main heading 'Mohd Shahrukh' is visible", async () => {
        await expect(page.getByRole('heading', { level: 1, name: 'Mohd Shahrukh' })).toBeVisible();
    });

    await test.step("Verify the portfolio contains the heading 'Frontend Engineering'", async () => {
        await expect(page.getByRole('heading', { name: 'Frontend Engineering', exact: true })).toBeVisible();
    });


    //New browser session


    const contenxt2 = await browser.newContext();
    const page2 =  await contenxt2.newPage();

    await test.step("Go to the portfolio mohdshahrukh.in", async () => {
        await page2.goto("https://mohdshahrukh.in/");
    });

    await test.step("Verify the page is loaded and the title is correct", async () => {
        await expect(page2).toHaveTitle('Mohd Shahrukh | Frontend Engineer – React.js, Next.js, TypeScript');
    });

    await test.step("Verify the main heading 'Mohd Shahrukh' is visible", async () => {
        await expect(page2.getByRole('heading', { level: 1, name: 'Mohd Shahrukh' })).toBeVisible();
    });

    await test.step("Verify the portfolio contains the heading 'Frontend Engineering'", async () => {
        await expect(page2.getByRole('heading', { name: 'Frontend Engineering', exact: true })).toBeVisible();
    });


    // New tab on same browser

    const newTab = await browser.newPage();

    await test.step("Go to the portfolio mohdshahrukh.in", async () => {
        await newTab.goto("https://mohdshahrukh.in/");
    });

    await test.step("Verify the main heading 'Mohd Shahrukh' is visible", async () => {
        await expect(page2.getByRole('heading', { level: 1, name: 'Mohd Shahrukh' })).toBeVisible();
    });

});
