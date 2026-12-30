import { expect, test, type Page } from "@playwright/test"
import { checkPattern, expectNoAxeViolations, setTheme, settle } from "./helpers"

test.beforeEach(async ({ page }) => {
  await page.goto("/")
})

const input = (page: Page) => page.getByRole("combobox", { name: "城市" })
// Named, because the page holds other listboxes (Listbox, Command, Color Picker).
const listbox = (page: Page) => page.getByRole("listbox", { name: "城市" })
const option = (page: Page, name: string) => listbox(page).getByRole("option", { name })

test("is a combobox named by its label", async ({ page }) => {
  await expect(input(page)).toHaveAttribute("aria-autocomplete", "list")
})

test("typing filters the list and marks the match", async ({ page }) => {
  await input(page).fill("台")
  await expect(listbox(page)).toBeVisible()
  await expect(listbox(page).getByRole("option")).toHaveCount(3)
  await expect(option(page, "台南").locator("mark")).toHaveText("台")
})

test("text that matches nothing shows the empty message", async ({ page }) => {
  await input(page).fill("東京")
  await expect(page.getByText("找不到符合的城市")).toBeVisible()
})

test("ArrowDown opens, arrows move the highlight with focus kept in the input", async ({ page }) => {
  await input(page).focus()
  await page.keyboard.press("ArrowDown")
  await expect(listbox(page)).toBeVisible()
  await page.keyboard.press("ArrowDown")
  await expect(input(page)).toBeFocused()
  const active = await input(page).getAttribute("aria-activedescendant")
  expect(active).toBeTruthy()
  await expect(page.locator(`[id="${active}"]`)).toHaveAttribute("data-highlighted", "")
})

test("arrow keys skip the disabled item", async ({ page }) => {
  await input(page).fill("花")
  await page.keyboard.press("ArrowDown")
  const active = await input(page).getAttribute("aria-activedescendant")
  expect(active ? await page.locator(`[id="${active}"]`).textContent() : null).not.toBe("花蓮")
})

test("Enter chooses the highlighted item, fills the input and closes", async ({ page }) => {
  await input(page).fill("高")
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("Enter")
  await expect(input(page)).toHaveValue("高雄")
  await expect(listbox(page)).toBeHidden()
})

test("clicking an item chooses it and keeps focus in the input", async ({ page }) => {
  await page.getByTestId("combobox-trigger").click()
  await option(page, "宜蘭").click()
  await expect(input(page)).toHaveValue("宜蘭")
  await expect(input(page)).toBeFocused()
})

test("Escape closes the list and keeps focus in the input", async ({ page }) => {
  await input(page).fill("台")
  await page.keyboard.press("Escape")
  await expect(listbox(page)).toBeHidden()
  await expect(input(page)).toBeFocused()
})

test("Tab closes the list and moves on", async ({ page }) => {
  await input(page).fill("台")
  await page.keyboard.press("Tab")
  await expect(listbox(page)).toBeHidden()
  await expect(input(page)).not.toBeFocused()
})

test("clear empties the input and the value", async ({ page }) => {
  await page.getByTestId("combobox-trigger").click()
  await option(page, "台北").click()
  await page.getByRole("button", { name: "清除城市" }).click()
  await expect(input(page)).toHaveValue("")
  await page.getByRole("button", { name: "送出城市" }).click()
  await expect(page.getByTestId("combobox-submitted")).toHaveText("送出的城市：無")
})

test("the form submits the chosen value", async ({ page }) => {
  await input(page).fill("台中")
  await page.keyboard.press("ArrowDown")
  await page.keyboard.press("Enter")
  await page.getByRole("button", { name: "送出城市" }).click()
  await expect(page.getByTestId("combobox-submitted")).toHaveText("送出的城市：taichung")
})

test("the trigger and clear draw Kiln icons, not text", async ({ page }) => {
  const mask = await page.getByTestId("combobox-trigger").evaluate((el) => getComputedStyle(el, "::before").maskImage)
  expect(mask).toContain("data:image/svg+xml")
  await expect(page.getByTestId("combobox-trigger")).toHaveText("")
})

test("meets the UI SDK combobox pattern", async ({ page }) => {
  await input(page).fill("台")
  await settle(page)
  await checkPattern(input(page), "combobox")
})

for (const theme of ["light", "dark"] as const) {
  test(`open combobox has no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await input(page).fill("台")
    await page.keyboard.press("ArrowDown")
    await settle(page)
    await expectNoAxeViolations(page)
  })
}
