import { expect, test } from "@playwright/test"
import { checkPattern, expectNoAxeViolations, keyboardFocus, setTheme, settle } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

const input = (page: import("@playwright/test").Page) => page.getByRole("combobox", { name: "搜尋練習" })
const list = (page: import("@playwright/test").Page) => page.getByRole("listbox").filter({ hasText: "呼吸練習" })

test("typing filters suggestions; the input keeps free text", async ({ page }) => {
  await input(page).fill("練習")
  await expect(list(page).getByRole("option")).toHaveCount(2)
  await input(page).fill("冥想")
  await expect(page.getByText("沒有相符的練習")).toBeVisible()
  await expect(input(page)).toHaveValue("冥想")
})

test("ArrowDown highlights with focus kept in the input; Enter fills it and closes", async ({ page }) => {
  await keyboardFocus(input(page))
  await page.keyboard.press("ArrowDown")
  await expect(input(page)).toBeFocused()
  await page.keyboard.press("ArrowDown")
  await expect(input(page)).toHaveAttribute("aria-activedescendant", /.+/)
  await page.keyboard.press("Enter")
  await expect(input(page)).not.toHaveValue("")
  await expect(input(page)).toHaveAttribute("aria-expanded", "false")
})

test("Escape closes the list", async ({ page }) => {
  await input(page).fill("練")
  await page.keyboard.press("Escape")
  await expect(input(page)).toHaveAttribute("aria-expanded", "false")
})

test("meets the UI SDK combobox pattern while open", async ({ page }) => {
  await input(page).fill("練")
  await checkPattern(input(page), "combobox")
})

for (const theme of ["light", "dark"] as const) {
  test(`open autocomplete has no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await input(page).fill("練")
    await settle(page)
    await expectNoAxeViolations(page)
  })
}
