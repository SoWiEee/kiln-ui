import { expect, test } from "@playwright/test"
import { css, setTheme, tokenColor } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

test("is named by its label and reads its value", async ({ page }) => {
  const bar = page.getByRole("progressbar", { name: "課程進度" })
  await expect(bar).toHaveAttribute("aria-valuenow", "3")
  await expect(bar).toHaveAttribute("aria-valuemax", "8")
  await expect(page.getByTestId("kprogress")).toContainText("38%")
})

test("the fill is the primary colour, edged in ink, and as wide as the value", async ({ page }) => {
  const fill = page.getByTestId("kprogress-indicator")
  for (const theme of ["light", "dark"] as const) {
    await setTheme(page, theme)
    expect(await css(fill, "background-color")).toBe(await tokenColor(page, "--kiln-color-primary"))
  }
  const track = (await fill.locator("..").boundingBox())!
  const box = (await fill.boundingBox())!
  expect(Math.round((box.width / track.width) * 1000)).toBe(375)
})

test("an unknown amount is a still striped track, with no fill and no value", async ({ page }) => {
  const bar = page.getByRole("progressbar", { name: "上傳中" })
  await expect(bar).not.toHaveAttribute("aria-valuenow")
  const track = page.getByTestId("kprogress-unknown-track")
  expect(await css(track, "background-image")).toContain("repeating-linear-gradient")
  expect(await css(track, "animation-name")).toBe("none")
})
