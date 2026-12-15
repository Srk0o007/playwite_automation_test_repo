

//import the playwright

import {test, expect} from "@playwright/test";

// GitHub marks its profile tabs with data-tab-item, so getByTestId() reads that
// attribute in this file only (the default everywhere else is data-testid).
test.use({ testIdAttribute: 'data-tab-item' });

test("Locators Test", async ({page}) => {
    await test.step("Go to the YouTube homepage", async () => {
        await page.goto("https://youtube.com");
    });

    //Get By The role

    // await test.step("Get the main heading", async () => {
    //     await page.getByRole('link', { name: 'Download CV' }).click();
    // });

    //get by label

    // await test.step("Scroll down and click 'Back to top'", async () => {
    //     // The "Back to top" button is hidden (invisible, opacity-0) until the page is scrolled
    //     await page.mouse.wheel(0, 3000);

    //     const backToTop = page.getByLabel('Back to top', { exact: true });
    //     await expect(backToTop).toBeVisible();
    //     await backToTop.click();

    //     // Verify the page scrolled back to the top
    //     await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    // });

    //await page.getByAltText('Mohd Shahrukh').first().click();

    //get by test id

    // await test.step("Open the Repositories tab", async () => {
    //     // .first() because GitHub renders this tab more than once (desktop and responsive nav)
    //     await page.getByTestId("repositories").first().click();
    //     await expect(page).toHaveURL(/tab=repositories/);
    // });

   // await page.locator("//input[@name='search_query']").fill("Playwright");
    await page.locator("input[name='search_query']").fill("Playwrighmmmmt");

});


