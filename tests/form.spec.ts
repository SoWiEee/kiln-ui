import { expect, type Page, test } from "@playwright/test"
import { checkPattern, expectNoAxeViolations, setTheme, settle } from "./helpers"

test.beforeEach(async ({ page }) => {
  await page.goto("/")
})

const email = (page: Page) => page.getByRole("textbox", { name: "電子郵件" })
const terms = (page: Page) => page.getByRole("checkbox", { name: "我同意服務條款" })
const notify = (page: Page) => page.getByRole("switch", { name: "接收電子報" })
const plans = (page: Page) => page.getByRole("radiogroup", { name: "方案" })
const plan = (page: Page, name: string) => page.getByRole("radio", { name })
const submit = (page: Page) => page.getByTestId("form-submit")

test.describe("Input and Textarea", () => {
  test("are named by their field labels and take typing", async ({ page }) => {
    await email(page).fill("hi@example.com")
    await expect(email(page)).toHaveValue("hi@example.com")
    const note = page.getByRole("textbox", { name: "備註" })
    await note.fill("第一行\n第二行")
    await expect(note).toHaveValue("第一行\n第二行")
  })

  test("textarea is described by its field description", async ({ page }) => {
    await expect(page.getByRole("textbox", { name: "備註" })).toHaveAccessibleDescription("最多 500 字")
  })

  test("submitting empty marks the input invalid with words", async ({ page }) => {
    await submit(page).click()
    await expect(email(page)).toHaveAttribute("aria-invalid", "true")
    await expect(page.getByText("請填寫電子郵件")).toBeVisible()
    await expect(page.getByTestId("form-result")).toHaveText("尚未送出")
  })

  test("a malformed email shows the type error", async ({ page }) => {
    await email(page).fill("not-an-email")
    await submit(page).click()
    await expect(page.getByText("格式像 name@example.com")).toBeVisible()
  })

  test("the clear button appears with text and empties the input", async ({ page }) => {
    const search = page.getByRole("textbox", { name: "搜尋" })
    const clear = page.getByRole("button", { name: "清除搜尋" })
    await expect(clear).toBeHidden()
    await search.fill("陶土")
    await expect(clear).toBeVisible()
    await clear.click()
    await expect(search).toHaveValue("")
    await expect(search).toBeFocused()
  })

  test("keyboard focus shows the Kiln focus ring", async ({ page }) => {
    await email(page).focus()
    const outline = await email(page).evaluate((el) => getComputedStyle(el).outlineStyle)
    expect(outline).toBe("solid")
  })
})

test.describe("Checkbox", () => {
  test("Space checks and unchecks it", async ({ page }) => {
    await terms(page).focus()
    await page.keyboard.press("Space")
    await expect(terms(page)).toBeChecked()
    await page.keyboard.press("Space")
    await expect(terms(page)).not.toBeChecked()
  })

  test("clicking its label text toggles it", async ({ page }) => {
    await page.getByText("我同意服務條款").click()
    await expect(terms(page)).toBeChecked()
  })

  test("Enter submits the form and never toggles it", async ({ page }) => {
    await terms(page).focus()
    await page.keyboard.press("Enter")
    await expect(terms(page)).not.toBeChecked()
    await expect(page.getByText("請先同意服務條款")).toBeVisible()
  })

  test("meets the UI SDK checkbox pattern", async ({ page }) => {
    await checkPattern(terms(page), "checkbox")
  })

  // The check draws like a pen: the short leg first, then the long one. Read the
  // clip at fixed points of the paused transition: inset(top right ...) where
  // top hides the long leg and right hides the short one.
  test("checking draws the check, short leg first", async ({ page }, testInfo) => {
    await terms(page).click()
    const indicator = terms(page).locator("[data-slot=checkbox-indicator]")
    if (testInfo.project.name.includes("reduced-motion")) {
      expect(await indicator.evaluate((el) => el.getAnimations().length)).toBe(0)
      expect(await indicator.evaluate((el) => getComputedStyle(el).clipPath)).toBe("inset(0% 0% 0px 0px)")
      return
    }
    const clipAt = (fraction: number) =>
      indicator.evaluate((el, f) => {
        const draw = el.getAnimations().find((a) => (a as CSSTransition).transitionProperty === "--k-check-draw")!
        draw.pause()
        draw.currentTime = Number(draw.effect!.getComputedTiming().duration) * f
        return getComputedStyle(el).clipPath
      }, fraction)
    const early = await clipAt(0.1)
    expect(early).toMatch(/^inset\(calc\(100% - 2px\) ([0-9.]+)% /)
    const right = Number(early.match(/\) ([0-9.]+)%/)![1])
    expect(right).toBeGreaterThan(0)
    expect(right).toBeLessThan(100)
    const later = await clipAt(0.25)
    expect(later).not.toContain("calc(100% - 2px)")
    expect(later).toMatch(/ 0% 0px 0px\)$/)
    expect(await clipAt(1)).toBe("inset(0% 0% 0px 0px)")
  })

  test("unchecking fades the check out without undrawing it", async ({ page }) => {
    await terms(page).click()
    await settle(page)
    await terms(page).click()
    const props = await page.evaluate(() =>
      [...document.querySelectorAll("[data-slot=checkbox-indicator]")].flatMap((el) =>
        el.getAnimations().map((a) => (a as CSSTransition).transitionProperty),
      ),
    )
    expect(props).not.toContain("--k-check-draw")
  })
})

