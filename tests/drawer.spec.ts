import { expect, test, type Page } from "@playwright/test"
import { checkPattern, expectNoAxeViolations, setTheme, settle, focusInside } from "./helpers"

test.beforeEach(async ({ page }) => {
  await page.goto("/")
})

const trigger = (page: Page) => page.getByTestId("drawer-trigger")
const drawer = (page: Page) => page.getByRole("dialog", { name: "篩選課程" })

// The sheet's motion is JavaScript, not a CSS transition: wait for it to rest.
async function rest(page: Page, locator: ReturnType<Page["getByTestId"]>) {
  let last = ""
  for (let i = 0; i < 40; i++) {
    const box = JSON.stringify(await locator.boundingBox())
    if (box === last) return
    last = box
    await page.waitForTimeout(100)
  }
}

test("the trigger opens a modal dialog and focus moves in", async ({ page }) => {
  await expect(trigger(page)).toHaveAttribute("aria-haspopup", "dialog")
  await trigger(page).click()
  await expect(drawer(page)).toBeVisible()
  await expect(drawer(page)).toHaveAttribute("aria-modal", "true")
  await expect(drawer(page)).toHaveAccessibleDescription("選好條件後按套用。")
  await expect(page.locator(":focus")).toBeAttached()
  expect(await drawer(page).evaluate((el) => el.contains(document.activeElement))).toBe(true)
})

test("Tab stays inside the drawer", async ({ page }) => {
  await trigger(page).click()
  for (let i = 0; i < 5; i++) {
    await page.keyboard.press("Tab")
    expect(await drawer(page).evaluate((el) => el.contains(document.activeElement))).toBe(true)
  }
})

test("Escape closes it and returns focus to the trigger", async ({ page }) => {
  await trigger(page).click()
  await expect(drawer(page)).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(drawer(page)).toBeHidden()
  await expect(trigger(page)).toBeFocused()
})

test("pressing the backdrop closes it", async ({ page }) => {
  await trigger(page).click()
  await rest(page, page.getByTestId("drawer"))
  await page.mouse.click(5, 5)
  await expect(drawer(page)).toBeHidden()
})

test("a Close part closes it", async ({ page }) => {
  await trigger(page).click()
  await drawer(page).getByRole("button", { name: "套用" }).click()
  await expect(drawer(page)).toBeHidden()
  await expect(trigger(page)).toBeFocused()
})

test("the bottom sheet rests against the bottom edge, centered", async ({ page }) => {
  await trigger(page).click()
  await rest(page, page.getByTestId("drawer"))
  const box = (await page.getByTestId("drawer").boundingBox())!
  const vp = page.viewportSize()!
  expect(Math.abs(box.y + box.height - vp.height)).toBeLessThan(2)
  expect(Math.abs(box.x + box.width / 2 - vp.width / 2)).toBeLessThan(2)
})

test("side=right rests against the right edge, full height", async ({ page }) => {
  await page.getByTestId("side-drawer-trigger").click()
  const sheet = page.getByTestId("side-drawer")
  await rest(page, sheet)
  const box = (await sheet.boundingBox())!
  const vp = page.viewportSize()!
  expect(Math.abs(box.x + box.width - vp.width)).toBeLessThan(2)
  expect(Math.abs(box.height - vp.height)).toBeLessThan(2)
})

test("the handle is a keyboard control with a name", async ({ page }) => {
  await trigger(page).click()
  await expect(drawer(page).getByRole("button", { name: "調整面板高度" })).toBeVisible()
})

test("KDrawer hands Kiln's gentle spring to UI SDK", async ({ page }) => {
  const physics = await page.evaluate(() => {
    const s = getComputedStyle(document.documentElement)
    return [s.getPropertyValue("--kiln-spring-gentle-response").trim(), s.getPropertyValue("--kiln-spring-gentle-damping-ratio").trim()]
  })
  expect(Number(physics[0])).toBeGreaterThan(0.3)
  expect(Number(physics[1])).toBeGreaterThan(0.9)
})

test("meets the UI SDK dialog pattern", async ({ page }) => {
  await trigger(page).click()
  await rest(page, page.getByTestId("drawer"))
  await focusInside(drawer(page))
  await checkPattern(drawer(page), "dialog")
})

for (const theme of ["light", "dark"] as const) {
  test(`open drawer has no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await trigger(page).click()
    await rest(page, page.getByTestId("drawer"))
    await settle(page)
    await expectNoAxeViolations(page)
  })
}
