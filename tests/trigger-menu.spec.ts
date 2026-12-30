import { expect, test } from "@playwright/test"
import { expectNoAxeViolations, keyboardFocus, setTheme, settle } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

const input = (page: import("@playwright/test").Page) => page.getByTestId("trigger-input")

test("# opens the tag list; Enter inserts the highlighted tag", async ({ page }) => {
  await keyboardFocus(input(page))
  await page.keyboard.type("今天 #")
  await expect(page.getByRole("option", { name: "#睡眠" })).toBeVisible()
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("Enter")
  await expect(input(page)).toHaveValue("今天 #呼吸 ")
  await expect(page.getByRole("option", { name: "#睡眠" })).toBeHidden()
})

test("Escape closes the list and keeps the text", async ({ page }) => {
  await keyboardFocus(input(page))
  await page.keyboard.type("#")
  await page.keyboard.press("Escape")
  await expect(page.getByRole("option", { name: "#睡眠" })).toBeHidden()
  await expect(input(page)).toHaveValue("#")
})

for (const theme of ["light", "dark"] as const) {
  test(`open tag list has no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await keyboardFocus(input(page))
    await page.keyboard.type("#")
    await settle(page)
    await expectNoAxeViolations(page)
  })
}
