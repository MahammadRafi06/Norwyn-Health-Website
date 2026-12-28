import { defineConfig } from "@playwright/test"
export default defineConfig({
  testDir: "./tests",
  timeout: 120_000,
  expect: { timeout: 8000 },
  workers: 3,
  reporter: "list",
  use: {
    baseURL: "http://127.0.0.1:3983",
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
    launchOptions: { executablePath: process.env.CHROME_PATH },
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  webServer: {
    command: "node scripts/serve.mjs",
    env: { PORT: "3983" },
    url: "http://127.0.0.1:3983",
    reuseExistingServer: false,
  },
})
