import { expect, test } from "@playwright/test"

test.beforeEach(async ({ page }) => page.goto("/"))

test("is announced with its orientation and can't be focused", async ({ page }) => {
  const line = page.getByTestId("separator")
  await expect(line).toHaveRole("separator")
  const vertical = page.getByTestId("separator-vertical")
  await expect(vertical).toHaveAttribute("aria-orientation", "vertical")
  await expect(line).not.toHaveAttribute("tabindex")
})

test("draws a 1px hairline either way", async ({ page }) => {
  expect((await page.getByTestId("separator").boundingBox())!.height).toBe(1)
  expect((await page.getByTestId("separator-vertical").boundingBox())!.width).toBe(1)
})
