import { expect, test } from "@playwright/test"
import { css, expectNoAxeViolations, keyboardFocus, setTheme, settle, tokenColor } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

const region = (page: import("@playwright/test").Page) => page.getByRole("region", { name: "精選作品" })
const dot = (page: import("@playwright/test").Page, name: string) => region(page).getByRole("tab", { name })

test("next and previous change the slide; previous is disabled on the first", async ({ page }) => {
  await expect(page.getByTestId("carousel-prev")).toBeDisabled()
  await page.getByTestId("carousel-next").click()
  await expect(dot(page, "作品二：陶盤")).toHaveAttribute("aria-selected", "true")
  await page.getByTestId("carousel-prev").click()
  await expect(dot(page, "作品一：茶器")).toHaveAttribute("aria-selected", "true")
})

test("indicators are tabs: arrows move between them and pick a slide", async ({ page }) => {
  await keyboardFocus(dot(page, "作品一：茶器"))
  await page.keyboard.press("ArrowRight")
  await expect(dot(page, "作品二：陶盤")).toBeFocused()
  await expect(dot(page, "作品二：陶盤")).toHaveAttribute("aria-selected", "true")
  await page.keyboard.press("End")
  await expect(dot(page, "作品三：花器")).toHaveAttribute("aria-selected", "true")
})

test("the current dot is filled with the accent and the same size as the others", async ({ page }) => {
  const on = dot(page, "作品一：茶器")
  const off = dot(page, "作品二：陶盤")
  await settle(page)
  expect(await css(on, "background-color")).toBe(await tokenColor(page, "--kiln-color-accent"))
  expect((await on.boundingBox())!.width).toBe((await off.boundingBox())!.width)
})

test("arrows point sideways and slides line up with the viewport", async ({ page }) => {
  expect(await css(page.getByTestId("carousel-next"), "rotate", "::before")).toBe("none")
  await page.getByTestId("carousel-next").click()
  await settle(page)
  const vp = (await page.getByTestId("carousel").locator(".k-carousel-viewport").boundingBox())!
  const slide = (await page.getByText("作品二：陶盤", { exact: true }).boundingBox())!
  expect(Math.abs(slide.x - vp.x)).toBeLessThan(2)
})

test("keyboard focus shows the Kiln focus ring", async ({ page }) => {
  await keyboardFocus(page.getByTestId("carousel-next"))
  expect(await css(page.getByTestId("carousel-next"), "outline-style")).toBe("solid")
})

for (const theme of ["light", "dark"] as const) {
  test(`has no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await expectNoAxeViolations(page)
  })
}
