// R-002: the home page shows, before any other section, an introduction to
// the AI portfolio that links to the projects list. R-001 is in
// static-export.test.ts.
import { describe, expect, it } from "vitest";
import { portfolio } from "@/data/portfolio";
import { page } from "../support/built-page";

describe("home page", () => {
  it("r002_first_section_is_the_ai_portfolio_with_a_link_to_projects", async () => {
    const main = (await page("/")).html.match(/<main[\s\S]*<\/main>/)?.[0] ?? "";
    const firstSection = main.match(/<section[\s\S]*?<\/section>/)?.[0] ?? "";
    expect(firstSection).toContain('id="portfolio"');
    expect(firstSection).toContain(portfolio.heading);
    expect(firstSection).toContain('href="/projects"');
    expect(main.indexOf('id="portfolio"')).toBeLessThan(main.indexOf('id="terminal-input"'));
  });

  it("r002_wording_is_the_approved_text", async () => {
    const { text } = await page("/");
    expect(text).toContain(portfolio.text);
    expect(portfolio.text).not.toMatch(/—/); // no em dash, the site's copy rule
  });
});
