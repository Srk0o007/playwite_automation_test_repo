

//import the playwright

import {test, expect} from "@playwright/test";

test("Date range picker test by iframe", async ({page}) => {
    await test.step("Go to the portfolio mohdshahrukh.in", async () => {
        await page.goto("https://jqueryui.com/datepicker/");
    });

    const iframe =   page.frameLocator('[class="demo-frame"]')

    // const dateInput =  await iframe.locator('[id="datepicker"]');
    // const dateInput =  await iframe.locator('[class= "ui-datepicker-today"]');

    // await dateInput.click();

    // await dateInput.fill('06/15/2024');

    await iframe.locator('.ui-datepicker-today').click();




   
});
