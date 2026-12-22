// R-071 to R-075 and R-077, as changed by S-10: each of the owner's other
// repositories in the pin file has a page of R-077's parts taken from its
// README, and a page for each listed file, the README whole first. Built
// from the fixture workspace and tests/fixtures/repos. T-31.
import { describe, expect, it } from "vitest";
import { sitemapAddresses } from "@/app/sitemap";
import { page } from "../support/built-page";

const partsOf = (html: string) => [...html.matchAll(/data-part="([a-z]+)"/g)].map((m) => m[1]);
const between = (html: string, from: string, to?: string) => html.slice(html.indexOf(from), to ? html.indexOf(to) : undefined);
const CROSS = "1".repeat(40);
// A link that opens a new tab says so to a screen reader.
const NEW_TAB = "(?: \\(opens in a new tab\\))?";

describe("an other repository's project page", () => {
  it("r074_a_page_for_each_pin_and_no_other", async () => {
    for (const slug of ["cross-shop", "http-proxy", "pgpkeytypedetector"]) expect((await page(`/projects/${slug}`)).status).toBe(200);
    // MindLockr is in data/work.ts but not in the fixture's pin file.
    expect((await page("/projects/mindlockr")).status).toBe(404);
  });

  it("s10_parts_in_order_taken_from_the_readme", async () => {
    const { html, text } = await page("/projects/cross-shop");
    expect(partsOf(html)).toEqual(["what", "architecture", "how", "decisions", "documents"]);
    expect(text).toContain("cross-shop is a fixture search across two made-up stores. It has a second sentence.");
    expect(text).toContain("The search asks each store and merges the answers.");
    expect(text).toContain("One request per store, in parallel.");
    // "Running it" is not one of the parts; it is on the README's page.
    expect(text).not.toContain("make run");
    expect(html).toContain('data-source="README.md"');
  });

  it("s10_how_it_was_built_leaves_the_diagrams_to_architecture", async () => {
    const { html } = await page("/projects/cross-shop");
    expect(between(html, 'data-part="architecture"', 'data-part="how"').match(/language-mermaid/g)).toHaveLength(1);
    expect(between(html, 'data-part="how"', 'data-part="decisions"')).not.toContain("language-mermaid");
    expect(between(html, 'data-part="how"', 'data-part="decisions"')).toContain("Saved searches");
  });

  it("r077_one_diagram_drawn_the_rest_behind_one_toggle", async () => {
    const arch = between((await page("/projects/http-proxy")).html, 'data-part="architecture"', 'data-part="how"');
    expect(arch.split("<details")[0].match(/language-mermaid/g)).toHaveLength(1);
    expect(arch).toContain('data-more-diagrams="1"');
  });

  it("s10_purpose_is_the_first_sentence_of_what_it_is_on_page_and_card", async () => {
    const { text } = await page("/projects/http-proxy");
    expect(text).toContain("HTTP-Proxy is a fixture chain of proxy hops.");
    const home = (await page("/projects")).html;
    const card = between(home, 'data-card="HTTP-Proxy"');
    const end = card.indexOf("</li>");
    expect(card.slice(0, end)).toContain("HTTP-Proxy is a fixture chain of proxy hops.");
    expect(card.slice(0, end)).not.toContain("It has a second sentence.");
    expect(card.slice(0, end)).toContain('href="/projects/http-proxy"');
  });

  it("s10_without_what_it_is_the_first_section_gives_the_purpose_and_nothing_else_is_shown", async () => {
    const { html, text } = await page("/projects/pgpkeytypedetector");
    expect(text).toContain("PGP Key Type Detector is a fixture tool that names a key's type.");
    expect(text).not.toContain("It has a second sentence.");
    expect(partsOf(html)).toEqual(["documents"]);
  });

  it("s10_documents_folded_with_the_readme_first", async () => {
    const { html } = await page("/projects/cross-shop");
    const docs = between(html, 'data-part="documents"');
    expect(docs).toContain("<details data-documents");
    const files = [...docs.matchAll(/data-file="([^"]+)"/g)].map((m) => m[1]);
    expect(files).toEqual(["README.md", "LEARNINGS.md", "docs/deep/More.md", "docs/notes.md"]);
    expect(docs).toContain('href="/projects/cross-shop/docs/readme"');
  });

  it("r072_names_the_repository_and_the_pinned_commit", async () => {
    const { html, text } = await page("/projects/cross-shop");
    expect(text).toMatch(new RegExp(`bok1c4/cross-shop${NEW_TAB} at commit ${CROSS.slice(0, 7)}`));
    expect(html).toContain('href="https://github.com/bok1c4/cross-shop"');
    expect(html).toContain(`href="https://github.com/bok1c4/cross-shop/blob/${CROSS}/README.md"`);
  });
});

