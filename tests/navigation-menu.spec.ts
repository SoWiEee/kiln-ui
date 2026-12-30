import { expect, test } from "@playwright/test"
import { css, expectNoAxeViolations, keyboardFocus, setTheme, settle } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

const nav = (page: import("@playwright/test").Page) => page.getByRole("navigation", { name: "主選單" })
const trigger = (page: import("@playwright/test").Page, name: string) => nav(page).getByRole("button", { name })

test("hover opens a panel; moving to another trigger swaps it", async ({ page }) => {
  await trigger(page, "課程").hover()
  await expect(page.getByRole("link", { name: /情緒入門/ })).toBeVisible()
  await expect(trigger(page, "課程")).toHaveAttribute("aria-expanded", "true")
  await trigger(page, "文章").hover()
  await expect(page.getByRole("link", { name: /最新文章/ })).toBeVisible()
  await expect(trigger(page, "課程")).toHaveAttribute("aria-expanded", "false")
})

test("Enter opens, Tab moves into the panel, Escape closes and returns to the trigger", async ({ page }) => {
  await keyboardFocus(trigger(page, "課程"))
  await page.keyboard.press("Enter")
  await expect(trigger(page, "課程")).toHaveAttribute("aria-expanded", "true")
  await page.keyboard.press("Tab")
  await expect(page.getByRole("link", { name: /情緒入門/ })).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(trigger(page, "課程")).toBeFocused()
  await expect(trigger(page, "課程")).toHaveAttribute("aria-expanded", "false")
})

test("the indicator sits under the open trigger and the viewport opens below the bar", async ({ page }) => {
  await trigger(page, "文章").hover()
  await expect(trigger(page, "文章")).toHaveAttribute("aria-expanded", "true")
  await settle(page)
  const t = (await trigger(page, "文章").boundingBox())!
  const i = (await page.getByTestId("nav-indicator").boundingBox())!
  expect(Math.abs(i.x + i.width / 2 - (t.x + t.width / 2))).toBeLessThan(2)
  const v = (await page.getByTestId("nav-viewport").boundingBox())!
  expect(v.y).toBeGreaterThan(t.y + t.height)
})

test("the chevron turns while open", async ({ page }) => {
  await trigger(page, "課程").hover()
  await expect(trigger(page, "課程")).toHaveAttribute("aria-expanded", "true")
  await settle(page)
  expect(await css(trigger(page, "課程"), "rotate", "::after")).toBe("180deg")
})

test("keyboard focus shows the Kiln focus ring", async ({ page }) => {
  await keyboardFocus(trigger(page, "課程"))
  expect(await css(trigger(page, "課程"), "outline-style")).toBe("solid")
})

for (const theme of ["light", "dark"] as const) {
  test(`open navigation menu has no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await trigger(page, "課程").hover()
    await expect(trigger(page, "課程")).toHaveAttribute("aria-expanded", "true")
    await settle(page)
    await expectNoAxeViolations(page)
  })
}
