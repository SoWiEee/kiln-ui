import { expect, test } from "@playwright/test"
import { css, tokenColor } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

test("is a meter named by its label, with its value", async ({ page }) => {
  const meter = page.getByRole("meter", { name: "儲存空間" })
  await expect(meter).toHaveAttribute("aria-valuenow", "72")
  await expect(page.getByTestId("meter")).toContainText("72%")
})

test("the fill is the primary colour, edged in ink, and 72% of the track", async ({ page }) => {
  const fill = page.getByTestId("meter-indicator")
  expect(await css(fill, "background-color")).toBe(await tokenColor(page, "--kiln-color-primary"))
  expect(await css(fill, "box-shadow")).toContain("inset")
  const track = (await fill.locator("..").boundingBox())!
  expect(Math.round(((await fill.boundingBox())!.width / track.width) * 100)).toBe(72)
})
