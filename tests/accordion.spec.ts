import { expect, test, type Page } from "@playwright/test"
import { checkPattern, expectNoAxeViolations, setTheme, settle } from "./helpers"

test.beforeEach(async ({ page }) => {
  await page.goto("/")
})

const trigger = (page: Page, name: string) => page.getByTestId("accordion").getByRole("button", { name })

test("each trigger is a button inside a heading", async ({ page }) => {
  await expect(page.getByTestId("accordion").getByRole("heading", { level: 3, name: "適合誰？" })).toBeVisible()
})

test("clicking a trigger opens and closes its panel", async ({ page }) => {
  await trigger(page, "適合誰？").click()
  await expect(trigger(page, "適合誰？")).toHaveAttribute("aria-expanded", "true")
  await expect(page.getByText("常覺得累、卻說不出為什麼的人。")).toBeVisible()
  await trigger(page, "適合誰？").click()
  await expect(trigger(page, "適合誰？")).toHaveAttribute("aria-expanded", "false")
  await expect(page.getByText("常覺得累、卻說不出為什麼的人。")).toBeHidden()
})

for (const key of ["Enter", "Space"] as const) {
  test(`${key} toggles the focused trigger`, async ({ page }) => {
    await trigger(page, "要花多少時間？").focus()
    await page.keyboard.press(key)
    await expect(trigger(page, "要花多少時間？")).toHaveAttribute("aria-expanded", "true")
    await page.keyboard.press(key)
    await expect(trigger(page, "要花多少時間？")).toHaveAttribute("aria-expanded", "false")
  })
}

test("Tab moves between triggers", async ({ page }) => {
  await trigger(page, "適合誰？").focus()
  await page.keyboard.press("Tab")
  await expect(trigger(page, "要花多少時間？")).toBeFocused()
})

test("a disabled item does not open", async ({ page }) => {
  const t = trigger(page, "可以退費嗎？（整理中）")
  await t.click({ force: true })
  await expect(t).toHaveAttribute("aria-expanded", "false")
})

test("the open panel is as tall as its content once settled", async ({ page }) => {
  await trigger(page, "適合誰？").click()
  await settle(page)
  const panel = page.getByText("常覺得累、卻說不出為什麼的人。").locator("..")
  const [outer, inner] = await panel.evaluate((el) => [el.getBoundingClientRect().height, el.firstElementChild!.getBoundingClientRect().height])
  expect(Math.abs(outer - inner)).toBeLessThan(1)
})

test("keyboard focus on a trigger shows the Kiln focus ring", async ({ page }) => {
  await trigger(page, "適合誰？").focus()
  await page.keyboard.press("Tab")
  const outline = await trigger(page, "要花多少時間？").evaluate((el) => getComputedStyle(el).outlineStyle)
  expect(outline).toBe("solid")
})

test("meets the UI SDK accordion pattern", async ({ page }) => {
  await checkPattern(page.getByTestId("accordion"), "accordion")
})

for (const theme of ["light", "dark"] as const) {
  test(`open accordion has no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await trigger(page, "適合誰？").click()
    await settle(page)
    await expectNoAxeViolations(page)
  })
}
