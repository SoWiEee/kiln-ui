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
