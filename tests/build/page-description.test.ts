// R-086 (S-23): every page of the site's own says what it is, to a search
// engine and to a site that shows a link's preview: its own title, its own
// address and the share image.
import { describe, expect, it } from "vitest";
import { page } from "../support/built-page";

const meta = (html: string, name: string) =>
  html.match(new RegExp(`<meta (?:property|name)="${name}" content="([^"]*)"`))?.[1]?.replace(/&amp;/g, "&").replace(/&#x27;/g, "'");
const SITE = "https://bok1c4.com";

const PAGES = ["/", "/sr", "/blog", "/sr/blog", "/blog/od-koda-do-produkcije", "/sr/blog/od-koda-do-produkcije", "/resume", "/sr/resume",
  "/resume/backend", "/sr/resume/backend", "/projects", "/sr/projects", "/projects/platform", "/projects/tokos-admin-panel", "/privacy", "/sr/privacy"];

describe("a page describes itself (R-086)", () => {
  it.each(PAGES)("r086_own_title_address_and_share_image %s", async (address) => {
    const { html } = await page(address);
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    expect(canonical).toBe(address === "/" ? SITE : `${SITE}${address}`);
    expect(meta(html, "og:url")).toBe(canonical);
    expect(meta(html, "og:image")).toMatch(/\/opengraph-image/);
    expect(meta(html, "twitter:card")).toBe("summary_large_image");
    expect(meta(html, "twitter:image")).toMatch(/\/opengraph-image/);
    expect(meta(html, "og:locale")).toBe(address.startsWith("/sr") ? "sr_RS" : "en_US");
    expect(meta(html, "description")?.length).toBeGreaterThan(40);
    expect(meta(html, "og:title")).toBe(meta(html, "twitter:title"));
    if (address !== "/") {
      const home = await page("/");
      expect(meta(html, "og:title"), "not the site's title").not.toBe(meta(home.html, "og:title"));
    }
  });

  it("r086_r083_a_page_in_two_languages_names_a_default", async () => {
    for (const address of PAGES.filter((address) => address !== "/projects/platform")) {
      expect((await page(address)).html, address).toMatch(/<link rel="alternate" hrefLang="x-default" href="https:\/\/bok1c4\.com/i);
    }
  });

  it("r086_an_article_says_when_it_was_written_and_where_it_sits", async () => {
    const { html } = await page("/blog/od-koda-do-produkcije");
    expect(meta(html, "og:type")).toBe("article");
    expect(meta(html, "article:published_time")).toMatch(/^2026-12-\d\d/);
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((found) => [JSON.parse(found[1])].flat());
    const types = blocks.map((block) => block["@type"]);
    for (const type of ["Person", "WebSite", "BlogPosting", "BreadcrumbList"]) expect(types).toContain(type);
    expect((await page("/blog")).html).toContain('"@type":"Blog"');
  });
});
