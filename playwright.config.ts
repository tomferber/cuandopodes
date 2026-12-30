import { defineConfig, devices } from "@playwright/test";

const isCI = Boolean(process.env.CI);

export default defineConfig({
  testDir: "./e2e",
  // Fails the CI run if someone leaves a test.only behind.
  forbidOnly: isCI,
  reporter: isCI ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: "http://localhost:3000",
    trace: "retain-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  // Starts the app before the tests. CI uses the production build.
  webServer: {
    command: isCI ? "npm start" : "npm run dev",
    url: "http://localhost:3000",
    reuseExistingServer: !isCI,
  },
});
