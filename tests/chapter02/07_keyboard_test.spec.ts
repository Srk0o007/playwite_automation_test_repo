

//import the playwright

import {test, expect} from "@playwright/test";

test("Mouse Events Test", async ({page}) => {
    await test.step("Go to the portfolio mohdshahrukh.in", async () => {
        await page.goto("https://mohdshahrukh.in/");
    });


    //get the keybord event from the getByRole left button click and perform the keyboard event on the page

    // await test.step("Perform keyboard event on the page", async () => {
    //     await page.getByRole('link', { name: 'Download CV' }).first().press('Enter');
    // })

    // await test.step("Perform keyboard event on the page", async () => {
    //     await page.getByRole('link', { name: 'Download CV' }).first().press('Enter');
    // })

    await test.step("Perform key event on the page", async () => {
        await page.getByLabel('Back to top', {exact: true}).press('Enter');
    })
});
