import { expect, test } from "@playwright/test"

test.beforeEach(async ({ page }) => page.goto("/"))

test("names its control, and a press on it reaches the control", async ({ page }) => {
  const control = page.getByRole("switch", { name: "每晚提醒" })
  await expect(control).not.toBeChecked()
  await page.getByText("每晚提醒", { exact: true }).click()
  await expect(control).toBeChecked()
})
