import { expect, test } from "@playwright/test"
import { checkPattern, css, expectNoAxeViolations, keyboardFocus, setTheme, settle, focusInside } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

const bar = (page: import("@playwright/test").Page) => page.getByRole("menubar", { name: "編輯器" })
const top = (page: import("@playwright/test").Page, name: string) => bar(page).getByRole("menuitem", { name })

test("a click opens a menu; hovering another top item moves the open menu there", async ({ page }) => {
  await top(page, "檔案").click()
  await expect(page.getByRole("menuitem", { name: "新增文章" })).toBeVisible()
  await top(page, "編輯").hover()
  await expect(page.getByRole("menuitem", { name: "全選" })).toBeVisible()
  await expect(page.getByRole("menuitem", { name: "新增文章" })).toBeHidden()
})

test("ArrowRight and ArrowLeft move along the bar, ArrowDown opens, Escape closes back to the bar", async ({ page }) => {
  await keyboardFocus(top(page, "檔案"))
  await page.keyboard.press("ArrowRight")
  await expect(top(page, "編輯")).toBeFocused()
  await page.keyboard.press("ArrowDown")
  await expect(page.getByRole("menuitem", { name: "復原" })).toBeFocused()
  await page.keyboard.press("ArrowRight")
  await expect(page.getByRole("menuitem", { name: "預覽" })).toBeFocused()
  await page.keyboard.press("Escape")
  await expect(page.getByRole("menu")).toHaveCount(0)
  await expect(top(page, "檢視")).toBeFocused()
})

test("the open top item is filled and the panel sits under it", async ({ page }) => {
  await top(page, "檔案").click()
  await settle(page)
  expect(await css(top(page, "檔案"), "background-color")).not.toBe("rgba(0, 0, 0, 0)")
  const t = (await top(page, "檔案").boundingBox())!
  const m = (await page.getByRole("menu").boundingBox())!
  expect(m.y).toBeGreaterThan(t.y + t.height - 1)
  expect(Math.abs(m.x - t.x)).toBeLessThan(2)
})

test("keyboard focus shows the Kiln focus ring", async ({ page }) => {
  await keyboardFocus(top(page, "檔案"))
  expect(await css(top(page, "檔案"), "outline-style")).toBe("solid")
})

test("meets the UI SDK menubar pattern, and the open menu the menu pattern", async ({ page }) => {
  await checkPattern(bar(page), "menubar")
  await top(page, "檔案").click()
  await focusInside(page.getByRole("menu"))
  await checkPattern(page.getByRole("menu"), "menu")
})

for (const theme of ["light", "dark"] as const) {
  test(`open menubar has no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await top(page, "檔案").click()
    await settle(page)
    await expectNoAxeViolations(page)
  })
}
