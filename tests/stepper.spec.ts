import { expect, test } from "@playwright/test"
import { css, expectNoAxeViolations, keyboardFocus, setTheme, settle, tokenColor } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

const stepper = (page: import("@playwright/test").Page) => page.getByTestId("stepper")

test("next and previous move between steps and show that step's panel", async ({ page }) => {
  await expect(stepper(page).getByText("輸入電子郵件與密碼。")).toBeVisible()
  await page.getByTestId("stepper-next").click()
  await expect(stepper(page).getByText("每月或一次買斷。")).toBeVisible()
  await expect(stepper(page).getByText("輸入電子郵件與密碼。")).toBeHidden()
  await stepper(page).getByRole("button", { name: "上一步" }).click()
  await expect(stepper(page).getByText("輸入電子郵件與密碼。")).toBeVisible()
})

test("previous is disabled on the first step and next on the last", async ({ page }) => {
  await expect(stepper(page).getByRole("button", { name: "上一步" })).toBeDisabled()
  await page.getByTestId("stepper-next").click()
  await page.getByTestId("stepper-next").click()
  await expect(page.getByTestId("stepper-next")).toBeDisabled()
})

test("the current step is marked; completed steps fill with the accent and show a check", async ({ page }) => {
  await page.getByTestId("stepper-next").click()
  await settle(page)
  const triggers = stepper(page).locator(".k-stepper-trigger")
  await expect(triggers.nth(1)).toHaveAttribute("aria-current", "step")
  const done = stepper(page).locator(".k-stepper-indicator").first()
  expect(await css(done, "background-color")).toBe(await tokenColor(page, "--kiln-color-accent"))
  expect(await css(done, "mask-image", "::after")).toContain("data:image/svg+xml")
})

test("arrow keys move between step triggers", async ({ page }) => {
  const triggers = stepper(page).locator(".k-stepper-trigger")
  await keyboardFocus(triggers.first())
  await page.keyboard.press("ArrowRight")
  await expect(triggers.nth(1)).toBeFocused()
  expect(await css(triggers.nth(1), "outline-style")).toBe("solid")
})

for (const theme of ["light", "dark"] as const) {
  test(`has no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await page.getByTestId("stepper-next").click()
    await expectNoAxeViolations(page)
  })
}
