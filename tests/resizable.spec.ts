import { expect, test } from "@playwright/test"
import { css, expectNoAxeViolations, keyboardFocus, setTheme, tokenColor } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

const handle = (page: import("@playwright/test").Page) => page.getByRole("separator", { name: "調整目錄寬度" })
const firstPanel = (page: import("@playwright/test").Page) => page.getByTestId("resizable").locator(".k-resizable-panel").first()

test("the handle is a focusable separator holding the panel size", async ({ page }) => {
  await expect(handle(page)).toHaveAttribute("aria-valuenow", "35")
  await expect(handle(page)).toHaveAttribute("tabindex", "0")
})

test("arrow keys resize, Home and End go to the limits", async ({ page }) => {
  await keyboardFocus(handle(page))
  const before = (await firstPanel(page).boundingBox())!.width
  await page.keyboard.press("ArrowRight")
  await expect.poll(async () => (await firstPanel(page).boundingBox())!.width).toBeGreaterThan(before)
  await page.keyboard.press("Home")
  await expect(handle(page)).toHaveAttribute("aria-valuenow", "0")
  await page.keyboard.press("End")
  await expect(handle(page)).toHaveAttribute("aria-valuenow", "100")
})

test("dragging the handle resizes the panels", async ({ page }) => {
  await handle(page).scrollIntoViewIfNeeded()
  const h = (await handle(page).boundingBox())!
  const before = (await firstPanel(page).boundingBox())!.width
  await page.mouse.move(h.x + h.width / 2, h.y + h.height / 2)
  await page.mouse.down()
  await page.mouse.move(h.x + h.width / 2 + 80, h.y + h.height / 2, { steps: 5 })
  await page.mouse.up()
  expect(Math.round((await firstPanel(page).boundingBox())!.width - before)).toBe(80)
})

// The handle is a 1px hairline: focus thickens it into a focus-ring bar
// (box-shadow) where an outline would float off the line.
test("keyboard focus turns the handle into a focus-ring bar", async ({ page }) => {
  await keyboardFocus(handle(page))
  const ring = await tokenColor(page, "--kiln-color-focus-ring")
  expect(await css(handle(page), "box-shadow")).toContain(ring)
})

for (const theme of ["light", "dark"] as const) {
  test(`has no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await keyboardFocus(handle(page))
    await expectNoAxeViolations(page)
  })
}
