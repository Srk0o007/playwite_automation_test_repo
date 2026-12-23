

//import the playwright

import {test, expect} from "@playwright/test";

test("My First Test", async ({page}) => {

    await page.goto("https://github.com/login");

    await expect(page).toHaveScreenshot('githubLoginPgae.png');

    await page.locator('#login_field').fill('test@123gmail.com');

    // different page state -> needs its own baseline name
    await expect(page).toHaveScreenshot('githubLoginFilled.png');

});


test("Element Test", async ({page}) => {

    await page.goto("https://github.com/login");

    await expect(page).toHaveScreenshot('githubLoginPgae.png');

    const element = page.locator('[class="form-control  js-login-field"]')

    await page.locator('#login_field').fill('tegmail.com');

    // different page state -> needs its own baseline name
    await expect(element).toHaveScreenshot('githubLoginNewFilled.png');

});