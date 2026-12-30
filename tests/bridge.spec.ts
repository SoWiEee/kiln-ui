import { expect, test } from "@playwright/test"
import { expectNoAxeViolations, setTheme, settle } from "./helpers"

test.beforeEach(async ({ page }) => {
  await page.goto("/")
})

const color = (page: import("@playwright/test").Page, token: string) =>
  page.evaluate((t) => {
    const probe = document.createElement("div")
    probe.style.color = `var(${t})`
    document.body.append(probe)
    const c = getComputedStyle(probe).color
    probe.remove()
    return c
  }, token)

for (const theme of ["light", "dark"] as const) {
  test(`an unwrapped UI SDK slider takes Kiln's accent in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    const fill = await page.getByTestId("slider-indicator").evaluate((el) => getComputedStyle(el).backgroundColor)
    expect(fill).toBe(await color(page, "--kiln-color-accent"))
  })
}

test("the unwrapped slider still works with the keyboard", async ({ page }) => {
  const thumb = page.getByRole("slider", { name: "每日練習分鐘數" })
  await thumb.focus()
  await page.keyboard.press("ArrowRight")
  // UI SDK's thumb is a native range input: the value is its value, not aria-valuenow.
  await expect(thumb).toHaveValue("41")
})

test("UI SDK's web.css leaves Kiln parts alone", async ({ page }) => {
  // web.css gives a select trigger's ::after its own chevron mask and paints
  // disabled controls at half opacity. Neither may reach a Kiln part.
  const trigger = page.getByRole("combobox", { name: "角色" })
  const after = await trigger.evaluate((el) => getComputedStyle(el, "::after").maskImage)
  expect(after).toContain("stroke-width='1.75'")
  const disabled = page.getByRole("button", { name: "停用" })
  expect(await disabled.evaluate((el) => getComputedStyle(el).opacity)).toBe("1")
})

for (const theme of ["light", "dark"] as const) {
  test(`unwrapped components have no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await settle(page)
    await expectNoAxeViolations(page)
  })
}
