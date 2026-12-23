

//import the playwright

import {test, expect} from "@playwright/test";

test("Record at Cursor", async ({page}) => {
    await test.step("Go to the portfolio mohdshahrukh.in", async () => {
        await page.goto("https://mohdshahrukh.in/");
    });

    await test.step("Verify the page is loaded and the title is correct", async () => {
        await expect(page).toHaveTitle('Mohd Shahrukh | Frontend Engineer – React.js, Next.js, TypeScript');
    });

    await test.step("Verify the main heading 'Mohd Shahrukh' is visible", async () => {
        await expect(page.getByRole('heading', { level: 1, name: 'Mohd Shahrukh' })).toBeVisible();
    });

    await expect(page.locator('#about').getByRole('link', { name: 'LinkedIn (opens in new tab)' })).toBeVisible();


    await expect(page.locator('#about').getByRole('link', { name: 'LinkedIn (opens in new tab)' })).toBeVisible();
    

    await test.step("Verify the portfolio contains the heading 'Frontend Engineering'", async () => {
        await expect(page.getByRole('heading', { name: 'Frontend Engineering', exact: true })).toBeVisible();
        
    });
});


