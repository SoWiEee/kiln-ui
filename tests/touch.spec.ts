import { expect, test } from "@playwright/test"

// A phone: Chromium reports (pointer: coarse) under touch + mobile emulation.
test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } })

test.beforeEach(async ({ page }) => page.goto("/"))

test("the page is in coarse-pointer mode", async ({ page }) => {
  expect(await page.evaluate(() => matchMedia("(pointer: coarse)").matches)).toBe(true)
})

const targets: [string, (p: import("@playwright/test").Page) => import("@playwright/test").Locator][] = [
  ["button", (p) => p.getByTestId("primary")],
  ["small button", (p) => p.getByTestId("collapsible").getByRole("button", { name: "課程介紹" })],
  ["small KButton", (p) => p.getByTestId("copy-button")],
  ["number input step", (p) => p.getByRole("button", { name: "增加" })],
  ["password toggle", (p) => p.getByRole("button", { name: "顯示密碼" })],
  ["tab", (p) => p.getByRole("tab").first()],
  ["segmented item", (p) => p.getByRole("radiogroup", { name: "檢視" }).getByRole("radio").first()],
  ["toggle", (p) => p.getByRole("button", { name: "加入收藏" })],
  ["page link", (p) => p.getByRole("navigation", { name: "文章分頁" }).getByRole("button", { name: "下一頁" })],
  ["tree row", (p) => p.getByTestId("tree").locator(".k-tree-label").first()],
  ["menubar item", (p) => p.getByRole("menubar", { name: "編輯器" }).getByRole("menuitem").first()],
  ["accordion trigger", (p) => p.locator(".k-accordion-trigger").first()],
  ["listbox option", (p) => p.getByRole("listbox", { name: "想學的主題" }).getByRole("option").first()],
]

for (const [name, find] of targets) {
  test(`${name} is at least 44px tall`, async ({ page }) => {
    const el = find(page)
    await el.scrollIntoViewIfNeeded()
    const box = (await el.boundingBox())!
    expect(box.height).toBeGreaterThanOrEqual(44)
  })
}

test("icon-only buttons are 44px wide too", async ({ page }) => {
  for (const name of ["增加", "顯示密碼", "加入收藏"]) {
    const box = (await page.getByRole("button", { name }).boundingBox())!
    expect(box.width, name).toBeGreaterThanOrEqual(44)
  }
})

test("text fields are 16px, so iOS doesn't zoom on focus", async ({ page }) => {
  const size = await page.getByRole("textbox", { name: "每日分鐘數" }).evaluate((el) => getComputedStyle(el).fontSize)
  expect(parseFloat(size)).toBeGreaterThanOrEqual(16)
})
