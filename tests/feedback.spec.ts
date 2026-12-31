import { expect, type Page, test } from "@playwright/test"
import { checkPattern, expectNoAxeViolations, setTheme, settle, focusInside } from "./helpers"

test.beforeEach(async ({ page }) => {
  await page.goto("/")
})

test.describe("Toast", () => {
  const region = (page: Page) => page.getByRole("region", { name: "通知" })

  test("shows the toast in the named region", async ({ page }) => {
    await page.getByTestId("toast-saved").click()
    const toast = region(page).getByRole("listitem").filter({ hasText: "已儲存" })
    await expect(toast).toBeVisible()
    await expect(toast).toContainText("變更會同步到所有裝置")
  })

  test("an error toast says so in words, not only color", async ({ page }) => {
    await page.getByTestId("toast-error").click()
    const toast = region(page).locator("[data-slot=toast][data-type=error]")
    await expect(toast).toBeVisible()
    const mark = await toast
      .locator("[data-slot=toast-title]")
      .evaluate((el) => getComputedStyle(el, "::before").content)
    expect(mark).toBe('"! "')
  })

  test("F6 moves focus to the newest toast and Escape dismisses it", async ({ page }) => {
    const trigger = page.getByTestId("toast-saved")
    await trigger.click()
    await expect(region(page).getByText("已儲存")).toBeVisible()
    await page.keyboard.press("F6")
    const toast = region(page).locator("[data-slot=toast]").first()
    await expect(toast).toBeFocused()
    await page.keyboard.press("Escape")
    await expect(region(page).getByText("已儲存")).toBeHidden()
    await expect(trigger).toBeFocused()
  })

  test("the action runs and closes the toast", async ({ page }) => {
    await page.getByTestId("toast-error").click()
    await region(page).getByRole("button", { name: "重試" }).click()
    await expect(page.getByTestId("toast-action")).toHaveText("最近的動作：retry")
    await expect(region(page).getByText("上傳失敗")).toBeHidden()
  })

  test("the close button dismisses the toast", async ({ page }) => {
    await page.getByTestId("toast-saved").click()
    await region(page).getByRole("button", { name: "關閉通知" }).click()
    await expect(region(page).getByText("已儲存")).toBeHidden()
  })

  test("toast motion follows the motion setting", async ({ page }, testInfo) => {
    await page.getByTestId("toast-saved").click()
    const toast = region(page).locator("[data-slot=toast]").first()
    await expect(toast).toBeVisible()
    await settle(page)
    const duration = await toast.evaluate((el) => getComputedStyle(el).transitionDuration.split(",")[0].trim())
    if (testInfo.project.name.includes("reduced-motion")) expect(duration).toBe("0s")
    else expect(duration).not.toBe("0s")
  })
})

