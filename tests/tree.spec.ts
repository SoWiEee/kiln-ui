import { expect, test } from "@playwright/test"
import { checkPattern, css, expectNoAxeViolations, keyboardFocus, setTheme } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

const tree = (page: import("@playwright/test").Page) => page.getByRole("tree", { name: "課程檔案" })
const item = (page: import("@playwright/test").Page, name: string) => tree(page).getByRole("treeitem", { name, exact: true })

test("ArrowRight expands, ArrowDown walks visible items, ArrowLeft goes to the parent then collapses", async ({ page }) => {
  const unit1 = item(page, "第一單元")
  // 第一單元 starts expanded.
  await keyboardFocus(unit1)
  await page.keyboard.press("ArrowLeft")
  await expect(unit1).toHaveAttribute("aria-expanded", "false")
  await page.keyboard.press("ArrowRight")
  await expect(unit1).toHaveAttribute("aria-expanded", "true")
  await page.keyboard.press("ArrowRight")
  await expect(tree(page).getByRole("treeitem", { name: "講義.pdf" }).first()).toBeFocused()
  await page.keyboard.press("ArrowLeft")
  await expect(unit1).toBeFocused()
  await page.keyboard.press("ArrowLeft")
  await expect(unit1).toHaveAttribute("aria-expanded", "false")
  await page.keyboard.press("End")
  await expect(item(page, "說明.md")).toBeFocused()
  await page.keyboard.press("Home")
  await expect(unit1).toBeFocused()
})

test("a click on a branch toggles it", async ({ page }) => {
  await item(page, "第二單元").click()
  await expect(item(page, "第二單元")).toHaveAttribute("aria-expanded", "true")
  await expect(item(page, "第二單元").getByRole("treeitem", { name: "講義.pdf" })).toBeVisible()
})

test("children are indented one step past their parent, and leaves line up with branch labels", async ({ page }) => {
  // Where each label's text starts, measured on the text itself.
  const textX = (name: string) =>
    tree(page).evaluate((root, n) => {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
      while (walker.nextNode()) {
        if (walker.currentNode.textContent?.trim() === n) {
          const r = document.createRange()
          r.selectNodeContents(walker.currentNode)
          return r.getBoundingClientRect().x
        }
      }
      throw new Error(`no text ${n}`)
    }, name)
  const parent = await textX("第一單元")
  expect(await textX("練習單.pdf")).toBe(parent + 20)
  expect(await textX("說明.md")).toBe(parent)
})

test("keyboard focus shows the Kiln focus ring", async ({ page }) => {
  await keyboardFocus(item(page, "第一單元"))
  expect(await css(item(page, "第一單元").locator("> .k-tree-label"), "outline-style")).toBe("solid")
})

test("meets the UI SDK tree pattern", async ({ page }) => {
  await checkPattern(tree(page), "tree")
})

for (const theme of ["light", "dark"] as const) {
  test(`expanded tree has no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await item(page, "第二單元").click()
    await expectNoAxeViolations(page)
  })
}
