import { test, expect } from "@playwright/test";

test("test", async ({ page }) => {
  await test.step("Go to github.com", async () => {
    await page.goto("https://github.com/");
  });

  await test.step("click on sign in button", async () => {
    await page.getByRole("link", { name: "Sign in" }).click();
  });

  await test.step("fill credentials", async () => {
    await page
      .getByRole("textbox", { name: "Username or email address" })
      .fill("testuser21");
    await page.getByRole("textbox", { name: "Password" }).fill("Test2123");
  });

  await test.step("click on the submit button", async () => {
    await page.getByRole("button", { name: "Sign in", exact: true }).click();
  });

  await test.step("verify error message", async () => {
    await page
      .locator("div")
      .filter({ hasText: "Incorrect username or" })
      .nth(5)
      .click();
    await page.getByText("Incorrect username or").click();
    await expect(page.getByRole("alert")).toContainText(
      "Incorrect username or password.",
    );
  });
});
