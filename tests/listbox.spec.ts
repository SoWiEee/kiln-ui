import { expect, test } from "@playwright/test"
import { checkPattern, css, expectNoAxeViolations, keyboardFocus, setTheme } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

const box = (page: import("@playwright/test").Page) => page.getByRole("listbox", { name: "想學的主題" })
const opt = (page: import("@playwright/test").Page, name: string) => box(page).getByRole("option", { name })

test("a click selects more than one", async ({ page }) => {
  await expect(opt(page, "睡眠")).toHaveAttribute("aria-selected", "true")
  await opt(page, "情緒").click()
  await expect(opt(page, "情緒")).toHaveAttribute("aria-selected", "true")
  await expect(opt(page, "睡眠")).toHaveAttribute("aria-selected", "true")
})

test("arrows move, Space selects, disabled options are skipped", async ({ page }) => {
  // Roving focus: Tab lands on the selected option, not on the list.
  await keyboardFocus(opt(page, "睡眠"))
  await page.keyboard.press("Home")
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("Space")
  await expect(opt(page, "專注")).toHaveAttribute("aria-selected", "true")
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("Space")
  await expect(opt(page, "人際（籌備中）")).toHaveAttribute("aria-disabled", "true")
  await expect(opt(page, "人際（籌備中）")).not.toHaveAttribute("aria-selected", "true")
})

test("rows are 40px like Select's, and selected rows show a check", async ({ page }) => {
  expect((await opt(page, "情緒").boundingBox())!.height).toBe(40)
  expect(await css(opt(page, "睡眠"), "opacity", "::after")).toBe("1")
})

test("keyboard focus rings the focused option", async ({ page }) => {
  await keyboardFocus(opt(page, "睡眠"))
  await page.keyboard.press("ArrowUp")
  expect(await css(opt(page, "情緒"), "outline-style")).toBe("solid")
})

test("meets the UI SDK listbox pattern", async ({ page }) => {
  await checkPattern(box(page), "listbox")
})

for (const theme of ["light", "dark"] as const) {
  test(`has no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await expectNoAxeViolations(page)
  })
}
