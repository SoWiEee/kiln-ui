import { expect, test, type Page } from "@playwright/test"
import { expectNoAxeViolations, keyboardFocus, setTheme } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

const root = (page: Page) => page.getByTestId("password-strength")
const field = (page: Page) => page.getByLabel("設定新密碼", { exact: true })
const meter = (page: Page) => root(page).getByRole("meter", { name: "密碼強度" })
const met = (page: Page) => root(page).locator("li[data-met]")

test("starts empty with every rule unmet", async ({ page }) => {
  await expect(meter(page)).toHaveAttribute("aria-valuetext", "尚未輸入")
  await expect(met(page)).toHaveCount(0)
})

test("a short password stays at the lowest level", async ({ page }) => {
  await field(page).fill("k7#Q")
  await expect(meter(page)).toHaveAttribute("aria-valuetext", "太弱")
  await expect(meter(page)).toHaveAttribute("aria-valuenow", "0")
})

test("a common password with symbols bolted on is rejected", async ({ page }) => {
  await field(page).fill("P@ssw0rd1!")
  await expect(root(page).getByRole("listitem").filter({ hasText: "不是常見密碼" })).toContainText("未符合")
})

test("length, not symbols, reaches the top level", async ({ page }) => {
  await field(page).fill("glaze-kiln")
  await expect(meter(page)).toHaveAttribute("aria-valuetext", "可用")
  await field(page).fill("glaze kiln ember clay")
  await expect(meter(page)).toHaveAttribute("aria-valuetext", "很好")
  await expect(met(page)).toHaveCount(3)
})

test("typing by keyboard updates it", async ({ page }) => {
  await keyboardFocus(field(page))
  await page.keyboard.type("glaze-kiln")
  await expect(meter(page)).toHaveAttribute("aria-valuetext", "可用")
})

for (const theme of ["light", "dark"] as const) {
  test(`has no axe violations in ${theme} theme`, async ({ page }) => {
    await field(page).fill("glaze-kiln")
    await setTheme(page, theme)
    await expectNoAxeViolations(page)
  })
}
