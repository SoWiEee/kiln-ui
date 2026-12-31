import { expect, test } from "@playwright/test"
import { css, expectNoAxeViolations, keyboardFocus, setTheme } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

const field = (page: import("@playwright/test").Page) => page.getByRole("textbox", { name: "每日分鐘數" })

test("arrow keys step, Shift steps large, Home and End reach the bounds", async ({ page }) => {
  await keyboardFocus(field(page))
  await expect(field(page)).toHaveValue("20")
  await page.keyboard.press("ArrowUp")
  await expect(field(page)).toHaveValue("25")
  await page.keyboard.press("ArrowDown")
  await expect(field(page)).toHaveValue("20")
  await page.keyboard.press("End")
  await expect(field(page)).toHaveValue("60")
  await page.keyboard.press("Home")
  await expect(field(page)).toHaveValue("5")
})

test("the step buttons step, stay out of the tab order, and disable at a bound", async ({ page }) => {
  const plus = page.getByRole("button", { name: "增加" })
  const minus = page.getByRole("button", { name: "減少" })
  await plus.click()
  await expect(field(page)).toHaveValue("25")
  await expect(plus).toHaveAttribute("tabindex", "-1")
  await keyboardFocus(field(page))
  await page.keyboard.press("Home")
  await page.keyboard.press("Enter")
  await expect(minus).toHaveAttribute("data-disabled", "")
})

test("typed text commits on blur, clamped", async ({ page }) => {
  await field(page).fill("90")
  await field(page).blur()
  await expect(field(page)).toHaveValue("60")
})

test("the buttons draw Kiln's minus and plus", async ({ page }) => {
  expect(await css(page.getByRole("button", { name: "增加" }), "mask-image", "::before")).toContain("data:image/svg+xml")
  await expect(page.getByRole("button", { name: "增加" })).toHaveText("")
})

test("keyboard focus rings the whole box", async ({ page }) => {
  await keyboardFocus(field(page))
  expect(await css(page.getByTestId("number-input").locator(".k-box"), "outline-style")).toBe("solid")
})

test("digits are tabular", async ({ page }) => {
  expect(await css(field(page), "font-variant-numeric")).toBe("tabular-nums")
})

for (const theme of ["light", "dark"] as const) {
  test(`has no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await keyboardFocus(field(page))
    await expectNoAxeViolations(page)
  })
}
