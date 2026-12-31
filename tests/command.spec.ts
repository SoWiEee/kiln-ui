import { expect, test } from "@playwright/test"
import { checkPattern, css, expectNoAxeViolations, keyboardFocus, setTheme } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

const input = (page: import("@playwright/test").Page) => page.getByTestId("command-input")
const list = (page: import("@playwright/test").Page) => page.getByRole("listbox", { name: "搜尋指令" })

test("typing filters commands and hides empty groups", async ({ page }) => {
  await input(page).fill("設定")
  await expect(list(page).getByRole("option")).toHaveCount(1)
  await input(page).fill("zzz")
  await expect(page.getByText("沒有符合的指令")).toBeVisible()
})

test("arrows move the highlight with focus in the input; Enter runs the command", async ({ page }) => {
  await keyboardFocus(input(page))
  await page.keyboard.press("ArrowDown")
  await expect(input(page)).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(page.getByTestId("command-ran")).not.toBeEmpty()
})

test("a click runs a command", async ({ page }) => {
  await list(page).getByRole("option", { name: /發布草稿/ }).click()
  await expect(page.getByTestId("command-ran")).toContainText("publish")
})

test("the search field shows Kiln's search icon and the focus ring", async ({ page }) => {
  expect(await css(page.getByTestId("command"), "mask-image", "::before")).toContain("data:image/svg+xml")
  await keyboardFocus(input(page))
  expect(await css(page.getByTestId("command"), "outline-style")).toBe("solid")
})

// Focus stays in the input and options are reached through aria-activedescendant,
// so the input is checked against the combobox pattern.
test("meets the UI SDK combobox pattern", async ({ page }) => {
  await checkPattern(input(page), "combobox")
})

for (const theme of ["light", "dark"] as const) {
  test(`has no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await keyboardFocus(input(page))
    await page.keyboard.press("ArrowDown")
    await expectNoAxeViolations(page)
  })
}
