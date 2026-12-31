import { expect, test } from "@playwright/test"
import { css, keyboardFocus, setTheme, tokenColor } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

const rating = (page: import("@playwright/test").Page) => page.getByTestId("rating")

test("the default score fills stars up to it, the half star half", async ({ page }) => {
  const stars = rating(page).locator(".k-rating-item")
  await expect(stars).toHaveCount(5)
  const fills = await stars.evaluateAll((els) => els.map((e) => getComputedStyle(e).getPropertyValue("--rating-fill").trim()))
  expect(fills).toEqual(["1", "1", "1", "0.5", "0"])
})

test("each half star is a radio named in words", async ({ page }) => {
  await expect(rating(page).getByRole("radio", { name: "2 顆星", exact: true })).toHaveCount(1)
})

test("arrow keys change the score by a half star and stop at the ends", async ({ page }) => {
  await keyboardFocus(rating(page).getByRole("radio", { checked: true }))
  await page.keyboard.press("ArrowRight")
  await expect(page.getByTestId("rating-value")).toHaveText("4")
  for (let i = 0; i < 4; i++) await page.keyboard.press("ArrowRight")
  await expect(page.getByTestId("rating-value")).toHaveText("5")
})

test("a click checks a star", async ({ page }) => {
  const star = rating(page).locator(".k-rating-item").nth(1)
  await star.scrollIntoViewIfNeeded()
  const box = (await star.boundingBox())!
  await page.mouse.click(box.x + box.width * 0.75, box.y + box.height / 2)
  await expect(page.getByTestId("rating-value")).toHaveText("2")
})

test("filled stars use the accent", async ({ page }) => {
  for (const theme of ["light", "dark"] as const) {
    await setTheme(page, theme)
    const bg = await css(rating(page).locator(".k-rating-item").first(), "background-image", "::before")
    expect(bg).toContain(await tokenColor(page, "--kiln-color-accent"))
  }
})

test("read-only is one image named by its score", async ({ page }) => {
  await expect(page.getByRole("img", { name: "平均 4.2 顆星" })).toBeVisible()
  // Nothing inside can take focus: every star is inert.
  const reachable = await page.getByTestId("rating-readonly").evaluate((el) =>
    [...el.querySelectorAll("button, input")].filter((c) => !c.closest("[inert]") && (c as HTMLElement).tabIndex >= 0).length,
  )
  expect(reachable).toBe(0)
})

test("keyboard focus shows the Kiln focus ring around the stars", async ({ page }) => {
  await keyboardFocus(rating(page).getByRole("radio", { checked: true }))
  expect(await css(rating(page), "outline-style")).toBe("solid")
})