test.describe("Switch", () => {
  test("Space turns it on and off", async ({ page }) => {
    await notify(page).focus()
    await page.keyboard.press("Space")
    await expect(notify(page)).toBeChecked()
    await page.keyboard.press("Space")
    await expect(notify(page)).not.toBeChecked()
  })

  test("Enter never toggles it", async ({ page }) => {
    await notify(page).focus()
    await page.keyboard.press("Enter")
    await expect(notify(page)).not.toBeChecked()
  })

  test("meets the UI SDK switch pattern", async ({ page }) => {
    await checkPattern(notify(page), "switch")
  })

  test("thumb slide follows the motion setting", async ({ page }, testInfo) => {
    const duration = await notify(page)
      .locator("[data-slot=switch-thumb]")
      .evaluate((el) => getComputedStyle(el).transitionDuration)
    if (testInfo.project.name.includes("reduced-motion")) expect(duration).toBe("0s")
    else expect(duration).not.toBe("0s")
  })
})

test.describe("Radio", () => {
  test("Tab moves into the group onto the checked radio", async ({ page }) => {
    await page.getByRole("textbox", { name: "備註" }).focus()
    await page.keyboard.press("Tab")
    await expect(plan(page, "免費")).toBeFocused()
    await expect(plan(page, "免費")).toBeChecked()
  })

  test("arrow keys move and check, skipping the disabled radio", async ({ page }) => {
    await plan(page, "免費").focus()
    await page.keyboard.press("ArrowDown")
    await expect(plan(page, "專業")).toBeChecked()
    await page.keyboard.press("ArrowDown")
    await expect(plan(page, "工作室")).toBeChecked()
    await expect(plan(page, "工作室")).toBeFocused()
    await page.keyboard.press("ArrowUp")
    await expect(plan(page, "專業")).toBeChecked()
  })

  test("meets the UI SDK radio-group pattern", async ({ page }) => {
    await checkPattern(plans(page), "radio-group")
  })
})

test("a complete form submits every value", async ({ page }) => {
  await email(page).fill("hi@example.com")
  await plan(page, "專業").click()
  await notify(page).click()
  await terms(page).click()
  await submit(page).click()
  const result = JSON.parse((await page.getByTestId("form-result").textContent()) ?? "{}")
  expect(result).toMatchObject({ email: "hi@example.com", plan: "pro", terms: "on" })
  expect(result.notify).toBeTruthy()
})

for (const theme of ["light", "dark"] as const) {
  test(`form in its checked and invalid states has no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await notify(page).click()
    await plan(page, "專業").click()
    await submit(page).click()
    await settle(page)
    await expectNoAxeViolations(page)
  })
}
