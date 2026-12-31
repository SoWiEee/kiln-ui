import { expect, test } from "@playwright/test"
import { checkPattern, css, expectNoAxeViolations, keyboardFocus, setTheme, settle } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

const control = (page: import("@playwright/test").Page) => page.getByRole("radiogroup", { name: "檢視" })
const item = (page: import("@playwright/test").Page, name: string) => control(page).getByRole("radio", { name })

test("click checks an item", async ({ page }) => {
  await expect(item(page, "週")).toBeChecked()
  await item(page, "月").click()
  await expect(item(page, "月")).toBeChecked()
  await expect(page.getByTestId("segmented-value")).toHaveText("month")
})

test("Tab lands on the checked item; arrows check the next one, skip disabled and wrap", async ({ page }) => {
  await keyboardFocus(item(page, "週"))
  await page.keyboard.press("ArrowRight")
  await expect(item(page, "月")).toBeChecked()
  await page.keyboard.press("ArrowRight")
  await expect(item(page, "日")).toBeChecked()
  await page.keyboard.press("ArrowLeft")
  await expect(item(page, "月")).toBeChecked()
})

test("the indicator covers the checked item", async ({ page }) => {
  await item(page, "日").click()
  await settle(page)
  const a = (await page.getByTestId("segmented-indicator").boundingBox())!
  const b = (await item(page, "日").boundingBox())!
  expect(Math.abs(a.x - b.x)).toBeLessThan(1)
  expect(Math.abs(a.width - b.width)).toBeLessThan(1)
})

test("corners are concentric: the track's radius is the item's plus its padding", async ({ page }) => {
  const outer = parseFloat(await css(page.getByTestId("segmented"), "border-top-left-radius"))
  const inner = parseFloat(await css(item(page, "週"), "border-top-left-radius"))
  const pad = parseFloat(await css(page.getByTestId("segmented"), "padding-top"))
  expect(outer).toBe(inner + pad)
})

test("keyboard focus shows the Kiln focus ring", async ({ page }) => {
  await keyboardFocus(item(page, "週"))
  expect(await css(item(page, "週"), "outline-style")).toBe("solid")
})

test("indicator motion follows the motion setting", async ({ page }, testInfo) => {
  const d = await css(page.getByTestId("segmented-indicator"), "transition-duration")
  if (testInfo.project.name.includes("reduced-motion")) expect(d.split(",")[0].trim()).toBe("0s")
  else expect(d.split(",")[0].trim()).not.toBe("0s")
})

test("meets the UI SDK radio group pattern", async ({ page }) => {
  await checkPattern(control(page), "radio-group")
})

for (const theme of ["light", "dark"] as const) {
  test(`has no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await expectNoAxeViolations(page)
  })
}
