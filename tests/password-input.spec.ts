import { expect, test } from "@playwright/test"
import { css, keyboardFocus, settle } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

const field = (page: import("@playwright/test").Page) => page.getByLabel("密碼", { exact: true })
const toggle = (page: import("@playwright/test").Page) => page.getByRole("button", { name: "顯示密碼" })

test("the field is a password field; the toggle shows and hides it", async ({ page }) => {
  await field(page).fill("kiln-2026")
  await expect(field(page)).toHaveAttribute("type", "password")
  await toggle(page).click()
  await expect(field(page)).toHaveAttribute("type", "text")
  await expect(toggle(page)).toHaveAttribute("aria-pressed", "true")
  await toggle(page).click()
  await expect(field(page)).toHaveAttribute("type", "password")
})

test("Tab moves from the field to the toggle; Space and Enter on it keep focus", async ({ page }) => {
  await keyboardFocus(field(page))
  await page.keyboard.press("Tab")
  await expect(toggle(page)).toBeFocused()
  await page.keyboard.press("Space")
  await expect(field(page)).toHaveAttribute("type", "text")
  await page.keyboard.press("Enter")
  await expect(field(page)).toHaveAttribute("type", "password")
  await expect(toggle(page)).toBeFocused()
})

test("the toggle turns Kiln's eye into eye-off with a short blur", async ({ page }, testInfo) => {
  const eye = (pseudo: "::before" | "::after") => css(toggle(page), "opacity", pseudo)
  expect(await css(toggle(page), "mask-image", "::before")).toContain("data:image/svg+xml")
  expect(await css(toggle(page), "mask-image", "::after")).toContain("data:image/svg+xml")
  expect([await eye("::before"), await eye("::after")]).toEqual(["1", "0"])
  await toggle(page).click()
  if (!testInfo.project.name.includes("reduced-motion")) {
    // Mid-swap the outgoing eye is blurred.
    expect(await css(toggle(page), "filter", "::before")).toMatch(/blur\(/)
  }
  await page.mouse.move(0, 0)
  await settle(page)
  expect([await eye("::before"), await eye("::after")]).toEqual(["0", "1"])
})

test("the Caps Lock note stays hidden until Caps Lock is on", async ({ page }) => {
  await expect(page.getByText("大寫鎖定已開啟")).toBeHidden()
})

test("keyboard focus rings the whole field", async ({ page }) => {
  await keyboardFocus(field(page))
  expect(await css(page.getByTestId("password"), "outline-style")).toBe("solid")
})
