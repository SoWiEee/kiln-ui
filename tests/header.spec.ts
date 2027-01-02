import { expect, test, type Page } from "@playwright/test"
import { css, expectNoAxeViolations, keyboardFocus, setTheme, tokenColor } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

const header = (page: Page) => page.getByTestId("header")
const link = (page: Page, name: string) => header(page).getByRole("link", { name, exact: true })

test("one row: brand, tabs next to it, action at the end", async ({ page }) => {
  expect((await header(page).boundingBox())!.height).toBeLessThanOrEqual(58)
  const brand = (await link(page, "陶藝教室").boundingBox())!
  const first = (await link(page, "課程").boundingBox())!
  expect(first.x - (brand.x + brand.width)).toBeLessThan(32)
  const end = (await header(page).getByRole("button", { name: "登入" }).boundingBox())!
  expect(end.x).toBeGreaterThan(first.x)
})

test("the current page is named to assistive technology and underlined", async ({ page }) => {
  await expect(header(page).getByRole("navigation", { name: "教室分頁" })).toBeVisible()
  await expect(link(page, "課程")).toHaveAttribute("aria-current", "page")
  expect(await css(link(page, "課程"), "border-bottom-color")).toBe(await tokenColor(page, "--kiln-color-primary"))
  // Weight too: the primary line alone is under 3:1 on the bar.
  expect(await css(link(page, "課程"), "font-weight")).toBe("700")
  expect(await css(link(page, "作業"), "border-bottom-color")).toBe("rgba(0, 0, 0, 0)")
})

test("Tab walks the brand, tabs and action, with a visible ring", async ({ page }) => {
  await keyboardFocus(link(page, "陶藝教室"))
  expect(await css(link(page, "陶藝教室"), "outline-style")).toBe("solid")
  await page.keyboard.press("Tab")
  await expect(link(page, "課程")).toBeFocused()
  expect(await css(link(page, "課程"), "outline-style")).toBe("solid")
})

test("on a narrow screen the tabs scroll inside the bar", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  const frame = (await page.locator("#header .doc-preview").boundingBox())!
  const box = (await header(page).boundingBox())!
  expect(box.x + box.width).toBeLessThanOrEqual(frame.x + frame.width)
  expect(box.height).toBeLessThanOrEqual(58)
})

for (const theme of ["light", "dark"] as const) {
  test(`has no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await expectNoAxeViolations(page)
  })
}
