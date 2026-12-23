

//import the playwright

import {test, expect} from "@playwright/test";

test("My Retry Test", async ({page}) => {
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
        await expect(page.getByRole('heading', { name: 'BackendEnd Engineering', exact: true })).toBeVisible();
    });
});