test.describe("Menu", () => {
  const trigger = (page: Page) => page.getByRole("button", { name: "更多動作" })
  const menu = (page: Page) => page.getByRole("menu")
  const item = (page: Page, name: string) => page.getByRole("menuitem", { name })

  for (const key of ["Enter", "Space", "ArrowDown"] as const) {
    test(`${key} opens the menu and focuses the first item`, async ({ page }) => {
      await trigger(page).focus()
      await page.keyboard.press(key)
      await expect(item(page, "重新命名")).toBeFocused()
    })
  }

  test("ArrowUp opens the menu and focuses the last item", async ({ page }) => {
    await trigger(page).focus()
    await page.keyboard.press("ArrowUp")
    await expect(item(page, "刪除")).toBeFocused()
  })

  test("arrows wrap, Home and End reach the ends, disabled items stay focusable", async ({ page }) => {
    await trigger(page).focus()
    await page.keyboard.press("Enter")
    await page.keyboard.press("ArrowDown")
    await page.keyboard.press("ArrowDown")
    await expect(item(page, "封存（無權限）")).toBeFocused()
    await page.keyboard.press("End")
    await expect(item(page, "刪除")).toBeFocused()
    await page.keyboard.press("ArrowDown")
    await expect(item(page, "重新命名")).toBeFocused()
    await page.keyboard.press("ArrowUp")
    await expect(item(page, "刪除")).toBeFocused()
    await page.keyboard.press("Home")
    await expect(item(page, "重新命名")).toBeFocused()
  })

  test("typing a character moves to the item that starts with it", async ({ page }) => {
    await trigger(page).focus()
    await page.keyboard.press("Enter")
    // Playwright can't press a CJK key (type() sends insertText, press() rejects it),
    // so dispatch the keydown typeahead reads on the focused item.
    await page.evaluate(() =>
      document.activeElement?.dispatchEvent(new KeyboardEvent("keydown", { key: "分", bubbles: true })),
    )
    await expect(item(page, "分享")).toBeFocused()
  })

  test("Enter runs the item, closes the menu and returns focus", async ({ page }) => {
    await trigger(page).focus()
    await page.keyboard.press("Enter")
    await page.keyboard.press("ArrowDown")
    await page.keyboard.press("Enter")
    await expect(menu(page)).toBeHidden()
    await expect(page.getByTestId("last-action")).toHaveText("最近的動作：duplicate")
    await expect(trigger(page)).toBeFocused()
  })

  test("a disabled item does nothing", async ({ page }) => {
    await trigger(page).click()
    await item(page, "封存（無權限）").click({ force: true })
    await expect(page.getByTestId("last-action")).toHaveText("最近的動作：無")
  })

  test("Escape closes the menu and returns focus to the trigger", async ({ page }) => {
    await trigger(page).click()
    await expect(menu(page)).toBeVisible()
    await page.keyboard.press("Escape")
    await expect(menu(page)).toBeHidden()
    await expect(trigger(page)).toBeFocused()
  })

  test("meets the UI SDK menu pattern", async ({ page }) => {
    await trigger(page).click()
    await settle(page)
    await focusInside(menu(page))
    await checkPattern(menu(page), "menu")
  })

  test("menu motion follows the motion setting", async ({ page }, testInfo) => {
    await trigger(page).click()
    const duration = await menu(page).evaluate((el) => getComputedStyle(el).transitionDuration.split(",")[0].trim())
    if (testInfo.project.name.includes("reduced-motion")) expect(duration).toBe("0s")
    else expect(duration).not.toBe("0s")
  })
})

test.describe("Tooltip", () => {
  const trigger = (page: Page) => page.getByRole("button", { name: "分享連結" })
  const tooltip = (page: Page) => page.getByRole("tooltip")
  /** Reaches the trigger with Tab: only keyboard focus opens a tooltip, not script focus. */
  async function tabToTrigger(page: Page) {
    await trigger(page).focus()
    await page.keyboard.press("Shift+Tab")
    await page.keyboard.press("Tab")
    await expect(trigger(page)).toBeFocused()
  }

  test("describes its trigger before it opens", async ({ page }) => {
    await expect(trigger(page)).toHaveAccessibleDescription("知道連結的人都能檢視")
  })

  test("keyboard focus opens it at once and Escape closes it, keeping focus", async ({ page }) => {
    await tabToTrigger(page)
    await expect(tooltip(page)).toBeVisible()
    await page.keyboard.press("Escape")
    await expect(tooltip(page)).toBeHidden()
    await expect(trigger(page)).toBeFocused()
  })

  test("hover opens it after the Kiln delay", async ({ page }) => {
    await trigger(page).hover()
    await expect(tooltip(page)).toBeHidden()
    await expect(tooltip(page)).toBeVisible({ timeout: 2000 })
  })

  test("tooltip motion follows the motion setting", async ({ page }, testInfo) => {
    await tabToTrigger(page)
    const duration = await tooltip(page).evaluate((el) => getComputedStyle(el).transitionDuration.split(",")[0].trim())
    if (testInfo.project.name.includes("reduced-motion")) expect(duration).toBe("0s")
    else expect(duration).not.toBe("0s")
  })
})

