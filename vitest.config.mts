import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Playwright has its own tests in e2e/, so Vitest must not pick them up.
    include: ["lib/**/*.test.ts"],
  },
});
