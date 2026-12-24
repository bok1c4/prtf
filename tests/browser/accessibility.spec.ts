// R-025: an automatic accessibility check finds no fault against WCAG 2.2
// level AA on one page of each kind; R-061: every new page is usable at 360
// CSS pixels without sideways scrolling of the page. Built from the fixture
// workspace.
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { PAGE_KINDS } from "../support/page-kinds";

// Measured at rest: an entrance in progress moves the page under a measurement,
// and what it has not shown yet would be skipped by a check of colours.
test.use({ contextOptions: { reducedMotion: "reduce" } });


const WCAG_22_AA = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"];

for (const [kind, address] of Object.entries(PAGE_KINDS)) {
  test(`r025_no_accessibility_fault ${kind}`, async ({ page }) => {
    await page.goto(address);
    await page.waitForLoadState("networkidle");
    const results = await new AxeBuilder({ page }).withTags(WCAG_22_AA).analyze();
    const faults = results.violations.map((v) => `${v.id}: ${v.help} (${v.nodes.length}) ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`);
    expect(faults).toEqual([]);
  });
}

test.describe("at 360 pixels", () => {
  test.use({ viewport: { width: 360, height: 740 } });
  for (const [kind, address] of Object.entries(PAGE_KINDS)) {
    test(`r061_no_sideways_scrolling ${kind}`, async ({ page }) => {
      await page.goto(address);
      await page.waitForLoadState("networkidle");
      const width = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(width).toBeLessThanOrEqual(360);
    });
  }
});
