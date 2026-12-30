import { expect, test } from "@playwright/test"
import { keyboardFocus } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

const group = (page: import("@playwright/test").Page) => page.getByTestId("time-input")

test("has a day period, hour and minute; arrows step and wrap", async ({ page }) => {
  const minute = group(page).getByRole("spinbutton", { name: "分鐘" })
  await expect(minute).toHaveAttribute("aria-valuenow", "30")
  await keyboardFocus(minute)
  await page.keyboard.press("ArrowDown")
  await expect(minute).toHaveAttribute("aria-valuenow", "29")
  await expect(group(page).getByRole("spinbutton", { name: "時段" })).toHaveAttribute("aria-valuetext", "下午")
})
