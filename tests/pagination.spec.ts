import { expect, test } from "@playwright/test"
import { css, expectNoAxeViolations, keyboardFocus, setTheme, tokenColor } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

const nav = (page: import("@playwright/test").Page) => page.getByRole("navigation", { name: "文章分頁" })

test("the current page is marked and filled with the accent", async ({ page }) => {
  const current = nav(page).locator("[aria-current='page']")
  await expect(current).toHaveText("3")
  expect(await css(current, "background-color")).toBe(await tokenColor(page, "--kiln-color-accent"))
  expect(await css(current, "color")).toBe(await tokenColor(page, "--kiln-color-on-accent"))
})

test("a click on a page, next and previous moves the page", async ({ page }) => {
  await nav(page).getByRole("button", { name: /^4/ }).first().click()
  await expect(page.getByTestId("page")).toHaveText("第 4 頁")
  await nav(page).getByRole("button", { name: "下一頁" }).click()
  await expect(page.getByTestId("page")).toHaveText("第 5 頁")
  await nav(page).getByRole("button", { name: "上一頁" }).click()
  await expect(page.getByTestId("page")).toHaveText("第 4 頁")
})

test("Enter on a focused page link goes there; previous is disabled on page 1", async ({ page }) => {
  const one = nav(page).getByRole("button", { name: /^1/ }).first()
  await keyboardFocus(one)
  await page.keyboard.press("Enter")
  await expect(page.getByTestId("page")).toHaveText("第 1 頁")
  await expect(nav(page).getByRole("button", { name: "上一頁" })).toBeDisabled()
})

test("long ranges collapse with an ellipsis hidden from assistive tech", async ({ page }) => {
  const dots = page.getByTestId("pagination").locator(".k-pagination-ellipsis").first()
  await expect(dots).toBeVisible()
  await expect(dots).toHaveAttribute("aria-hidden", "true")
})

test("keyboard focus shows the Kiln focus ring", async ({ page }) => {
  const next = nav(page).getByRole("button", { name: "下一頁" })
  await keyboardFocus(next)
  expect(await css(next, "outline-style")).toBe("solid")
})

for (const theme of ["light", "dark"] as const) {
  test(`has no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await expectNoAxeViolations(page)
  })
}
