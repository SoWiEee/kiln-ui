import { expect, test, type Page } from "@playwright/test"
import { checkPattern, expectNoAxeViolations, setTheme, settle } from "./helpers"

test.beforeEach(async ({ page }) => {
  await page.goto("/")
})

const tablist = (page: Page) => page.getByRole("tablist", { name: "課程內容" })
const tab = (page: Page, name: string) => tablist(page).getByRole("tab", { name })

test("clicking a tab selects it and shows its panel", async ({ page }) => {
  await tab(page, "筆記").click()
  await expect(tab(page, "筆記")).toHaveAttribute("aria-selected", "true")
  await expect(page.getByRole("tabpanel", { name: "筆記" })).toHaveText("還沒有筆記。")
})

test("arrow keys move and select, skipping nothing but wrapping", async ({ page }) => {
  await tab(page, "大綱").focus()
  await page.keyboard.press("ArrowRight")
  await expect(tab(page, "筆記")).toBeFocused()
  await expect(tab(page, "筆記")).toHaveAttribute("aria-selected", "true")
  await page.keyboard.press("ArrowLeft")
  await expect(tab(page, "大綱")).toBeFocused()
  await page.keyboard.press("ArrowLeft")
  await expect(tab(page, "討論")).toBeFocused()
})

test("Home and End go to the first and last tab", async ({ page }) => {
  await tab(page, "大綱").focus()
  await page.keyboard.press("End")
  await expect(tab(page, "討論")).toBeFocused()
  await page.keyboard.press("Home")
  await expect(tab(page, "大綱")).toBeFocused()
})

test("a disabled tab can be focused but not selected", async ({ page }) => {
  await tab(page, "筆記").focus()
  await page.keyboard.press("ArrowRight")
  await expect(tab(page, "封存")).toBeFocused()
  await expect(tab(page, "封存")).not.toHaveAttribute("aria-selected", "true")
  await page.keyboard.press("Enter")
  await expect(tab(page, "封存")).not.toHaveAttribute("aria-selected", "true")
})

test("the indicator sits under the selected tab and follows it", async ({ page }) => {
  const indicator = page.getByTestId("tabs-indicator")
  await settle(page)
  const under = async (name: string) => {
    const t = await tab(page, name).boundingBox()
    const i = await indicator.boundingBox()
    expect(Math.abs(t!.x - i!.x)).toBeLessThan(1.5)
    expect(Math.abs(t!.width - i!.width)).toBeLessThan(1.5)
  }
  await under("大綱")
  await tab(page, "討論").click()
  await settle(page)
  await under("討論")
})

test("only the selected panel stays shown after the change", async ({ page }) => {
  await tab(page, "筆記").click()
  await settle(page)
  await expect(page.getByRole("tabpanel")).toHaveCount(1)
})

test("keyboard focus on a tab shows the Kiln focus ring", async ({ page }) => {
  await tab(page, "大綱").focus()
  await page.keyboard.press("ArrowRight")
  const outline = await tab(page, "筆記").evaluate((el) => getComputedStyle(el).outlineStyle)
  expect(outline).toBe("solid")
})

test("meets the UI SDK tabs pattern", async ({ page }) => {
  await checkPattern(page.getByTestId("tabs"), "tabs")
})

test("the indicator moves with the motion setting", async ({ page }, testInfo) => {
  await tab(page, "筆記").click()
  const d = await page.getByTestId("tabs-indicator").evaluate((el) => getComputedStyle(el).transitionDuration.split(",")[0].trim())
  if (testInfo.project.name.includes("reduced-motion")) expect(d).toBe("0s")
  else expect(d).not.toBe("0s")
})

for (const theme of ["light", "dark"] as const) {
  test(`tabs have no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await tab(page, "筆記").click()
    await settle(page)
    await expectNoAxeViolations(page)
  })
}
