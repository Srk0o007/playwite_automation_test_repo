

//import the playwright

import {test, expect} from "@playwright/test";

// ---------------------------------------------------------------------------
// FAILED TEST (commented out)
// Reason: 'srk', 'kkkk', 'nnnnn' are not headings on mohdshahrukh.in,
// so the getByRole('heading', { name: ... }) assertions can never pass.
// ---------------------------------------------------------------------------
// const SeachKewordtests =['srk', 'kkkk','nnnnn'];
//
// for ( const SeachKewordtest of SeachKewordtests)
// {
// test(`My Parameteize Test, ${SeachKewordtest}`, async ({page}) => {
//     await test.step("Go to the portfolio mohdshahrukh.in", async () => {
//         await page.goto("https://mohdshahrukh.in/");
//     });
//
//     await test.step("Verify the page is loaded and the title is correct", async () => {
//         await expect(page).toHaveTitle('Mohd Shahrukh | Frontend Engineer – React.js, Next.js, TypeScript');
//     });
//
//     await test.step("Verify the main heading 'Mohd Shahrukh' is visible", async () => {
//         await expect(page.getByRole('heading', { level: 1, name: SeachKewordtest })).toBeVisible();
//     });
//
//     await test.step("Verify the portfolio contains the heading 'Frontend Engineering'", async () => {
//         await expect(page.getByRole('heading', { name: SeachKewordtest, exact: true })).toBeVisible();
//     });
// });
// }


// ---------------------------------------------------------------------------
// PASSING TEST
// Each search keyword is a real heading on mohdshahrukh.in.
// ---------------------------------------------------------------------------
const SeachKewordtests = ['Frontend Engineering', 'My Experience', 'My Skills', 'Certifications'];

for (const SeachKewordtest of SeachKewordtests)
{
test(`My Parameterize Test (passing), ${SeachKewordtest}`, async ({page}) => {
    await test.step("Go to the portfolio mohdshahrukh.in", async () => {
        await page.goto("https://mohdshahrukh.in/");
    });

    await test.step("Verify the page is loaded and the title is correct", async () => {
        await expect(page).toHaveTitle('Mohd Shahrukh | Frontend Engineer – React.js, Next.js, TypeScript');
    });

    await test.step("Verify the main heading 'Mohd Shahrukh' is visible", async () => {
        await expect(page.getByRole('heading', { level: 1, name: 'Mohd Shahrukh' })).toBeVisible();
    });

    await test.step(`Verify the portfolio contains the heading '${SeachKewordtest}'`, async () => {
        const heading = page.getByRole('heading', { name: SeachKewordtest, exact: true });
        await heading.scrollIntoViewIfNeeded();
        await expect(heading).toBeVisible();
    });
});
}
