import { expect, test } from "@playwright/test"
import { css, expectNoAxeViolations, keyboardFocus, setTheme, settle } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

const trigger = (page: import("@playwright/test").Page) => page.getByRole("button", { name: "選擇日期" })
const content = (page: import("@playwright/test").Page) => page.getByTestId("date-picker-content")

test("the trigger opens a calendar on the current value; choosing a day fills the field and closes", async ({ page }) => {
  await trigger(page).click()
  await expect(content(page)).toBeVisible()
  await expect(content(page).locator("[aria-selected='true']")).toHaveText("30")
  await content(page).getByRole("gridcell", { name: /11月18日/ }).click()
  await expect(content(page)).toBeHidden()
  await expect(page.getByTestId("date-picker-input")).toHaveValue(/2026.*11.*18/)
})

test("Escape closes the calendar and returns focus to the trigger", async ({ page }) => {
  await keyboardFocus(trigger(page))
  await page.keyboard.press("Enter")
  await expect(content(page)).toBeVisible()
  await expect(content(page).locator(":focus")).toHaveCount(1)
  await page.keyboard.press("Escape")
  await expect(content(page)).toBeHidden()
  await expect(trigger(page)).toBeFocused()
})

test("the calendar opens below the field", async ({ page }) => {
  await trigger(page).click()
  await settle(page)
  const t = (await trigger(page).boundingBox())!
  const c = (await content(page).boundingBox())!
  expect(c.y).toBeGreaterThan(t.y + t.height)
})

test("the trigger shows Kiln's calendar icon and the focus ring", async ({ page }) => {
  expect(await css(trigger(page), "mask-image", "::before")).toContain("data:image/svg+xml")
  await keyboardFocus(trigger(page))
  expect(await css(trigger(page), "outline-style")).toBe("solid")
})

// No checkPattern("dialog"): its rules assume a modal dialog, and the date
// picker's calendar is a non-modal popup (same as Popover). Escape returning
// focus to the trigger is tested above.

for (const theme of ["light", "dark"] as const) {
  test(`open date picker has no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await trigger(page).click()
    await settle(page)
    await expectNoAxeViolations(page)
  })
}
