import { expect, test } from "@playwright/test"
import { css, expectNoAxeViolations, keyboardFocus, setTheme, settle, tokenColor } from "./helpers"

test.beforeEach(async ({ page }) => page.goto("/"))

const files = [
  { name: "練習單.pdf", mimeType: "application/pdf", buffer: Buffer.alloc(2048) },
  { name: "封面.png", mimeType: "image/png", buffer: Buffer.alloc(512) },
]

test("chosen files are listed with their size; remove takes one out", async ({ page }) => {
  await page.getByTestId("file-input").locator("input[type=file]").setInputFiles(files)
  const list = page.getByRole("list", { name: "已選的檔案" })
  await expect(list.getByRole("listitem")).toHaveCount(2)
  await expect(list).toContainText("2 kB")
  await page.getByRole("button", { name: "移除 練習單.pdf" }).click()
  await expect(list.getByRole("listitem")).toHaveCount(1)
})

test("the trigger opens the file chooser from the keyboard", async ({ page }) => {
  // Playwright turns on file chooser interception when the first listener is
  // added, asynchronously; listen before loading the page so it's on in time.
  const chooser = page.waitForEvent("filechooser")
  await page.goto("/")
  const trigger = page.getByTestId("file-trigger")
  await keyboardFocus(trigger)
  await page.keyboard.press("Enter")
  expect((await chooser).isMultiple()).toBe(true)
})

test("dragging files over the dropzone marks it", async ({ page }) => {
  const zone = page.getByTestId("dropzone")
  const data = await page.evaluateHandle(() => {
    const dt = new DataTransfer()
    dt.items.add(new File(["x"], "a.pdf", { type: "application/pdf" }))
    return dt
  })
  expect(await css(zone, "border-top-style")).toBe("dashed")
  await zone.dispatchEvent("dragenter", { dataTransfer: data })
  await expect(zone).toHaveAttribute("data-dragging", "")
  await settle(page)
  // Dragging turns the dashed edge solid and accent.
  expect(await css(zone, "border-top-style")).toBe("solid")
  expect(await css(zone, "border-top-color")).toBe(await tokenColor(page, "--kiln-color-accent"))
})

test("keyboard focus shows the Kiln focus ring on the trigger", async ({ page }) => {
  await keyboardFocus(page.getByTestId("file-trigger"))
  expect(await css(page.getByTestId("file-trigger"), "outline-style")).toBe("solid")
})

for (const theme of ["light", "dark"] as const) {
  test(`with files has no axe violations in ${theme} theme`, async ({ page }) => {
    await setTheme(page, theme)
    await page.getByTestId("file-input").locator("input[type=file]").setInputFiles(files)
    await expectNoAxeViolations(page)
  })
}

const three = [...files, { name: "講義.pdf", mimeType: "application/pdf", buffer: Buffer.alloc(1024) }]

test("a removed row fades out first, then closes its gap", async ({ page }, testInfo) => {
  await page.getByTestId("file-input").locator("input[type=file]").setInputFiles(three)
  const list = page.getByRole("list", { name: "已選的檔案" })
  const row = list.getByRole("listitem").filter({ hasText: "練習單.pdf" })
  const height = (await row.boundingBox())!.height
  const heightOf = async (name: string) =>
    (await list.getByRole("listitem").filter({ hasText: name }).boundingBox())!.height
  const before = { "封面.png": await heightOf("封面.png"), "講義.pdf": await heightOf("講義.pdf") }
  await page.getByRole("button", { name: "移除 練習單.pdf" }).click()
  if (!testInfo.project.name.includes("reduced-motion")) {
    // Still there, leaving: fading, its height not yet collapsing.
    await expect(row).toHaveAttribute("data-leaving", "")
    const [opacity, h] = await row.evaluate((el) => {
      const t = el.getAnimations().find((a) => (a as CSSTransition).transitionProperty === "opacity")!
      const hh = el.getAnimations().find((a) => (a as CSSTransition).transitionProperty === "height")!
      const d = Number(t.effect!.getComputedTiming().duration)
      for (const a of el.getAnimations()) a.pause(), (a.currentTime = d * 0.3)
      return [Number(getComputedStyle(el).opacity), el.getBoundingClientRect().height]
    })
    expect(opacity).toBeLessThan(1)
    expect(h).toBe(height)
    await row.evaluate((el) => el.getAnimations().forEach((a) => a.play()))
  }
  await expect(list.getByRole("listitem")).toHaveCount(2)
  // The rows that stay are whole: nothing inherited the leaving state.
  for (const name of ["封面.png", "講義.pdf"] as const) {
    const other = list.getByRole("listitem").filter({ hasText: name })
    await expect(other).not.toHaveAttribute("data-leaving")
    expect(await heightOf(name)).toBe(before[name])
  }
})

test("Delete on a focused row removes it the same way and moves focus on", async ({ page }) => {
  await page.getByTestId("file-input").locator("input[type=file]").setInputFiles(three)
  const list = page.getByRole("list", { name: "已選的檔案" })
  const first = list.getByRole("listitem").first()
  await keyboardFocus(first)
  await page.keyboard.press("Delete")
  await expect(list.getByRole("listitem")).toHaveCount(2)
  await expect(list.getByRole("listitem").first()).toBeFocused()
  await page.keyboard.press("Backspace")
  await expect(list.getByRole("listitem")).toHaveCount(1)
})

test("pressing remove twice while a row leaves removes only that file", async ({ page }, testInfo) => {
  await page.getByTestId("file-input").locator("input[type=file]").setInputFiles(three)
  const list = page.getByRole("list", { name: "已選的檔案" })
  const remove = page.getByRole("button", { name: "移除 練習單.pdf" })
  await remove.click()
  // With reduced motion there is no leaving window: the row is gone at once.
  if (!testInfo.project.name.includes("reduced-motion")) await remove.dispatchEvent("click")
  await expect(list.getByRole("listitem")).toHaveCount(2)
  await page.waitForTimeout(800)
  await expect(list.getByRole("listitem")).toHaveCount(2)
})
