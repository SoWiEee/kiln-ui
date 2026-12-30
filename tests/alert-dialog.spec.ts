import { expect, test, type Page } from "@playwright/test"
import { checkPattern, expectNoAxeViolations, setTheme, settle, focusInside } from "./helpers"

test.beforeEach(async ({ page }) => {
  await page.goto("/")
})

const trigger = (page: Page) => page.getByTestId("alert-trigger")
const alert = (page: Page) => page.getByRole("alertdialog", { name: "確定要退出課程？" })

test("opens with focus on the least destructive answer", async ({ page }) => {
  await trigger(page).click()
  await expect(alert(page).getByRole("button", { name: "取消" })).toBeFocused()
})

test("is described by its message", async ({ page }) => {
  await trigger(page).click()
  await expect(alert(page)).toHaveAccessibleDescription("退出後進度會保留三十天。")
})

test("an outside press keeps it open", async ({ page }) => {
  await trigger(page).click()
  await settle(page)
  await page.mouse.click(5, 5)
  await expect(alert(page)).toBeVisible()
})

test("Escape closes it and returns focus to the trigger", async ({ page }) => {
  await trigger(page).click()
  await page.keyboard.press("Escape")
  await expect(alert(page)).toBeHidden()
  await expect(trigger(page)).toBeFocused()
})

test("Tab cycles between its answers", async ({ page }) => {
  await trigger(page).click()
  await page.keyboard.press("Tab")
  await expect(alert(page).getByRole("button", { name: "退出" })).toBeFocused()
  await page.keyboard.press("Tab")
  await expect(alert(page).getByRole("button", { name: "取消" })).toBeFocused()
})

test("the confirming answer reports and closes", async ({ page }) => {
  await trigger(page).click()
  await alert(page).getByRole("button", { name: "退出" }).click()
  await expect(alert(page)).toBeHidden()
  await expect(page.getByTestId("alert-answer")).toHaveText("confirm")
})

test("it is centered, like Dialog", async ({ page }) => {
  await trigger(page).click()
  await settle(page)
  const box = (await alert(page).boundingBox())!
  const vp = page.viewportSize()!
  expect(Math.abs(box.x + box.width / 2 - vp.width / 2)).toBeLessThan(2)
  expect(Math.abs(box.y + box.height / 2 - vp.height / 2)).toBeLessThan(2)
})

test("meets the UI SDK alertdialog pattern", async ({ page }) => {
  await trigger(page).click()
  await settle(page)
  await focusInside(alert(page))
  await checkPattern(alert(page), "alertdialog")
})

for (const theme of ["light", "dark"] as const) {
  test(`open alert dialog has no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await trigger(page).click()
    await settle(page)
    await expectNoAxeViolations(page)
  })
}
