import { expect, test } from "@playwright/test"
import { expectNoAxeViolations, setTheme } from "./helpers"

test.beforeEach(async ({ page }) => {
  await page.goto("/")
})

const css = (loc: import("@playwright/test").Locator, prop: string, pseudo?: string) =>
  loc.evaluate((el, [p, ps]) => getComputedStyle(el, ps || null).getPropertyValue(p as string), [prop, pseudo])

test.describe("Prose", () => {
  test("headings are serif and sections open with a 2px rule", async ({ page }) => {
    const h2 = page.getByTestId("prose").getByRole("heading", { level: 2, name: "為什麼我們會內耗" })
    expect(await css(h2, "font-family")).toContain("Noto Serif TC")
    expect(await css(h2, "border-top-width")).toBe("2px")
  })

  test("a Kiln card inside keeps its own styles", async ({ page }) => {
    const title = page.getByTestId("prose-card").getByRole("heading", { level: 3 })
    const plainH3 = page.getByTestId("prose").getByRole("heading", { level: 3, name: "三個來源" })
    expect(await css(title, "font-size")).toBe("22px")
    expect(await css(title, "margin-top")).toBe("0px")
    expect(await css(plainH3, "margin-top")).not.toBe("0px")
  })

  test("blocks are spaced by the column gap, not margins", async ({ page }) => {
    const p = page.getByTestId("prose").locator("> p").first()
    expect(await css(p, "margin-top")).toBe("0px")
    expect(await css(page.getByTestId("prose"), "row-gap")).toBe("16px")
  })

  test("table digits keep one width", async ({ page }) => {
    expect(await css(page.getByTestId("prose-table"), "font-variant-numeric")).toBe("tabular-nums")
  })

  test("links show the Kiln focus ring", async ({ page }) => {
    const link = page.getByTestId("prose").getByRole("link", { name: "練習" })
    await link.focus()
    await page.keyboard.press("Shift+Tab")
    await page.keyboard.press("Tab")
    expect(await css(link, "outline-style")).toBe("solid")
  })
})

test.describe("Callout", () => {
  test("is a note whose type is in words", async ({ page }) => {
    await expect(page.getByTestId("callout-warning")).toHaveRole("note")
    await expect(page.getByTestId("callout-warning")).toContainText("注意")
  })

  test("only danger takes a color, and keeps its title", async ({ page }) => {
    const danger = page.getByTestId("callout-danger").locator(".k-callout-title")
    const warning = page.getByTestId("callout-warning").locator(".k-callout-title")
    await expect(danger).toHaveText("不要這樣做")
    expect(await css(danger, "color")).not.toBe(await css(warning, "color"))
  })

  test("text passed straight in flows as one paragraph", async ({ page }) => {
    const body = page.getByTestId("callout-danger").locator(".k-callout-body")
    const kbd = body.locator("kbd")
    const height = (await kbd.boundingBox())!.height
    expect(height).toBeLessThan(40)
  })
})

test.describe("Card and Badge", () => {
  test("a deckle card injects the filter once and keeps its text unfiltered", async ({ page }) => {
    await expect(page.locator("#kiln-filters")).toHaveCount(1)
    const card = page.getByTestId("card-deckle")
    expect(await css(card, "filter", "::before")).toContain("kiln-deckle")
    expect(await css(card, "filter")).toBe("none")
  })

  test("badges keep digits one width", async ({ page }) => {
    expect(await css(page.getByTestId("card").getByText("12 人"), "font-variant-numeric")).toBe("tabular-nums")
  })
})

test.describe("Icon", () => {
  test("decorative icons are hidden; a labelled one is an image", async ({ page }) => {
    const icons = page.getByTestId("icons").locator(".k-icon")
    await expect(icons.first()).toHaveAttribute("aria-hidden", "true")
    await expect(page.getByRole("img", { name: "深色模式" })).toBeVisible()
  })

  test("icons are Kiln-weight Keyline drawings", async ({ page }) => {
    const v = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--kiln-icon-check"))
    expect(v).toContain("stroke-width='1.75'")
  })
})

test.describe("Paper grain", () => {
  test("shows in the light theme and is gone in the dark theme", async ({ page }) => {
    const grain = page.locator(".k-grain").first()
    expect(await css(grain, "background-color", "::before")).not.toBe("rgba(0, 0, 0, 0)")
    await setTheme(page, "dark")
    expect(await css(grain, "background-color", "::before")).toBe("rgba(0, 0, 0, 0)")
  })
})

for (const theme of ["light", "dark"] as const) {
  test(`content has no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await expectNoAxeViolations(page)
  })
}
