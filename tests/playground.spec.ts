import { expect, test } from "@playwright/test"

test.beforeEach(async ({ page }) => page.goto("/"))

const toc = (page: import("@playwright/test").Page) => page.getByRole("navigation", { name: "元件目錄" })

test("the sidebar marks the entry in view", async ({ page }) => {
  await page.evaluate(() => document.getElementById("color-picker")!.scrollIntoView())
  await expect(toc(page).getByRole("link", { name: "Color Picker" })).toHaveAttribute("aria-current", "location")
  await expect(toc(page).locator("[aria-current]")).toHaveCount(1)
})

test("the filter narrows the table of contents", async ({ page }) => {
  await page.getByRole("searchbox", { name: "篩選元件" }).fill("date")
  await expect(toc(page).getByRole("link")).toHaveText(["Date Input", "Date Picker"])
  await page.getByRole("searchbox", { name: "篩選元件" }).fill("zzz")
  await expect(page.getByText("沒有符合的元件")).toBeVisible()
})

test("headings form one outline: groups at level 2, entries at level 3", async ({ page }) => {
  await expect(page.getByRole("heading", { level: 2, name: "基礎" })).toBeVisible()
  await expect(page.locator("#button").getByRole("heading", { level: 3, name: "Button" })).toBeVisible()
})

test("each entry shows its install command with a copy button", async ({ page }) => {
  const doc = page.locator("#tree")
  await expect(doc.locator(".doc-command")).toContainText("public/r/tree.json")
  await expect(doc.getByRole("button", { name: "複製 Tree 的安裝指令" })).toBeVisible()
})

test.describe("on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 } })

  test("the table of contents folds behind a button and folds again after a link", async ({ page }) => {
    const toggle = page.getByRole("button", { name: "元件目錄" })
    await expect(toggle).toHaveAttribute("aria-expanded", "false")
    await expect(toc(page)).toBeHidden()
    await toggle.click()
    await expect(toc(page)).toBeVisible()
    await toc(page).getByRole("link", { name: "Slider" }).click()
    await expect(toc(page)).toBeHidden()
    await expect(page).toHaveURL(/#slider$/)
  })
})
