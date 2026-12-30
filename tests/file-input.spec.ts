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
