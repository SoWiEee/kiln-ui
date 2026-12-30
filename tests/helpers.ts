import AxeBuilder from "@axe-core/playwright"
import { expect, type Locator, type Page } from "@playwright/test"

/**
 * Waits until no CSS transition or animation on the page is running.
 * A transition that gets interrupted (a theme switch followed by a hover or a
 * popup opening) is canceled, and its `finished` promise rejects with
 * AbortError. So wait with allSettled, then look again for new ones.
 */
export async function settle(page: Page) {
  await page.evaluate(async () => {
    for (let i = 0; i < 20; i++) {
      const running = document
        .getAnimations()
        .filter((a) => a.playState !== "finished" && a.playState !== "idle")
      if (!running.length) return
      await Promise.allSettled(running.map((a) => a.finished))
    }
  })
}

export async function setTheme(page: Page, theme: "light" | "dark") {
  await page.evaluate((t) => (document.documentElement.dataset.theme = t), theme)
  await settle(page)
}

export async function expectNoAxeViolations(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag22aa"])
    .analyze()
  expect(results.violations).toEqual([])
}

/** Runs UI SDK's own ARIA pattern check (from @ui-sdk/core/testing) on an element. */
export async function checkPattern(locator: Locator, pattern: string) {
  const error = await locator.evaluate(async (el, p) => {
    const check = (window as unknown as { __checkPattern: (el: Element, p: string) => Promise<void> })
      .__checkPattern
    try {
      await check(el, p)
      return null
    } catch (e) {
      return String(e)
    }
  }, pattern)
  expect(error).toBeNull()
}

/** Gives an element keyboard focus (script focus doesn't match :focus-visible everywhere): step off it and Tab back. */
export async function keyboardFocus(locator: Locator) {
  await locator.focus()
  await locator.page().keyboard.press("Shift+Tab")
  await locator.page().keyboard.press("Tab")
  await expect(locator).toBeFocused()
}

/** A computed style of an element or one of its pseudo-elements. */
export function css(locator: Locator, prop: string, pseudo?: string) {
  return locator.evaluate((el, [p, ps]) => getComputedStyle(el, ps || null).getPropertyValue(p as string), [prop, pseudo])
}

/** The resolved color of a Kiln token, as getComputedStyle writes colors. */
export function tokenColor(page: Page, token: string) {
  return page.evaluate((t) => {
    const probe = document.createElement("div")
    probe.style.color = `var(${t})`
    document.body.append(probe)
    const c = getComputedStyle(probe).color
    probe.remove()
    return c
  }, token)
}

/**
 * Waits until focus is inside a popup that just opened. Opening moves focus a
 * frame or two later, and checkPattern takes one snapshot; with reduced motion
 * settle() returns at once, so it can't be the wait.
 */
export async function focusInside(locator: Locator) {
  await expect.poll(() => locator.evaluate((el) => el.contains(document.activeElement))).toBe(true)
}
