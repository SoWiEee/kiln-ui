import AxeBuilder from "@axe-core/playwright"
import { expect, type Locator, type Page } from "@playwright/test"

/** Waits until every CSS transition and animation on the page has finished. */
export async function settle(page: Page) {
  await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished)))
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
