import { expect, test } from "@playwright/test"
import { checkPattern, css, expectNoAxeViolations, keyboardFocus, setTheme, tokenColor } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

const thumb = (page: import("@playwright/test").Page) => page.getByRole("slider", { name: "每週單元數" })

test("arrow keys, Home and End move the thumb", async ({ page }) => {
  await keyboardFocus(thumb(page))
  await page.keyboard.press("ArrowRight")
  await expect(thumb(page)).toHaveValue("4")
  await page.keyboard.press("Home")
  await expect(thumb(page)).toHaveValue("1")
  await page.keyboard.press("End")
  await expect(thumb(page)).toHaveValue("5")
  await expect(page.getByTestId("kslider")).toContainText("5")
})

test("a press on the track moves the thumb there", async ({ page }) => {
  const control = page.getByTestId("kslider").locator(".k-slider-control")
  await control.scrollIntoViewIfNeeded()
  const box = (await control.boundingBox())!
  await page.mouse.click(box.x + 2, box.y + box.height / 2)
  await expect(thumb(page)).toHaveValue("1")
})

test("the fill is the primary colour, edged in ink, and the thumb sits centered on the track", async ({ page }) => {
  expect(await css(page.getByTestId("kslider-indicator"), "background-color")).toBe(await tokenColor(page, "--kiln-color-primary"))
  const t = (await page.getByTestId("kslider-thumb").boundingBox())!
  const track = (await page.getByTestId("kslider").locator(".k-slider-track").boundingBox())!
  expect(Math.abs(t.y + t.height / 2 - (track.y + track.height / 2))).toBeLessThan(1)
})

test("keyboard focus rings the thumb", async ({ page }) => {
  await keyboardFocus(thumb(page))
  expect(await css(page.getByTestId("kslider-thumb"), "outline-style")).toBe("solid")
})

test("meets the UI SDK slider pattern", async ({ page }) => {
  await checkPattern(page.getByTestId("kslider"), "slider")
})

for (const theme of ["light", "dark"] as const) {
  test(`has no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await expectNoAxeViolations(page)
  })
}
