import { expect, test } from "@playwright/test"
import { css, keyboardFocus } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

const group = (page: import("@playwright/test").Page) => page.getByTestId("date-input")
const seg = (page: import("@playwright/test").Page, name: string) => group(page).getByRole("spinbutton", { name })

test("each part is a spinbutton in zh-TW order: year, month, day", async ({ page }) => {
  const names = await group(page).getByRole("spinbutton").evaluateAll((els) => els.map((e) => e.getAttribute("aria-label")))
  expect(names).toEqual(["年", "月", "日"])
})

test("arrow keys step a segment; ArrowRight moves to the next; digits fill and move on", async ({ page }) => {
  await keyboardFocus(seg(page, "月"))
  await page.keyboard.press("ArrowUp")
  await expect(seg(page, "月")).toHaveAttribute("aria-valuenow", "12")
  await page.keyboard.press("ArrowRight")
  await expect(seg(page, "日")).toBeFocused()
  await page.keyboard.type("15")
  await expect(seg(page, "日")).toHaveAttribute("aria-valuenow", "15")
})

test("segments drop the native input box and are 24px targets", async ({ page }) => {
  const day = seg(page, "日")
  expect(await css(day, "border-top-width")).toBe("0px")
  const box = (await day.boundingBox())!
  expect(box.width).toBeGreaterThanOrEqual(24)
  expect(box.height).toBeGreaterThanOrEqual(24)
})

test("the focused segment takes the accent and the box gets the focus ring", async ({ page }) => {
  await keyboardFocus(seg(page, "日"))
  expect(await css(group(page), "outline-style")).toBe("solid")
  expect(await css(seg(page, "日"), "background-color")).not.toBe("rgba(0, 0, 0, 0)")
})
