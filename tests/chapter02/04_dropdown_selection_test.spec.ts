

//import the playwright

import {test, expect} from "@playwright/test";

test("My First Test", async ({page}) => {
    await test.step("Go to the facebook", async () => {
        await page.goto("https://facebook.com/");
    });

    await page.getByRole('link', { name: 'Create new account' }).click();
    //select the month from the dropdown value using the label "Months" and select the option "January"
    await page.getByLabel('Month').selectOption('Oct');

});
