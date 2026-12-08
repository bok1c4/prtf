// R-081 (S-7): a project's disclosures, from its own evals/DISCLOSURES.md,
// stand whole before its history, and every run page links to them before
// its scores. Built from the fixture workspace and results.
import { describe, expect, it } from "vitest";
import { page } from "../support/built-page";

const PIECES = [
  "Disclosures: ask-boris evals",
  "Checks relaxed",
  "Retrieval is checked by document, not by passage (fixture S-1).",
  "Cases changed after a failed run",
  "Case fixture-01 was widened after the run of 2026-12-10 (fixture S-2).",
  "Settings",
  "Reasoning is off and the temperature is 0 for labelled calls.",
];

describe("disclosures beside the results (R-081)", () => {
  it("r081_the_file_is_shown_whole_in_order_before_the_first_run", async () => {
    const { html, text } = await page("/projects/ask-boris/evals");
    let at = -1;
    for (const piece of PIECES) {
      const found = text.indexOf(piece, at + 1);
      expect(found, piece).toBeGreaterThan(at);
      at = found;
    }
    const firstRun = html.indexOf("data-run=");
    expect(html.indexOf('id="disclosures"')).toBeGreaterThan(0);
    expect(html.indexOf('id="disclosures"')).toBeLessThan(firstRun);
    expect(html).toContain("/blob/fixture/ask-boris/evals/DISCLOSURES.md");
  });

  it.each(["20261210T200000Z-fa11ed0", "20261211T080000Z-1234567", "20261210T140000Z-0000002"])("r081_every_run_page_links_them_before_its_scores %s", async (run) => {
    const { html } = await page(`/projects/ask-boris/evals/${run}`);
    const link = html.indexOf('href="/projects/ask-boris/evals#disclosures"');
    expect(link).toBeGreaterThan(0);
    for (const score of ["data-usage", "data-requirements", "data-newer", "data-unreadable"]) {
      const at = html.indexOf(score);
      if (at >= 0) expect(link).toBeLessThan(at);
    }
  });

  it.each(["/projects/odoo-copilot/evals", "/projects/odoo-copilot/evals/20261212T090000Z-0dd0c0f"])("r081_without_the_file_nothing_about_disclosures %s", async (address) => {
    const { html, text } = await page(address);
    expect(html).not.toContain('id="disclosures"');
    expect(html).not.toContain("#disclosures");
    expect(text).not.toMatch(/disclosure/i);
  });
});
