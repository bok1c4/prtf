// R-016 (navigation reaches every new page), R-017 (fixed addresses; a
// missing page links on), R-018 (the sitemap lists every page). Built from
// the fixture workspace.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { OUT, page } from "../support/built-page";

const SAMPLE = ["/", "/resume", "/projects", "/projects/evals", "/projects/ask-boris/docs/brief", "/projects/portfolio-workspace", "/system/docs/decisions", "/nothing-here"];

describe("navigation (R-016 as S-20 changes it)", () => {
  it.each(SAMPLE)("r016_top_bar_links_the_blog_and_the_cv %s", async (address) => {
    const nav = (await page(address)).html.match(/<nav[^>]*aria-label="Primary"[\s\S]*?<\/nav>/)?.[0] ?? "";
    expect(nav).toContain('href="/blog"');
    expect(nav).toContain('href="/resume"');
    expect(nav).not.toContain('href="/ask"');
  });

  it.each([...SAMPLE, "/blog", "/sr", "/sr/blog", "/sr/resume"])("r016_every_footer_links_projects_and_privacy %s", async (address) => {
    const footer = (await page(address)).html.match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? "";
    const prefix = address.startsWith("/sr") ? "/sr" : "";
    for (const target of ["/projects", "/privacy"]) expect(footer).toContain(`href="${prefix}${target}"`);
  });
});

it("r083_serbian_navigation_stays_in_the_language", async () => {
  const nav = (await page("/sr/blog")).html.match(/<nav[^>]*aria-label="Glavna navigacija"[\s\S]*?<\/nav>/)?.[0] ?? "";
  expect(nav).toContain('href="/sr/blog"');
  expect(nav).toContain('href="/sr/resume"');
  expect(nav).toContain('href="/blog"');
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
    for (const address of ["/", "/resume", "/projects", "/projects/incident-agent", "/system/docs/readme", "/projects/platform/evals", "/projects/ask-boris", "/projects/ask-boris/evals", "/blog", "/sr", "/sr/blog", "/sr/projects", "/system/docs/architecture", "/blog/kako-projekti-rade-zajedno"]) {
      expect(addresses).toContain(address);
    }
    for (const address of ["/ask", "/system", "/sr/system", "/projects/portfolio-workspace", "/blog/knowledge.json", "/blog/ask-boris-eksperiment"]) expect(addresses).not.toContain(address);
  });

  it("r018_every_sitemap_address_answers", async () => {
    for (const address of addresses) expect((await page(address)).status, address).toBe(200);
  });
});
