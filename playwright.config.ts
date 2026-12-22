import { defineConfig, devices } from "@playwright/test";

// Browser tests: the built folder `out/` served as production serves it.
// Build from the fixture workspace first; CI does. Each test names the
// requirement of site/SPEC.md it proves.
export default defineConfig({
  testDir: "tests/browser",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? "github" : "list",
  use: { baseURL: "http://127.0.0.1:4173", ...devices["Desktop Chrome"] },
  webServer: [
    {
      command: "node tests/support/static-server.mjs out 4173",
      url: "http://127.0.0.1:4173/",
      reuseExistingServer: !process.env.CI,
    },
  ],
});
