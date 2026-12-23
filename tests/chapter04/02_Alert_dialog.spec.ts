//import the playwright

import {test, expect} from "@playwright/test";

test("Alert popup test", async ({page}) => {
    await test.step("Go to the portfolio mohdshahrukh.in", async () => {
        await page.goto("https://www.selenium.dev/documentation/webdriver/interactions/alerts/");
    });

    page.once('dialog', dialog =>{
        dialog.accept();
        console.log(`this is the test for : ${dialog.message()}`)
    })

    await page.getByText('See an example alert', {exact: true}).click();
});


test("Confirm popup test", async ({page}) => {
    await test.step("Go to the portfolio mohdshahrukh.in", async () => {
        await page.goto("https://www.selenium.dev/documentation/webdriver/interactions/alerts/");
    });

    page.once('dialog', dialog =>{
        dialog.accept();
        console.log(`this is the test for : ${dialog.message()}`)
    })

    await page.getByText('See a sample confirm', {exact: true}).click();
});


test("promt popup test", async ({page}) => {
    await test.step("Go to the portfolio mohdshahrukh.in", async () => {
        await page.goto("https://www.selenium.dev/documentation/webdriver/interactions/alerts/");
    });

    page.once('dialog', async(dialog) =>{
       await dialog.accept('test');
        console.log(`this is the test for : ${dialog.message()}`)
        console.log(`dialog type : ${dialog.type()}`)
    })

    await page.getByText('See a sample prompt', {exact: true}).click();
});