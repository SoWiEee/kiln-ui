import { expect, test } from "@playwright/test"
import { checkPattern, expectNoAxeViolations, setTheme, settle, focusInside } from "./helpers"

test.beforeEach(async ({ page }) => {
  await page.goto("/")
})

const trigger = (page: import("@playwright/test").Page) => page.getByTestId("dialog-trigger")
const dialog = (page: import("@playwright/test").Page) => page.getByRole("dialog", { name: "刪除這個專案？" })

for (const key of ["Enter", "Space"] as const) {
  test(`${key} on the trigger opens the dialog`, async ({ page }) => {
    await trigger(page).focus()
    await page.keyboard.press(key)
    await expect(dialog(page)).toBeVisible()
  })
}

test("opening moves focus inside, to the first control", async ({ page }) => {
  await trigger(page).click()
  await expect(page.getByRole("button", { name: "取消" })).toBeFocused()
})

test("Tab and Shift+Tab stay inside the dialog", async ({ page }) => {
  await trigger(page).click()
  const cancel = page.getByRole("button", { name: "取消" })
  const confirm = dialog(page).getByRole("button", { name: "刪除", exact: true })
  await expect(cancel).toBeFocused()
  await page.keyboard.press("Tab")
  await expect(confirm).toBeFocused()
  await page.keyboard.press("Tab")
  await expect(cancel).toBeFocused()
  await page.keyboard.press("Shift+Tab")
  await expect(confirm).toBeFocused()
})

test("Escape closes the dialog and returns focus to the trigger", async ({ page }) => {
  await trigger(page).click()
  await expect(dialog(page)).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(dialog(page)).toBeHidden()
  await expect(trigger(page)).toBeFocused()
})

test("the dialog is centered in the viewport", async ({ page }) => {
  await trigger(page).click()
  await settle(page)
  const box = await dialog(page).boundingBox()
  const viewport = page.viewportSize()!
  expect(box).not.toBeNull()
  expect(Math.abs(box!.x + box!.width / 2 - viewport.width / 2)).toBeLessThan(2)
  expect(Math.abs(box!.y + box!.height / 2 - viewport.height / 2)).toBeLessThan(2)
})

test("pressing the backdrop closes the dialog", async ({ page }) => {
  await trigger(page).click()
  await expect(dialog(page)).toBeVisible()
  await settle(page)
  await page.mouse.click(5, 5)
  await expect(dialog(page)).toBeHidden()
  await expect(trigger(page)).toBeFocused()
})

test("the danger action runs and closes the dialog", async ({ page }) => {
  await trigger(page).click()
  await dialog(page).getByRole("button", { name: "刪除", exact: true }).click()
  await expect(dialog(page)).toBeHidden()
  await expect(page.getByTestId("deleted")).toHaveText("已刪除")
})

test("meets the UI SDK dialog pattern", async ({ page }) => {
  await trigger(page).click()
  await settle(page)
  await focusInside(dialog(page))
  await checkPattern(dialog(page), "dialog")
})

test("keyboard focus inside the dialog shows the Kiln focus ring", async ({ page }) => {
  await trigger(page).focus()
  await page.keyboard.press("Enter")
  await expect(page.getByRole("button", { name: "取消" })).toBeFocused()
  const outline = await page
    .getByRole("button", { name: "取消" })
    .evaluate((el) => getComputedStyle(el).outlineStyle)
  expect(outline).toBe("solid")
})

test("panel transition follows the motion setting", async ({ page }, testInfo) => {
  await trigger(page).click()
  const duration = await dialog(page).evaluate(
    (el) => getComputedStyle(el).transitionDuration.split(",")[0].trim(),
  )
  if (testInfo.project.name.includes("reduced-motion")) expect(duration).toBe("0s")
  else expect(duration).not.toBe("0s")
})

for (const theme of ["light", "dark"] as const) {
  test(`open dialog has no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await trigger(page).click()
    await settle(page)
    await expectNoAxeViolations(page)
  })
}
