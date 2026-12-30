import { expect, test } from "@playwright/test"
import { css, keyboardFocus, tokenColor } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

const list = (page: import("@playwright/test").Page) => page.getByRole("list", { name: "課程進度" })

test("events are a named list; the current one says so", async ({ page }) => {
  await expect(list(page).getByRole("listitem")).toHaveCount(3)
  await expect(list(page).getByRole("listitem").nth(1)).toHaveAttribute("aria-current", "step")
})

test("Tab lands on the current event, arrows move between events, Home and End reach the ends", async ({ page }) => {
  const items = list(page).getByRole("listitem")
  await keyboardFocus(items.nth(1))
  await page.keyboard.press("ArrowDown")
  await expect(items.nth(2)).toBeFocused()
  await page.keyboard.press("Home")
  await expect(items.nth(0)).toBeFocused()
  await page.keyboard.press("End")
  await expect(items.nth(2)).toBeFocused()
})

test("markers say their status: done filled with the accent, upcoming hollow", async ({ page }) => {
  const markers = page.getByTestId("timeline").locator(".k-timeline-marker")
  const accent = await tokenColor(page, "--kiln-color-accent")
  expect(await css(markers.nth(0), "background-color")).toBe(accent)
  expect(await css(markers.nth(2), "background-color")).not.toBe(accent)
  await expect(markers.first()).toHaveAttribute("aria-hidden", "true")
})

test("the last event has no connector after it", async ({ page }) => {
  expect(await css(page.getByTestId("timeline").locator(".k-timeline-connector").last(), "display")).toBe("none")
})

test("keyboard focus shows the Kiln focus ring", async ({ page }) => {
  const current = list(page).getByRole("listitem").nth(1)
  await keyboardFocus(current)
  expect(await css(current, "outline-style")).toBe("solid")
})