for (const theme of ["light", "dark"] as const) {
  test(`open menu, tooltip and toasts have no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await page.getByTestId("toast-saved").click()
    await page.getByTestId("toast-error").click()
    await page.getByRole("button", { name: "分享連結" }).focus()
    await page.keyboard.press("Shift+Tab")
    await page.keyboard.press("Tab")
    await expect(page.getByRole("tooltip")).toBeVisible()
    await settle(page)
    await expectNoAxeViolations(page)
    await page.getByRole("button", { name: "更多動作" }).click()
    await settle(page)
    await expectNoAxeViolations(page)
  })
}

test.describe("Menu submenu", () => {
  const trigger = (page: Page) => page.getByRole("button", { name: "更多動作" })
  const share = (page: Page) => page.getByRole("menuitem", { name: "分享", exact: true })
  const sub = (page: Page) => page.getByTestId("menu-share")
  const subItem = (page: Page, name: string) => sub(page).getByRole("menuitem", { name })

  test("hovering the trigger opens the submenu beside it", async ({ page }) => {
    await trigger(page).click()
    await share(page).hover()
    await expect(sub(page)).toBeVisible()
    await expect(share(page)).toHaveAttribute("aria-expanded", "true")
    await settle(page)
    const t = (await share(page).boundingBox())!
    const s = (await sub(page).boundingBox())!
    expect(s.x).toBeGreaterThanOrEqual(t.x + t.width - 8)
    expect(Math.abs(s.y - t.y)).toBeLessThan(16)
  })

  test("ArrowRight opens and focuses the first item; ArrowLeft and Escape close only the submenu", async ({ page }) => {
    await trigger(page).click()
    await share(page).hover()
    await page.mouse.move(0, 0)
    await share(page).focus()
    await page.keyboard.press("ArrowRight")
    await expect(subItem(page, "複製連結")).toBeFocused()
    await page.keyboard.press("ArrowLeft")
    await expect(sub(page)).toBeHidden()
    await expect(share(page)).toBeFocused()
    await page.keyboard.press("Enter")
    await expect(subItem(page, "複製連結")).toBeFocused()
    await page.keyboard.press("Escape")
    await expect(sub(page)).toBeHidden()
    await expect(share(page)).toBeFocused()
    await expect(page.getByTestId("menu")).toBeVisible()
  })

  test("choosing a submenu item runs it and closes the whole menu", async ({ page }) => {
    await trigger(page).click()
    await share(page).hover()
    await subItem(page, "嵌入程式碼").click()
    await expect(page.getByTestId("last-action")).toHaveText("最近的動作：embed")
    await expect(page.getByRole("menu")).toHaveCount(0)
  })

  test("a diagonal path across other items keeps the submenu open (safe triangle)", async ({ page }) => {
    await trigger(page).click()
    await share(page).hover()
    await expect(sub(page)).toBeVisible()
    await settle(page)
    const from = (await share(page).boundingBox())!
    const to = (await subItem(page, "嵌入程式碼").boundingBox())!
    const del = (await page.getByRole("menuitem", { name: "刪除" }).boundingBox())!
    // The straight line from 分享 to the last submenu item crosses the rows below 分享.
    expect(to.y).toBeGreaterThan(from.y + from.height)
    expect(del.x + del.width).toBeGreaterThan(from.x + from.width / 2)
    await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2)
    await page.mouse.move(to.x + to.width / 2, to.y + to.height / 2, { steps: 12 })
    await expect(sub(page)).toBeVisible()
    await expect(subItem(page, "嵌入程式碼")).toHaveAttribute("data-highlighted", "")
  })

  test("the trigger draws Kiln's chevron and keeps a wash while its submenu is open", async ({ page }) => {
    await trigger(page).click()
    expect(await share(page).evaluate((el) => getComputedStyle(el, "::after").maskImage)).toContain("data:image/svg+xml")
    await share(page).hover()
    await expect(share(page)).toHaveAttribute("data-open", "")
    await page.mouse.move(0, 0)
    await expect(sub(page)).toBeVisible()
    await settle(page)
    expect(await share(page).evaluate((el) => getComputedStyle(el).backgroundColor)).not.toBe("rgba(0, 0, 0, 0)")
  })

  // checkPattern run on the submenu treats its trigger as a menu button and
  // expects Enter on an item to return focus there. Choosing an item closes the
  // whole menu and returns focus to the root button instead, as APG asks (the
  // test above checks that). So the pattern check runs on the root menu, and the
  // trigger's own attributes are checked here.
  test("the menu with a submenu meets the UI SDK menu pattern", async ({ page }) => {
    await trigger(page).click()
    await focusInside(page.getByTestId("menu"))
    await checkPattern(page.getByTestId("menu"), "menu")
    await expect(share(page)).toHaveAttribute("aria-haspopup", "menu")
    await expect(share(page)).toHaveAttribute("aria-expanded", "false")
    await share(page).focus()
    await page.keyboard.press("ArrowRight")
    await expect(share(page)).toHaveAttribute("aria-expanded", "true")
    await expect(share(page)).toHaveAttribute("aria-controls", (await sub(page).getAttribute("id"))!)
  })

  for (const theme of ["light", "dark"] as const) {
    test(`open submenu has no axe violations in ${theme} theme`, async ({ page }) => {
      await setTheme(page, theme)
      await trigger(page).click()
      await share(page).hover()
      await expect(sub(page)).toBeVisible()
      await settle(page)
      await expectNoAxeViolations(page)
    })
  }
})
