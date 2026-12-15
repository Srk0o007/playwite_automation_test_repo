

//import the playwright

import {test, expect} from "@playwright/test";

test("screenshot page Test", async ({page}) => {
    await test.step("Go to the portfolio mohdshahrukh.in", async () => {
        await page.goto("https://mohdshahrukh.in/");
    });

    //Elements to capture screenshot

    await test.step("verify the page  conetnt of the one section is visible take screenshot", async () => {

        await page.locator('#services').screenshot({path: 'screenshots/services_section.png'});
    });


    //capture screenshot of the visible page

    await test.step("verify the page and  take screenshot", async () => {

        await page.screenshot({path: 'screenshots/visiblepage_screenshot.png'});
    });

        //capture screenshot of the visible page

    await test.step("verify the fullpage and  take screenshot", async () => {

        await page.screenshot({path: 'screenshots/fullpage_screenshot.png', fullPage: true});
    });


});




