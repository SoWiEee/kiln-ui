import { expect, type Page, test } from "@playwright/test"
import { checkPattern, expectNoAxeViolations, setTheme, settle } from "./helpers"

test.beforeEach(async ({ page }) => {
  await page.goto("/")
})

const combobox = (page: Page) => page.getByRole("combobox", { name: "角色" })
// Named, because the page holds other listboxes (Listbox, Command, Color Picker).
const listbox = (page: Page) => page.getByRole("listbox", { name: "角色" })
const option = (page: Page, name: string) => listbox(page).getByRole("option", { name })

test("is a combobox named by its label, showing the placeholder", async ({ page }) => {
  await expect(combobox(page)).toBeVisible()
  await expect(combobox(page)).toContainText("選擇一個角色")
})

test("click opens the list and choosing an item closes it", async ({ page }) => {
  await combobox(page).click()
  await expect(listbox(page)).toBeVisible()
  await option(page, "編輯者").click()
  await expect(listbox(page)).toBeHidden()
  await expect(combobox(page)).toContainText("編輯者")
  await expect(combobox(page)).toBeFocused()
})

for (const key of ["Enter", "Space", "ArrowDown"] as const) {
  test(`${key} opens the list and focuses the first item`, async ({ page }) => {
    await combobox(page).focus()
    await page.keyboard.press(key)
    await expect(listbox(page)).toBeVisible()
    await expect(option(page, "檢視者")).toHaveAttribute("data-highlighted", "")
  })
}

test("arrow keys skip the disabled item, Home and End reach the ends", async ({ page }) => {
  await combobox(page).focus()
  await page.keyboard.press("Enter")
  await page.keyboard.press("ArrowDown")
  await expect(option(page, "編輯者")).toHaveAttribute("data-highlighted", "")
  await page.keyboard.press("ArrowDown")
  await expect(option(page, "管理員")).toHaveAttribute("data-highlighted", "")
  await page.keyboard.press("Home")
  await expect(option(page, "檢視者")).toHaveAttribute("data-highlighted", "")
  await page.keyboard.press("End")
  await expect(option(page, "管理員")).toHaveAttribute("data-highlighted", "")
})

test("Enter selects the highlighted item and returns focus to the trigger", async ({ page }) => {
  await combobox(page).focus()
  await page.keyboard.press("Enter")
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("Enter")
  await expect(listbox(page)).toBeHidden()
  await expect(combobox(page)).toContainText("編輯者")
  await expect(combobox(page)).toBeFocused()
})

test("focus stays on the trigger while arrow keys move the highlight", async ({ page }) => {
  await combobox(page).focus()
  await page.keyboard.press("Enter")
  await page.keyboard.press("ArrowDown")
  await expect(combobox(page)).toBeFocused()
  const active = await option(page, "編輯者").getAttribute("id")
  await expect(combobox(page)).toHaveAttribute("aria-activedescendant", active!)
})

test("Tab closes the list and moves on", async ({ page }) => {
  await combobox(page).focus()
  await page.keyboard.press("Enter")
  await page.keyboard.press("Tab")
  await expect(listbox(page)).toBeHidden()
  await expect(page.getByTestId("select-submit")).toBeFocused()
})

test("Escape closes the list without changing the value", async ({ page }) => {
  await combobox(page).focus()
  await page.keyboard.press("Enter")
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("Escape")
  await expect(listbox(page)).toBeHidden()
  await expect(combobox(page)).toContainText("選擇一個角色")
  await expect(combobox(page)).toBeFocused()
})

test("submitting without a value marks it invalid and shows the error in words", async ({ page }) => {
  await page.getByTestId("select-submit").click()
  await expect(combobox(page)).toHaveAttribute("aria-invalid", "true")
  await expect(page.getByText("請選擇一個角色")).toBeVisible()
  await expect(page.getByTestId("submitted")).toHaveText("送出的值：無")
})

test("submits the chosen value with the form", async ({ page }) => {
  await combobox(page).click()
  await option(page, "管理員").click()
  await page.getByTestId("select-submit").click()
  await expect(page.getByTestId("submitted")).toHaveText("送出的值：admin")
})

test("meets the UI SDK combobox pattern", async ({ page }) => {
  await checkPattern(combobox(page), "combobox")
})

test("keyboard highlight shows the Kiln focus ring", async ({ page }) => {
  await combobox(page).focus()
  await page.keyboard.press("Enter")
  const outline = await option(page, "檢視者").evaluate((el) => getComputedStyle(el).outlineStyle)
  expect(outline).toBe("solid")
})

test("list transition follows the motion setting", async ({ page }, testInfo) => {
  await combobox(page).click()
  const duration = await listbox(page).evaluate(
    (el) => getComputedStyle(el).transitionDuration.split(",")[0].trim(),
  )
  if (testInfo.project.name.includes("reduced-motion")) expect(duration).toBe("0s")
  else expect(duration).not.toBe("0s")
})

for (const theme of ["light", "dark"] as const) {
  test(`open list and invalid state have no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await page.getByTestId("select-submit").click()
    await settle(page)
    await expectNoAxeViolations(page)
    await combobox(page).click()
    await settle(page)
    await expectNoAxeViolations(page)
  })
}