describe("an other repository's files as pages", () => {
  it("r071_the_readme_whole_in_order", async () => {
    const { status, text } = await page("/projects/cross-shop/docs/readme");
    expect(status).toBe(200);
    const order = ["What it is", "cross-shop is a fixture search", "How it works", "Saved searches", "Design decisions", "One request per store, in parallel.", "Running it", "make run"];
    const at = order.map((s) => text.indexOf(s));
    expect(at.every((i) => i >= 0)).toBe(true);
    expect([...at].sort((a, b) => a - b)).toEqual(at);
  });

  it("r071_raw_html_is_shown_as_text", async () => {
    const { html, text } = await page("/projects/cross-shop/docs/readme");
    expect(text).toContain("<b>raw html stays text</b>");
    expect(html).not.toContain("<b>raw html");
  });

  it("r071_each_listed_file_has_a_page_and_no_other", async () => {
    for (const path of ["learnings", "docs/notes", "docs/deep/more"]) {
      const { status, text } = await page(`/projects/cross-shop/docs/${path}`);
      expect(status).toBe(200);
      expect(text).toContain("cross-shop");
    }
    expect((await page("/projects/cross-shop/docs/notlisted")).status).toBe(404);
    expect((await page("/projects/http-proxy/docs/readme")).status).toBe(200);
  });

  it("r072_each_file_page_names_the_repository_and_the_commit", async () => {
    const { html, text } = await page("/projects/cross-shop/docs/docs/notes");
    expect(text).toMatch(new RegExp(`docs/notes\\.md of bok1c4/cross-shop${NEW_TAB} at commit ${CROSS.slice(0, 7)}`));
    expect(html).toContain(`href="https://github.com/bok1c4/cross-shop/blob/${CROSS}/docs/notes.md"`);
    expect(html).toContain('href="https://github.com/bok1c4/cross-shop"');
  });

  it("r071_links_between_listed_files_lead_to_their_pages", async () => {
    const { html } = await page("/projects/cross-shop/docs/readme");
    expect(html).toContain('href="/projects/cross-shop/docs/docs/notes"');
    expect(html).toContain('href="/projects/cross-shop/docs/learnings"');
  });

  it("r075_diagrams_are_drawn", async () => {
    const { html } = await page("/projects/cross-shop/docs/readme");
    expect(html).toContain("language-mermaid");
  });
});

describe("the other repositories elsewhere", () => {
  it("s5_a_repository_not_pinned_stays_a_card", async () => {
    const card = between((await page("/projects")).html, 'data-card="MindLockr"');
    const one = card.slice(0, card.indexOf("</li>"));
    expect(one).toContain("MindLockr is a desktop app for keeping secrets encrypted in a folder on your own disk.");
    expect(one).toContain('href="https://github.com/bok1c4/MindLockr"');
    expect(one).not.toContain('href="/projects/');
  });

  it("r018_the_sitemap_lists_their_pages", () => {
    const addresses = sitemapAddresses();
    for (const a of ["/projects/cross-shop", "/projects/cross-shop/docs/readme", "/projects/cross-shop/docs/docs/deep/more", "/projects/http-proxy", "/projects/pgpkeytypedetector/docs/readme"]) {
      expect(addresses).toContain(a);
    }
  });
});
