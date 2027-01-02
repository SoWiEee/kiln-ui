// The design system's paper parts: Section and Sheet, Point Header, Speech Card.
import { expect, test } from "@playwright/test"
import { css, expectNoAxeViolations, setTheme } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

test("each tone colours its ground and keeps sheets light", async ({ page }) => {
  const moss = page.getByTestId("section-moss")
  const cocoa = page.getByTestId("section-cocoa")
  expect(await css(moss, "background-color")).not.toBe(await css(cocoa, "background-color"))
  expect(await css(moss, "background-image")).toContain("data:image/webp")
  for (const theme of ["light", "dark"] as const) {
    await setTheme(page, theme)
    expect(await css(cocoa.locator(".k-sheet"), "color")).toBe("rgb(54, 39, 30)")
  }
})

test("the torn edge turns on once the filter is in the page", async ({ page }) => {
  await expect(page.locator("#kiln-filters")).toHaveCount(1)
  expect(await css(page.getByTestId("section-moss").locator(".k-sheet"), "filter", "::before")).toContain("kiln-edge")
})

test("a point header is one heading; its disc is decoration", async ({ page }) => {
  const box = page.getByTestId("point-header")
  await expect(box.getByRole("heading", { level: 3, name: "六個閱讀練習" })).toBeVisible()
  await expect(box.locator(".k-point-disc")).toHaveAttribute("aria-hidden", "true")
})

test("speech cards show the situation before its name", async ({ page }) => {
  const card = page.getByTestId("speech-card").locator(".k-say").first()
  const quote = (await card.locator(".k-say-quote").boundingBox())!
  const name = (await card.getByRole("heading", { name: "圖表優先" }).boundingBox())!
  expect(quote.y).toBeLessThan(name.y)
})

test("on a narrow screen the point header stays inside its frame", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  const frame = (await page.locator("#point-header .doc-preview").boundingBox())!
  const head = (await page.getByTestId("point-header").locator(".k-point").boundingBox())!
  expect(head.x + head.width).toBeLessThanOrEqual(frame.x + frame.width)
})

for (const theme of ["light", "dark"] as const) {
  test(`the paper parts have no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await expectNoAxeViolations(page)
  })
}
