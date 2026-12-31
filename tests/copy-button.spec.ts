import { expect, test, type Page } from "@playwright/test"
import { css, expectNoAxeViolations, keyboardFocus, setTheme } from "./helpers"

const button = (page: Page) => page.getByTestId("copy-button")
const status = (page: Page) => page.locator("#copy-button .k-copy-status")

test("a click copies the value, shows a check and announces it, then resets", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/")
  await button(page).click()
  await expect(button(page)).toHaveText("已複製")
  await expect(status(page)).toHaveText("已複製")
  await expect(button(page).locator(".k-icon-swap")).toHaveAttribute("data-swapped", "")
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("KILN-2026")
  await expect(button(page)).toHaveText("複製邀請碼")
  await expect(status(page)).toHaveText("")
})

test("keyboard: Enter and Space copy, focus is visible", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"])
  await page.goto("/")
  await keyboardFocus(button(page))
  expect(await css(button(page), "outline-style")).toBe("solid")
  for (const key of ["Enter", "Space"]) {
    await page.evaluate(() => navigator.clipboard.writeText(""))
    await page.keyboard.press(key)
    await expect.poll(() => page.evaluate(() => navigator.clipboard.readText())).toBe("KILN-2026")
  }
})

test("a refused clipboard is reported as a failure", async ({ page }) => {
  await page.addInitScript(() => {
    navigator.clipboard.writeText = () => Promise.reject(new Error("denied"))
  })
  await page.goto("/")
  await button(page).click()
  await expect(button(page)).toHaveText("複製失敗")
  await expect(status(page)).toHaveText("複製失敗")
  await expect(button(page).locator(".k-icon-swap")).not.toHaveAttribute("data-swapped")
})

for (const theme of ["light", "dark"] as const) {
  test(`has no axe violations in ${theme} theme`, async ({ page }) => {
    await page.goto("/")
    await setTheme(page, theme)
    await expectNoAxeViolations(page)
  })
}
