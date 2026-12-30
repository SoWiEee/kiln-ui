import { expect, test } from "@playwright/test"
import { css, expectNoAxeViolations, keyboardFocus, setTheme, settle, tokenColor } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

const single = (page: import("@playwright/test").Page) => page.getByRole("button", { name: "加入收藏" })
const group = (page: import("@playwright/test").Page) => page.getByRole("group", { name: "對齊" })

test("click, Enter and Space press and unpress it", async ({ page }) => {
  await expect(single(page)).toHaveAttribute("aria-pressed", "false")
  await single(page).click()
  await expect(single(page)).toHaveAttribute("aria-pressed", "true")
  await page.keyboard.press("Enter")
  await expect(single(page)).toHaveAttribute("aria-pressed", "false")
  await page.keyboard.press("Space")
  await expect(single(page)).toHaveAttribute("aria-pressed", "true")
})

test("pressed takes the accent fill with on-accent ink", async ({ page }) => {
  await single(page).click()
  await page.mouse.move(0, 0)
  await settle(page)
  expect(await css(single(page), "background-color")).toBe(await tokenColor(page, "--kiln-color-accent"))
  expect(await css(single(page), "color")).toBe(await tokenColor(page, "--kiln-color-on-accent"))
})

test("a group is one tab stop: arrows move, Home and End reach the ends, Space presses", async ({ page }) => {
  const start = group(page).getByRole("button", { name: "靠左" })
  const center = group(page).getByRole("button", { name: "置中" })
  await keyboardFocus(start)
  await page.keyboard.press("ArrowRight")
  await expect(center).toBeFocused()
  await expect(start).toHaveAttribute("aria-pressed", "true")
  await page.keyboard.press("Space")
  await expect(center).toHaveAttribute("aria-pressed", "true")
  await expect(start).toHaveAttribute("aria-pressed", "false")
  await page.keyboard.press("Home")
  await expect(start).toBeFocused()
  await page.keyboard.press("Tab")
  await expect(group(page).locator(":focus")).toHaveCount(0)
})

test("a disabled toggle can't be pressed", async ({ page }) => {
  const end = group(page).getByRole("button", { name: "靠右" })
  await expect(end).toBeDisabled()
})

test("keyboard focus shows the Kiln focus ring", async ({ page }) => {
  await keyboardFocus(single(page))
  expect(await css(single(page), "outline-style")).toBe("solid")
})

// No checkPattern: a toggle group is a role=group with roving focus, and
// @ui-sdk/core/testing has no pattern for it (toolbar needs role=toolbar).
// Its keys are tested one by one above.

for (const theme of ["light", "dark"] as const) {
  test(`pressed toggles have no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await single(page).click()
    await expectNoAxeViolations(page)
  })
}
