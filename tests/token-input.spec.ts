import { expect, test } from "@playwright/test"
import { css, expectNoAxeViolations, keyboardFocus, setTheme, settle } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

const editor = (page: import("@playwright/test").Page) => page.getByTestId("token-editor")

async function mention(page: import("@playwright/test").Page) {
  await keyboardFocus(editor(page))
  await page.keyboard.type("請 @")
  await expect(page.getByTestId("mention-menu")).toBeVisible()
}

test("@ opens the mention list; Enter turns the highlighted person into a token", async ({ page }) => {
  await mention(page)
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("Enter")
  await expect(page.getByTestId("token")).toHaveCount(1)
  await expect(page.getByTestId("mention-menu")).toBeHidden()
})

test("Escape closes the list and keeps the typed text", async ({ page }) => {
  await mention(page)
  await page.keyboard.press("Escape")
  await expect(page.getByTestId("mention-menu")).toBeHidden()
  await expect(editor(page)).toContainText("請 @")
})

test("a token reads as its name and kind", async ({ page }) => {
  await mention(page)
  await page.keyboard.press("Enter")
  await expect(editor(page).locator("[data-slot=token-input-token-label]")).toHaveText(/同學/)
})

// The remove button is for pointers only (UI SDK hides it from assistive tech);
// keyboard users remove with Backspace.
test("a token's remove button takes it out; Backspace after a token removes it", async ({ page }) => {
  await mention(page)
  await page.keyboard.press("Enter")
  await page.getByTestId("token").first().locator(".k-token-remove").click()
  await expect(page.getByTestId("token")).toHaveCount(0)
  await mention(page)
  await page.keyboard.press("Enter")
  await page.keyboard.press("Backspace")
  await page.keyboard.press("Backspace")
  await expect(editor(page)).toBeFocused()
  await expect(page.getByTestId("token")).toHaveCount(0)
})

test("the box takes the focus ring while editing", async ({ page }) => {
  await keyboardFocus(editor(page))
  expect(await css(editor(page), "outline-style")).toBe("solid")
})

for (const theme of ["light", "dark"] as const) {
  test(`open mention list has no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await mention(page)
    await settle(page)
    await expectNoAxeViolations(page)
  })
}
