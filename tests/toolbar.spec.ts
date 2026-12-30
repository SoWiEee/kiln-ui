import { expect, test } from "@playwright/test"
import { checkPattern, css, expectNoAxeViolations, keyboardFocus, setTheme } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

const bar = (page: import("@playwright/test").Page) => page.getByRole("toolbar", { name: "文字格式" })

test("one tab stop; arrows move across all items, Home and End reach the ends", async ({ page }) => {
  const undo = bar(page).getByRole("button", { name: "復原" })
  const redo = bar(page).getByRole("button", { name: "重做" })
  const link = bar(page).getByRole("button", { name: "插入連結" })
  await keyboardFocus(undo)
  await page.keyboard.press("ArrowRight")
  await expect(redo).toBeFocused()
  await page.keyboard.press("End")
  await expect(link).toBeFocused()
  await page.keyboard.press("Home")
  await expect(undo).toBeFocused()
  await page.keyboard.press("Tab")
  await expect(bar(page).locator(":focus")).toHaveCount(0)
})

test("toggles inside press with Space", async ({ page }) => {
  const bold = bar(page).getByRole("button", { name: "粗體" })
  await keyboardFocus(bold)
  await page.keyboard.press("Space")
  await expect(bold).toHaveAttribute("aria-pressed", "true")
})

test("items are ghost buttons with a focus ring; the toolbar is one bordered row", async ({ page }) => {
  const undo = bar(page).getByRole("button", { name: "復原" })
  await keyboardFocus(undo)
  expect(await css(undo, "outline-style")).toBe("solid")
  const boxes = await bar(page).getByRole("button").evaluateAll((els) => els.map((e) => e.getBoundingClientRect().top))
  expect(new Set(boxes.map(Math.round)).size).toBe(1)
})

test("meets the UI SDK toolbar pattern", async ({ page }) => {
  await checkPattern(bar(page), "toolbar")
})

for (const theme of ["light", "dark"] as const) {
  test(`has no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await expectNoAxeViolations(page)
  })
}
