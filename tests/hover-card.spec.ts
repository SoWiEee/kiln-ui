import { expect, test } from "@playwright/test"
import { expectNoAxeViolations, setTheme, settle } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

const trigger = (page: import("@playwright/test").Page) => page.getByTestId("hover-trigger")
const card = (page: import("@playwright/test").Page) => page.getByTestId("hover-card")

test("hover opens the card after a delay, leaving closes it", async ({ page }) => {
  await trigger(page).hover()
  await expect(card(page)).toBeVisible()
  await page.mouse.move(0, 0)
  await expect(card(page)).toBeHidden()
})

test("keyboard focus opens it and Escape closes it", async ({ page }) => {
  await trigger(page).focus()
  await page.keyboard.press("Shift+Tab")
  await page.keyboard.press("Tab")
  await expect(card(page)).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(card(page)).toBeHidden()
})

test("the card opens next to its link", async ({ page }) => {
  await trigger(page).hover()
  await settle(page)
  const t = (await trigger(page).boundingBox())!
  const c = (await card(page).boundingBox())!
  expect(c.y).toBeGreaterThan(t.y + t.height - 1)
  expect(c.y - (t.y + t.height)).toBeLessThan(16)
})

for (const theme of ["light", "dark"] as const) {
  test(`open hover card has no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await trigger(page).hover()
    await expect(card(page)).toBeVisible()
    await settle(page)
    await expectNoAxeViolations(page)
  })
}
