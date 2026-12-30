import { expect, test } from "@playwright/test"
import { css, expectNoAxeViolations, keyboardFocus, setTheme } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

const selection = (page: import("@playwright/test").Page) => page.getByTestId("crop-selection")

test("the selection keeps 16:9", async ({ page }) => {
  await expect(page.getByAltText("封面照片")).toBeVisible()
  const b = (await selection(page).boundingBox())!
  expect(Math.abs(b.width / b.height - 16 / 9)).toBeLessThan(0.02)
})

test("arrow keys move the focused selection", async ({ page }) => {
  await keyboardFocus(selection(page))
  const before = (await selection(page).boundingBox())!
  await page.keyboard.press("ArrowRight")
  await page.keyboard.press("ArrowDown")
  await expect.poll(async () => (await selection(page).boundingBox())!.x).not.toBe(before.x)
})

test("dragging a corner handle resizes and keeps the ratio", async ({ page }) => {
  const se = page.getByTestId("cropper").locator(".k-image-cropper-handle").last()
  await se.scrollIntoViewIfNeeded()
  const h = (await se.boundingBox())!
  const before = (await selection(page).boundingBox())!.width
  await page.mouse.move(h.x + h.width / 2, h.y + h.height / 2)
  await page.mouse.down()
  await page.mouse.move(h.x - 40, h.y - 20, { steps: 5 })
  await page.mouse.up()
  const b = (await selection(page).boundingBox())!
  expect(b.width).toBeLessThan(before)
  expect(Math.abs(b.width / b.height - 16 / 9)).toBeLessThan(0.02)
})

test("keyboard focus shows the Kiln focus ring on the selection", async ({ page }) => {
  await keyboardFocus(selection(page))
  expect(await css(selection(page), "outline-style")).toBe("solid")
})

for (const theme of ["light", "dark"] as const) {
  test(`has no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await expectNoAxeViolations(page)
  })
}
