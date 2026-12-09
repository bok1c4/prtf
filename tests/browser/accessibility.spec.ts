// R-025: an automatic accessibility check finds no fault against WCAG 2.2
// level AA on one page of each kind; R-061: every new page is usable at 360
// CSS pixels without sideways scrolling of the page. Built from the fixture
// workspace.
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

export const PAGE_KINDS: Record<string, string> = {
  home: "/",
  resume: "/resume",
  projects: "/projects",
  project: "/projects/platform",
  "project with page scores": "/projects/site",
  "tokos page": "/projects/tokos-admin-panel",
  "other repository": "/projects/cross-shop",
  "other repository's readme": "/projects/cross-shop/docs/readme",
  "project with unreadable status": "/projects/ask-boris",
  document: "/projects/ask-boris/docs/docs/markdown-cases",
  "eval history": "/projects/ask-boris/evals",
  "eval list that cannot be read": "/projects/platform/evals",
  "failed run": "/projects/ask-boris/evals/20261210T200000Z-fa11ed0",
  "run that did not finish": "/projects/ask-boris/evals/20261209T070000Z-2345678",
  "judge measurement": "/projects/evals/evals/20261209T090000Z-89abcde",
  system: "/system",
  "shared document": "/system/docs/decisions",
  privacy: "/privacy",
  ask: "/ask",
  "not found": "/nothing-here",
};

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
