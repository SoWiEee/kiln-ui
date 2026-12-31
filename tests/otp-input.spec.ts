import { expect, test } from "@playwright/test"
import { css, expectNoAxeViolations, keyboardFocus, setTheme } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

const input = (page: import("@playwright/test").Page) => page.getByRole("textbox", { name: "驗證碼" })
const slots = (page: import("@playwright/test").Page) => page.getByTestId("otp").locator(".k-otp-slot")

test("typing fills the slots in order; Backspace deletes the last", async ({ page }) => {
  await keyboardFocus(input(page))
  await page.keyboard.type("1234")
  await expect(slots(page).nth(3)).toHaveText("4")
  await page.keyboard.press("Backspace")
  await expect(slots(page).nth(3)).toHaveText("")
  await expect(input(page)).toHaveValue("123")
})

test("letters are ignored and a pasted code with a dash fills every slot", async ({ page }) => {
  await keyboardFocus(input(page))
  await page.keyboard.type("ab")
  await expect(input(page)).toHaveValue("")
  await page.evaluate(() => {
    const el = document.querySelector<HTMLInputElement>('[data-testid="otp"] input')!
    const data = new DataTransfer()
    data.setData("text/plain", "123-456")
    el.dispatchEvent(new ClipboardEvent("paste", { clipboardData: data, bubbles: true, cancelable: true }))
  })
  await expect(input(page)).toHaveValue("123456")
  await expect(page.getByTestId("otp")).toHaveAttribute("data-complete", "")
})

test("the active slot shows the focus ring and a caret", async ({ page }) => {
  await keyboardFocus(input(page))
  expect(await css(slots(page).first(), "outline-style")).toBe("solid")
  await expect(slots(page).first()).toHaveAttribute("data-fake-caret", "")
})

test("the caret blinks only when motion is allowed", async ({ page }, testInfo) => {
  await keyboardFocus(input(page))
  const name = await css(slots(page).first(), "animation-name", "::after")
  if (testInfo.project.name.includes("reduced-motion")) expect(name).toBe("none")
  else expect(name).toContain("k-otp-caret")
})

for (const theme of ["light", "dark"] as const) {
  test(`has no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await keyboardFocus(input(page))
    await page.keyboard.type("12")
    await expectNoAxeViolations(page)
  })
}
