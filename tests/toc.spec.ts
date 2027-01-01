import { expect, test, type Page } from "@playwright/test"
import { css, expectNoAxeViolations, keyboardFocus, setTheme } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

const toc = (page: Page) => page.getByTestId("toc").getByRole("navigation", { name: "本章段落" })
const link = (page: Page, name: string) => toc(page).getByRole("link", { name, exact: true })
const body = (page: Page) => page.getByTestId("toc-body")
const marked = (page: Page) => toc(page).locator("[aria-current]")

test("starts on the first section and follows the reader's scrolling", async ({ page }) => {
  await expect(marked(page)).toHaveText("揉土")
  await body(page).evaluate((el) => (el.scrollTop = document.getElementById("toc-throw")!.offsetTop - el.offsetTop))
  await expect(marked(page)).toHaveText("拉坯")
  await expect(marked(page)).toHaveCount(1)
  await body(page).evaluate((el) => (el.scrollTop = el.scrollHeight))
  await expect(marked(page)).toHaveText("上釉")
})

test("the heading can say more than the name of the navigation", async ({ page }) => {
  await expect(toc(page).locator(".k-toc-title")).toHaveText("陶藝入門")
})

test("a click goes to the section, focuses it and sets the hash", async ({ page }) => {
  await link(page, "拉坯").click()
  await expect(link(page, "拉坯")).toHaveAttribute("aria-current", "location")
  await expect(page.locator("#toc-throw")).toBeFocused()
  await expect(page).toHaveURL(/#toc-throw$/)
  expect(await body(page).evaluate((el) => el.scrollTop)).toBeGreaterThan(0)
})

test("scrolling after a click releases the chosen section", async ({ page }) => {
  await link(page, "上釉").click()
  await expect(marked(page)).toHaveText("上釉")
  await body(page).hover()
  await page.mouse.wheel(0, -2000)
  await expect(marked(page)).toHaveText("揉土")
})

test("a press elsewhere after the page already moved back also releases", async ({ page }) => {
  await link(page, "上釉").click()
  await body(page).evaluate((el) => (el.scrollTop = 0))
  await page.getByTestId("header").click({ position: { x: 2, y: 2 } })
  await expect(marked(page)).toHaveText("揉土")
})

test("keyboard: Tab reaches the links, Enter goes there", async ({ page }) => {
  await keyboardFocus(link(page, "揉土"))
  expect(await css(link(page, "揉土"), "outline-style")).toBe("solid")
  await page.keyboard.press("Tab")
  await expect(link(page, "拉坯")).toBeFocused()
  await page.keyboard.press("Enter")
  await expect(page.locator("#toc-throw")).toBeFocused()
})

test("the current entry differs by weight, not only by color", async ({ page }) => {
  expect(await css(link(page, "揉土"), "font-weight")).toBe("700")
  expect(await css(link(page, "拉坯"), "font-weight")).not.toBe("700")
})

test.describe("on a narrow screen", () => {
  test.use({ viewport: { width: 390, height: 800 } })
  const button = (page: Page) => toc(page).getByRole("button", { name: /本章段落/ })

  test("the list folds behind a button with the position, and closes after a choice", async ({ page }) => {
    await expect(button(page)).toContainText("1/3")
    await expect(link(page, "拉坯")).toBeHidden()
    await button(page).click()
    await expect(button(page)).toHaveAttribute("aria-expanded", "true")
    await link(page, "拉坯").click()
    await expect(link(page, "拉坯")).toBeHidden()
    await expect(button(page)).toContainText("2/3")
  })

  test("Escape closes the list and returns focus to the button", async ({ page }) => {
    await keyboardFocus(button(page))
    await page.keyboard.press("Enter")
    await page.keyboard.press("Tab")
    await expect(link(page, "揉土")).toBeFocused()
    await page.keyboard.press("Escape")
    await expect(button(page)).toBeFocused()
    await expect(link(page, "揉土")).toBeHidden()
  })

  for (const theme of ["light", "dark"] as const) {
    test(`the open list has no axe violations in ${theme} theme`, async ({ page }) => {
      await button(page).click()
      await setTheme(page, theme)
      await expectNoAxeViolations(page)
    })
  }
})

for (const theme of ["light", "dark"] as const) {
  test(`has no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await expectNoAxeViolations(page)
  })
}
