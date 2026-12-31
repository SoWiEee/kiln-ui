import { expect, test } from "@playwright/test"
import { checkPattern, css, keyboardFocus, settle } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

const trigger = (page: import("@playwright/test").Page) => page.getByTestId("collapsible").getByRole("button", { name: "課程介紹" })

test("click opens and closes it", async ({ page }) => {
  await expect(trigger(page)).toHaveAttribute("aria-expanded", "false")
  await trigger(page).click()
  await expect(page.getByText("八個單元，每週一個。每個單元")).toBeVisible()
  await trigger(page).click()
  await expect(trigger(page)).toHaveAttribute("aria-expanded", "false")
})

test("Enter and Space toggle it and keep focus; Tab moves into the open panel", async ({ page }) => {
  await keyboardFocus(trigger(page))
  await page.keyboard.press("Enter")
  await expect(trigger(page)).toHaveAttribute("aria-expanded", "true")
  await page.keyboard.press("Tab")
  await expect(page.getByTestId("collapsible-panel").getByRole("link", { name: "回到上方" })).toBeFocused()
  await keyboardFocus(trigger(page))
  await page.keyboard.press("Space")
  await expect(trigger(page)).toHaveAttribute("aria-expanded", "false")
  await expect(trigger(page)).toBeFocused()
})

test("the chevron turns when open, and the open panel is as tall as its content", async ({ page }) => {
  await trigger(page).click()
  await settle(page)
  expect(await css(trigger(page), "rotate", "::after")).toBe("180deg")
  const panel = page.getByTestId("collapsible-panel")
  const h = await panel.evaluate((el) => [el.getBoundingClientRect().height, el.scrollHeight])
  expect(Math.abs(h[0] - h[1])).toBeLessThan(1)
})

test("keyboard focus shows the Kiln focus ring", async ({ page }) => {
  await keyboardFocus(trigger(page))
  expect(await css(trigger(page), "outline-style")).toBe("solid")
})

test("meets the UI SDK disclosure pattern", async ({ page }) => {
  await checkPattern(page.getByTestId("collapsible"), "disclosure")
})
