

//import the playwright

import {test, expect} from "@playwright/test";

test("Drag and drop test by iframe", async ({page}) => {
    await test.step("Go to the portfolio mohdshahrukh.in", async () => {
        await page.goto("https://jqueryui.com/droppable/");
    });

    const iframe =   page.frameLocator('[class="demo-frame"]')

    const source = iframe.locator('#draggable');
    const target = iframe.locator('#droppable');

    await source.dragTo(target);
   
});
