

//import the playwright

import {test, expect} from "@playwright/test";

test.beforeAll(async () => {
    console.log("Before All Tests");
});

test.beforeEach(async () => {
    console.log("Before Each Test");
});

test.afterEach(async () => {
    console.log("After Each Test");
});

test.afterAll(async () => {
    console.log("After All Tests");
});

test("My  Test 1", async ({page}) => {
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
        await expect(page.getByRole('heading', { name: 'Frontend Engineering', exact: true })).toBeVisible();
    });
});

test("My  Test 2", async ({page}) => {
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
        await expect(page.getByRole('heading', { name: 'Frontend Engineering', exact: true })).toBeVisible();
    });
});
