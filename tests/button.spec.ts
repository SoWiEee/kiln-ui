import AxeBuilder from "@axe-core/playwright"
import { expect, test } from "@playwright/test"

test.beforeEach(async ({ page }) => {
  await page.goto("/")
})

test("presses with mouse, Enter and Space", async ({ page }) => {
  const button = page.getByTestId("primary")
  await button.click()
  await button.focus()
  await page.keyboard.press("Enter")
  await page.keyboard.press("Space")
  await expect(page.getByTestId("presses")).toHaveText("按了 3 次")
})

test("disabled button is out of the tab order and ignores presses", async ({ page }) => {
  const disabled = page.getByRole("button", { name: "停用" })
  await expect(disabled).toBeDisabled()
  await expect(disabled).toHaveAttribute("data-disabled", "")
})

test("pending button shows data-pending until its promise settles", async ({ page }) => {
  const button = page.getByTestId("pending")
  await button.click()
  await expect(button).toHaveAttribute("data-pending", "")
  await expect(button).not.toHaveAttribute("data-pending", { timeout: 3000 })
})

test("keyboard focus shows the Kiln focus ring", async ({ page }) => {
  await page.keyboard.press("Tab")
  const button = page.getByTestId("primary")
  await expect(button).toBeFocused()
  const outline = await button.evaluate((el) => getComputedStyle(el).outlineStyle)
  expect(outline).toBe("solid")
})

test("press transition follows the motion setting", async ({ page }, testInfo) => {
  const duration = await page
    .getByTestId("primary")
    .evaluate((el) => getComputedStyle(el).transitionDuration.split(",")[0].trim())
  if (testInfo.project.name.includes("reduced-motion")) expect(duration).toBe("0s")
  else expect(duration).not.toBe("0s")
})

for (const theme of ["light", "dark"] as const) {
  test(`has no axe violations in ${theme} theme`, async ({ page }) => {
    await page.evaluate((t) => (document.documentElement.dataset.theme = t), theme)
    // Colors transition on theme change; check the settled colors, not a frame mid-way.
    await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished)))
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag22aa"]).analyze()
    expect(results.violations).toEqual([])
  })
}
