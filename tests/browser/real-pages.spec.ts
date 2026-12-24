// R-025 on the real build, in the `verify` job: one page of each kind made
// from the workspace as it is now has no accessibility fault, so a document
// of another project cannot go live broken. Skipped unless REAL_PAGES=1.
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// Measured at rest: an entrance in progress moves the page under a measurement,
// and what it has not shown yet would be skipped by a check of colours.
test.use({ contextOptions: { reducedMotion: "reduce" } });

const REAL_PAGES = ["/", "/resume", "/projects", "/projects/platform", "/projects/site", "/projects/tokos-admin-panel", "/projects/http-proxy", "/projects/http-proxy/docs/readme", "/projects/cross-shop", "/projects/website-scraper", "/projects/ask-boris/evals", "/projects/ask-boris/evals/20261207T234811Z-fdb2e7f", "/projects/platform/docs/brief", "/projects/ask-boris/docs/spec", "/blog/kako-projekti-rade-zajedno", "/sr/blog/kako-projekti-rade-zajedno", "/system/docs/decisions", "/privacy", "/nothing-here"];

test.skip(process.env.REAL_PAGES !== "1", "runs on the real build only");

for (const address of REAL_PAGES) {
  test(`r025_real_page_has_no_accessibility_fault ${address}`, async ({ page }) => {
    await page.goto(address);
    await page.waitForLoadState("networkidle");
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.help} (${v.nodes.length}) ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([]);
  });
}
