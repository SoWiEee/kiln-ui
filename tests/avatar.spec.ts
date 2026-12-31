import { expect, test } from "@playwright/test"
import { css } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

test("a failed image leaves the fallback showing", async ({ page }) => {
  const fallback = page.getByTestId("avatar-fallback")
  await expect(fallback).toBeVisible()
  await expect(fallback).toHaveText("怡君")
  await expect(page.getByTestId("avatars").locator(".k-avatar").nth(1)).toHaveAttribute("data-loading-status", "error")
})

test("sizes come from data-size and the avatar is a circle", async ({ page }) => {
  const sizes = await page.getByTestId("avatars").locator(".k-avatar").evaluateAll((els) => els.map((e) => e.getBoundingClientRect().width))
  expect(sizes).toEqual([32, 40, 56])
  expect(await css(page.getByTestId("avatars").locator(".k-avatar").first(), "border-radius")).toBe("50%")
})
