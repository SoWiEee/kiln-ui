import { defineConfig, devices } from "@playwright/test"

export default defineConfig({
  testDir: "tests",
  use: {
    baseURL: "http://localhost:5173",
    trace: "off",
    // Set PW_CHROMIUM_PATH when the browser is installed outside Playwright's cache.
    launchOptions: process.env.PW_CHROMIUM_PATH
      ? { executablePath: process.env.PW_CHROMIUM_PATH }
      : {},
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    {
      name: "chromium-reduced-motion",
      use: { ...devices["Desktop Chrome"], contextOptions: { reducedMotion: "reduce" } },
    },
  ],
  webServer: {
    command: "pnpm --filter playground dev --port 5173 --strictPort",
    url: "http://localhost:5173",
    reuseExistingServer: !process.env.CI,
  },
})
