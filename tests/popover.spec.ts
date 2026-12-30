import { expect, test, type Page } from "@playwright/test"
import { expectNoAxeViolations, setTheme, settle } from "./helpers"

test.beforeEach(async ({ page }) => {
  await page.goto("/")
})

const trigger = (page: Page) => page.getByTestId("popover-trigger")
const popover = (page: Page) => page.getByRole("dialog", { name: "學習進度" })

test("click opens it and moves focus to the first control", async ({ page }) => {
  await trigger(page).click()
  await expect(popover(page)).toBeVisible()
  await expect(trigger(page)).toHaveAttribute("aria-expanded", "true")
  await expect(popover(page).getByRole("button", { name: "看單元" })).toBeFocused()
})

for (const key of ["Enter", "Space"] as const) {
  test(`${key} on the trigger opens it`, async ({ page }) => {
    await trigger(page).focus()
    await page.keyboard.press(key)
    await expect(popover(page)).toBeVisible()
  })
}

test("it is described by its description", async ({ page }) => {
  await trigger(page).click()
  await expect(popover(page)).toHaveAccessibleDescription("完成一個單元的練習，進度才會往前。")
})

test("Escape closes it and returns focus to the trigger", async ({ page }) => {
  await trigger(page).click()
  await page.keyboard.press("Escape")
  await expect(popover(page)).toBeHidden()
  await expect(trigger(page)).toBeFocused()
})

test("the close button closes it and returns focus", async ({ page }) => {
  await trigger(page).click()
  await popover(page).getByRole("button", { name: "知道了" }).click()
  await expect(popover(page)).toBeHidden()
  await expect(trigger(page)).toBeFocused()
})

test("Tab from the last control moves on past the trigger and closes it", async ({ page }) => {
  await trigger(page).click()
  await page.keyboard.press("Tab")
  await expect(popover(page).getByRole("button", { name: "知道了" })).toBeFocused()
  await page.keyboard.press("Tab")
  await expect(page.getByTestId("after-popover")).toBeFocused()
  await expect(popover(page)).toBeHidden()
})

test("clicking outside closes it", async ({ page }) => {
  await trigger(page).click()
  await settle(page)
  await page.mouse.click(5, 5)
  await expect(popover(page)).toBeHidden()
})

test("it opens below the trigger, 8px away", async ({ page }) => {
  await trigger(page).click()
  await settle(page)
  const t = await trigger(page).boundingBox()
  const p = await popover(page).boundingBox()
  expect(Math.round(p!.y - (t!.y + t!.height))).toBe(8)
})

// No checkPattern here. Its only dialog rules are for a modal dialog: it tabs
// out of the dialog and then expects Escape to return focus. A popover is not
// modal, and by UI SDK's own docs focus leaving it closes it, so that check
// cannot pass. Each behavior the docs list is tested on its own above instead
// (open keys, focus in, description, Escape, close, Tab out, outside press).

test("opening follows the motion setting", async ({ page }, testInfo) => {
  await trigger(page).click()
  const d = await popover(page).evaluate((el) => getComputedStyle(el).transitionDuration.split(",")[0].trim())
  if (testInfo.project.name.includes("reduced-motion")) expect(d).toBe("0s")
  else expect(d).not.toBe("0s")
})

for (const theme of ["light", "dark"] as const) {
  test(`open popover has no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await trigger(page).click()
    await settle(page)
    await expectNoAxeViolations(page)
  })
}
