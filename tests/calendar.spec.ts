import { expect, test } from "@playwright/test"
import { css, expectNoAxeViolations, keyboardFocus, setTheme, tokenColor } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

const cal = (page: import("@playwright/test").Page) => page.getByTestId("calendar")
const grid = (page: import("@playwright/test").Page) => cal(page).getByRole("grid")
const selected = (page: import("@playwright/test").Page) => grid(page).locator("[aria-selected='true']")

test("the heading shows the month in zh-TW and days read as bare numbers", async ({ page }) => {
  await expect(cal(page)).toContainText("2026年11月")
  await expect(selected(page)).toHaveText("11")
})

test("weekday headers are narrow (日 一 二) and read in full", async ({ page }) => {
  const headers = grid(page).getByRole("columnheader")
  await expect(headers.first()).toHaveText("日")
  await expect(headers.first()).toHaveAccessibleName(/星期日/)
})

test("previous and next change the month; their names are Chinese", async ({ page }) => {
  await cal(page).getByRole("button", { name: "下個月" }).click()
  await expect(cal(page)).toContainText("2026年12月")
  await cal(page).getByRole("button", { name: "上個月" }).click()
  await cal(page).getByRole("button", { name: "上個月" }).click()
  await expect(cal(page)).toContainText("2026年10月")
})

test("an unavailable day is announced as disabled and can't be chosen", async ({ page }) => {
  const day = grid(page).getByRole("gridcell", { name: /11月20日/ })
  await expect(day).toHaveAttribute("aria-disabled", "true")
  await day.click({ force: true })
  await expect(selected(page)).toHaveText("11")
})

test("arrow keys move by day and week, Enter selects, PageDown changes month", async ({ page }) => {
  const focusedDay = grid(page).locator("[tabindex='0']")
  await keyboardFocus(focusedDay)
  await page.keyboard.press("ArrowRight")
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("Enter")
  await expect(selected(page)).toHaveText("19")
  await page.keyboard.press("PageDown")
  await expect(cal(page)).toContainText("2026年12月")
  await page.keyboard.press("Home")
  await expect(grid(page).locator(":focus")).toBeVisible()
})

test("a click selects a day; the selection uses the accent fill", async ({ page }) => {
  await grid(page).getByRole("gridcell", { name: /11月19日/ }).click()
  await expect(selected(page)).toHaveText("19")
  const day = selected(page).locator("xpath=self::*[self::button or @role='button'] | .//button").first()
  const target = (await day.count()) ? day : selected(page)
  await page.mouse.move(0, 0)
  await expect.poll(() => css(target, "background-color")).toBe(await tokenColor(page, "--kiln-color-accent"))
})

test("the step buttons show Kiln chevrons and no text arrow", async ({ page }) => {
  const next = cal(page).getByRole("button", { name: "下個月" })
  expect(await css(next, "font-size")).toBe("0px")
  expect(await css(next, "mask-image", "::before")).toContain("data:image/svg+xml")
})

test("keyboard focus shows the Kiln focus ring on the day", async ({ page }) => {
  const focusedDay = grid(page).locator("[tabindex='0']")
  await keyboardFocus(focusedDay)
  expect(await css(focusedDay, "outline-style")).toBe("solid")
})

for (const theme of ["light", "dark"] as const) {
  test(`has no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await expectNoAxeViolations(page)
  })
}
