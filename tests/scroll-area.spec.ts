import { expect, test } from "@playwright/test"
import { css, keyboardFocus } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

const viewport = (page: import("@playwright/test").Page) => page.getByRole("region", { name: "練習筆記" })

test("the viewport is a named region that takes keyboard focus and scrolls with keys", async ({ page }) => {
  await keyboardFocus(viewport(page))
  await page.keyboard.press("End")
  await expect.poll(() => viewport(page).evaluate((el) => el.scrollTop)).toBeGreaterThan(100)
  expect(await css(viewport(page), "outline-style")).toBe("solid")
})

test("the thumb shows while hovering and follows the scroll", async ({ page }) => {
  await viewport(page).hover()
  await expect(page.getByTestId("scrollbar")).toHaveAttribute("data-visible", "")
  const before = (await page.getByTestId("scroll-thumb").boundingBox())!.y
  await page.mouse.wheel(0, 300)
  await expect.poll(async () => (await page.getByTestId("scroll-thumb").boundingBox())!.y).toBeGreaterThan(before)
})

test("an edge fade grows where content is cut off", async ({ page }) => {
  const area = page.getByTestId("scroll-area")
  expect(parseFloat(await css(area, "height", "::after"))).toBeGreaterThan(0)
  expect(parseFloat(await css(area, "height", "::before"))).toBe(0)
})
