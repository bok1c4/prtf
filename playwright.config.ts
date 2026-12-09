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
    // The fake of ask-boris's service (C-006; its R-046), letting only the
    // test server's origin read it. The fixture build points the "Ask" page
    // here: NEXT_PUBLIC_ASK_SERVICE and NEXT_PUBLIC_SITE_ORIGIN.
    {
      command: "python3 -u -m ask_boris.fake_service --port 8787 --origin http://127.0.0.1:4173",
      cwd: "tests/fixtures/workspace/ask-boris",
      url: "http://127.0.0.1:8787/v1/ready",
      reuseExistingServer: !process.env.CI,
    },
  ],
});
