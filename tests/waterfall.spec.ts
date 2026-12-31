import { expect, test } from "@playwright/test"
import { css, expectNoAxeViolations, keyboardFocus, setTheme, tokenColor } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

const grid = (page: import("@playwright/test").Page) => page.getByRole("treegrid", { name: "頁面請求" })
const rows = (page: import("@playwright/test").Page) => grid(page).getByRole("row")

test("is a treegrid of rows; arrows move between rows, Home and End reach the ends", async ({ page }) => {
  await expect(rows(page)).toHaveCount(3)
  await keyboardFocus(rows(page).first())
  await page.keyboard.press("ArrowDown")
  await expect(rows(page).nth(1)).toBeFocused()
  await page.keyboard.press("End")
  await expect(rows(page).nth(2)).toBeFocused()
  await page.keyboard.press("Home")
  await expect(rows(page).first()).toBeFocused()
})

test("bars sit on one shared time axis: start and length follow the data", async ({ page }) => {
  const bars = page.getByTestId("waterfall").locator(".k-waterfall-bar")
  const boxes = await bars.evaluateAll((els) =>
    els.map((e) => {
      const r = e.getBoundingClientRect()
      const s = getComputedStyle(e, "::before")
      return { left: r.left + parseFloat(s.left), width: parseFloat(s.width) }
    }),
  )
  expect(boxes[1].left).toBeGreaterThan(boxes[0].left)
  expect(boxes[2].left + boxes[2].width).toBeGreaterThan(boxes[1].left + boxes[1].width)
  expect(await css(bars.first(), "background-color", "::before")).toBe(await tokenColor(page, "--kiln-color-accent"))
})

test("names are monospace and tabular; keyboard focus rings the row", async ({ page }) => {
  expect(await css(grid(page).getByText("app.js"), "font-family")).toContain("mono")
  await keyboardFocus(rows(page).first())
  expect(await css(rows(page).first(), "outline-style")).toBe("solid")
})

for (const theme of ["light", "dark"] as const) {
  test(`has no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await expectNoAxeViolations(page)
  })
}
