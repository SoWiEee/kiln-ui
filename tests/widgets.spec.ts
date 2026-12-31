// The small display widgets: stat, status, empty, skeleton, kbd, breadcrumb.
import { expect, test } from "@playwright/test"
import { css, expectNoAxeViolations, keyboardFocus, setTheme, tokenColor } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

test("a stat says which way it moved in words, without good or bad color", async ({ page }) => {
  const up = page.getByTestId("stat-up")
  const down = page.getByTestId("stat-down")
  await expect(up).toContainText("增加 12%")
  await expect(down).toContainText("減少 2 件")
  expect(await css(up.locator(".k-stat-delta"), "color")).toBe(await css(down.locator(".k-stat-delta"), "color"))
  expect(await css(up.locator(".k-stat-arrow"), "rotate")).toBe("-45deg")
  expect(await css(down.locator(".k-stat-arrow"), "rotate")).toBe("45deg")
})

test("status tones differ by shape as well as color", async ({ page }) => {
  const dot = (tone: string, prop: string) => css(page.getByTestId(`status-${tone}`), prop, "::before")
  expect(await dot("neutral", "background-color")).toBe("rgba(0, 0, 0, 0)")
  expect(await dot("active", "background-color")).toBe(await tokenColor(page, "--kiln-color-accent"))
  expect(await dot("active", "border-radius")).not.toBe(await dot("danger", "border-radius"))
})

test("an empty state offers its next step", async ({ page }) => {
  await expect(page.getByTestId("empty").getByRole("button", { name: "建立課程" })).toBeVisible()
  await expect(page.getByTestId("empty").locator(".k-empty-icon")).toHaveAttribute("aria-hidden", "true")
})

test("skeletons are still and hidden from assistive technology", async ({ page }) => {
  const shapes = page.getByTestId("skeleton").locator(".k-skeleton")
  await expect(shapes).toHaveCount(4)
  for (const shape of await shapes.all()) {
    await expect(shape).toHaveAttribute("aria-hidden", "true")
    expect(await css(shape, "animation-name")).toBe("none")
  }
})

test("keys are kbd elements in the mono face", async ({ page }) => {
  const kbd = page.getByTestId("kbd").locator("kbd.k-kbd")
  await expect(kbd).toHaveText(["Ctrl", "K", "Esc"])
  expect(await css(kbd.first(), "font-family")).toContain("mono")
})

test("the breadcrumb is a named nav whose last item is the current page", async ({ page }) => {
  const nav = page.getByRole("navigation", { name: "麵包屑導覽" })
  await expect(nav.getByRole("listitem")).toHaveCount(3)
  await expect(nav.getByRole("link")).toHaveText(["課程", "陶藝入門"])
  await expect(nav.locator("[aria-current=page]")).toHaveText("第 3 週：上釉")
  expect(await css(nav.getByRole("listitem").nth(1), "mask-image", "::before")).toContain("data:image/svg+xml")
})

test("breadcrumb links take keyboard focus visibly", async ({ page }) => {
  const link = page.getByRole("navigation", { name: "麵包屑導覽" }).getByRole("link", { name: "課程" })
  await keyboardFocus(link)
  expect(await css(link, "outline-style")).toBe("solid")
  await page.keyboard.press("Tab")
  await expect(page.getByRole("link", { name: "陶藝入門" })).toBeFocused()
})

for (const theme of ["light", "dark"] as const) {
  test(`the display widgets have no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await expectNoAxeViolations(page)
  })
}
