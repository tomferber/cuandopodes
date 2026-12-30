import { expect, test } from "@playwright/test";

test("home page says what the app does, in Spanish", async ({ page }) => {
  await page.goto("/");

  await expect(page.locator("html")).toHaveAttribute("lang", "es-AR");
  await expect(
    page.getByRole("heading", { name: "CuandoPodes?" }),
  ).toBeVisible();
  await expect(
    page.getByText("Mandale un link a tu cliente y que elija su turno."),
  ).toBeVisible();
});
