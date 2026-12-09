// R-016 (navigation reaches every new page), R-017 (fixed addresses; a
// missing page links on), R-018 (the sitemap lists every page). Built from
// the fixture workspace.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { OUT, page } from "../support/built-page";

const SAMPLE = ["/", "/resume", "/projects", "/projects/evals", "/projects/ask-boris/docs/brief", "/system", "/system/docs/decisions", "/nothing-here"];

describe("navigation", () => {
  it.each(SAMPLE)("r016_every_page_links_projects_and_system %s", async (address) => {
    const nav = (await page(address)).html.match(/<nav aria-label="Primary"[\s\S]*?<\/nav>/)?.[0] ?? "";
    expect(nav).toContain('href="/projects"');
    expect(nav).toContain('href="/system"');
  });

  it.each([...SAMPLE, "/ask"])("r016_slice_3_every_page_links_the_ask_page %s", async (address) => {
    const nav = (await page(address)).html.match(/<nav aria-label="Primary"[\s\S]*?<\/nav>/)?.[0] ?? "";
    expect(nav).toContain('href="/ask"');
  });
});

describe("missing pages", () => {
  it("r017_missing_page_answers_not_found_with_a_link_to_projects", async () => {
    const { status, html } = await page("/projects/ask-boris/docs/renamed-file");
    expect(status).toBe(404);
    expect(html).toContain('href="/projects"');
  });
});

describe("sitemap", () => {
  const sitemap = readFileSync(join(OUT, "sitemap.xml"), "utf8");
  const addresses = [...sitemap.matchAll(/<loc>https:\/\/bok1c4\.com([^<]*)<\/loc>/g)].map((m) => m[1] || "/");

  it("r018_sitemap_lists_the_new_pages", () => {
    for (const address of ["/", "/resume", "/projects", "/projects/incident-agent", "/system", "/system/docs/readme", "/projects/ask-boris/docs/docs/adr/0001-example", "/projects/ask-boris/evals", "/projects/platform/evals", "/projects/ask-boris/evals/20261210T200000Z-fa11ed0"]) {
      expect(addresses).toContain(address);
    }
  });

  it("r018_every_sitemap_address_answers", async () => {
    for (const address of addresses) expect((await page(address)).status, address).toBe(200);
  });
});
