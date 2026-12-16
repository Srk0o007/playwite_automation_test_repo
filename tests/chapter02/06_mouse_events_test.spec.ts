

//import the playwright

import {test, expect} from "@playwright/test";

test("Mouse Events Test", async ({page}) => {
    await test.step("Go to the portfolio mohdshahrukh.in", async () => {
        await page.goto("https://mohdshahrukh.in/");
    });

  //get the mouse event from the getByRole left button click and perform the mouse event on the page

   await test.step("Perform mouse event on the page", async () => {
        await page.getByRole('link', { name: 'Services' }).first().click(({ button: 'left' }));
    })

    //middle click on the element and perform the mouse event on the page

    await test.step("Perform mouse event on the page", async () => {
        await page.getByRole('link', { name: 'Download CV' }).first().click(({ button: 'middle' }));
    })

    //right click on the element and perform the mouse event on the page

    await test.step("Perform mouse event on the page", async () => {
        await page.getByRole('link', { name: 'Download CV' }).first().click(({ button: 'right' }));
    })

    //hover on the element and perform the mouse event on the page

    await test.step("Perform mouse event on the page", async () => {
        await page.getByLabel('Back to top').hover();
    })

    //db click on the element and perform the mouse event on the page

    await test.step("Perform mouse event on the page", async () => {
        await page.getByLabel('Back to top').dblclick();
    })



   
});
