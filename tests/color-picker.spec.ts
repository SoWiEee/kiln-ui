import { expect, test } from "@playwright/test"
import { css, expectNoAxeViolations, keyboardFocus, setTheme } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

const picker = (page: import("@playwright/test").Page) => page.getByTestId("color-picker")
const hex = (page: import("@playwright/test").Page) => page.getByTestId("color-input")

test("a swatch click sets the color", async ({ page }) => {
  await picker(page).getByRole("option").nth(1).click()
  await expect(hex(page)).toHaveValue(/1d4ed8/i)
})

test("typing a hex code and Enter sets the color", async ({ page }) => {
  await hex(page).fill("#15803d")
  await hex(page).press("Enter")
  await expect(picker(page).getByRole("option").nth(2)).toHaveAttribute("aria-selected", "true")
})

test("arrow keys on the area and the hue slider change the color", async ({ page }) => {
  const before = await hex(page).inputValue()
  const area = picker(page).getByRole("slider").first()
  await keyboardFocus(area)
  await page.keyboard.press("ArrowRight")
  await expect(hex(page)).not.toHaveValue(before)
  const hue = picker(page).locator(".k-color-picker-slider").getByRole("slider")
  const mid = await hex(page).inputValue()
  await keyboardFocus(hue)
  await page.keyboard.press("ArrowRight")
  await expect(hex(page)).not.toHaveValue(mid)
})

test("keyboard focus rings the area thumb", async ({ page }) => {
  const area = picker(page).getByRole("slider").first()
  await keyboardFocus(area)
  expect(await css(page.getByTestId("color-area-thumb"), "outline-style")).toBe("solid")
})

test("the panel uses Kiln's control radius", async ({ page }) => {
  const r = await css(picker(page).locator(".k-color-picker-area"), "border-top-left-radius")
  expect(parseFloat(r)).toBeGreaterThan(0)
})

for (const theme of ["light", "dark"] as const) {
  test(`has no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await expectNoAxeViolations(page)
  })
}
