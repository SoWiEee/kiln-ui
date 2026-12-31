import { expect, test, type Page } from "@playwright/test"
import { css, expectNoAxeViolations, keyboardFocus, setTheme, settle } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

const table = (page: Page) => page.locator("#data-table").getByRole("table", { name: "作業繳交" })
const names = (page: Page) => table(page).locator("tbody tr td:nth-child(2)")
const sortBy = (page: Page, name: string) => table(page).getByRole("button", { name })
const header = (page: Page, name: string) => table(page).getByRole("columnheader", { name })
const box = (page: Page, name: string) => table(page).getByRole("checkbox", { name, exact: true })

test("a sortable header cycles ascending, descending, given order", async ({ page }) => {
  await expect(names(page)).toHaveText(["陳怡君", "林志豪", "王小美"])
  await sortBy(page, "進度").click()
  await expect(header(page, "進度")).toHaveAttribute("aria-sort", "ascending")
  // 2 before 9 before 10: digits sort as numbers.
  await expect(names(page)).toHaveText(["林志豪", "王小美", "陳怡君"])
  await sortBy(page, "進度").click()
  await expect(header(page, "進度")).toHaveAttribute("aria-sort", "descending")
  await expect(names(page)).toHaveText(["陳怡君", "王小美", "林志豪"])
  await sortBy(page, "進度").click()
  await expect(header(page, "進度")).not.toHaveAttribute("aria-sort")
  await expect(names(page)).toHaveText(["陳怡君", "林志豪", "王小美"])
})

test("empty cells sort last in both directions", async ({ page }) => {
  await sortBy(page, "分數").click()
  await expect(names(page)).toHaveText(["王小美", "陳怡君", "林志豪"])
  await sortBy(page, "分數").click()
  await expect(names(page)).toHaveText(["陳怡君", "王小美", "林志豪"])
})

test("row checkboxes and the header checkbox agree", async ({ page }) => {
  const all = box(page, "全選")
  await box(page, "選取 林志豪").click()
  await expect(all).toHaveAttribute("aria-checked", "mixed")
  await expect(page.getByTestId("data-table-selected")).toHaveText("已選 1 位")
  await all.click()
  await expect(all).toHaveAttribute("aria-checked", "true")
  await expect(page.getByTestId("data-table-selected")).toHaveText("已選 3 位")
  await all.click()
  await expect(page.getByTestId("data-table-selected")).toHaveText("已選 0 位")
})

test("selection follows the row through a sort", async ({ page }) => {
  await box(page, "選取 王小美").click()
  await sortBy(page, "進度").click()
  await expect(box(page, "選取 王小美")).toHaveAttribute("aria-checked", "true")
  await expect(box(page, "選取 陳怡君")).toHaveAttribute("aria-checked", "false")
})

test("keyboard: Enter and Space sort, Space selects, focus is visible", async ({ page }) => {
  await keyboardFocus(sortBy(page, "學生"))
  expect(await css(sortBy(page, "學生"), "outline-style")).toBe("solid")
  await page.keyboard.press("Enter")
  await expect(header(page, "學生")).toHaveAttribute("aria-sort", "ascending")
  await page.keyboard.press("Space")
  await expect(header(page, "學生")).toHaveAttribute("aria-sort", "descending")
  await keyboardFocus(box(page, "選取 陳怡君"))
  await page.keyboard.press("Space")
  await expect(box(page, "選取 陳怡君")).toHaveAttribute("aria-checked", "true")
})

test("the score column is right-aligned and sorting does not shift columns", async ({ page }) => {
  expect(await css(header(page, "分數"), "text-align")).toBe("end")
  const before = (await header(page, "分數").boundingBox())!
  await sortBy(page, "分數").click()
  await settle(page)
  const after = (await header(page, "分數").boundingBox())!
  expect(after.x).toBeCloseTo(before.x, 0)
  expect(after.width).toBeCloseTo(before.width, 0)
})

test("on a narrow screen the table scrolls inside its region", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  const region = page.locator("#data-table").getByRole("region", { name: "作業繳交" })
  expect(await region.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true)
  const frame = (await page.locator("#data-table .doc-preview").boundingBox())!
  const box = (await region.boundingBox())!
  expect(box.x + box.width).toBeLessThanOrEqual(frame.x + frame.width)
})

for (const theme of ["light", "dark"] as const) {
  test(`has no axe violations in ${theme} theme`, async ({ page }) => {
    await box(page, "選取 王小美").click()
    await sortBy(page, "分數").click()
    await setTheme(page, theme)
    await expectNoAxeViolations(page)
  })
}
