// S-11: the e-commerce platform, SnapSyncAi and Insightify; Insightify is one
// project of three repositories. In the fixture, website-scraper and
// Message-Queue are pinned, and Insightify, toy_store and SnapSyncAi are not.
import { describe, expect, it } from "vitest";
import { getProject } from "@/data/projects";
import { page } from "../support/built-page";

/** The one card whose data-card is `name`, as HTML. */
async function card(name: string): Promise<string> {
  const { html } = await page("/projects");
  const start = html.indexOf(`data-card="${name}"`);
  expect(start).toBeGreaterThan(-1);
  return html.slice(start, html.indexOf("</li>", start));
}

describe("Insightify, one project of three repositories", () => {
  it("s11_one_card_links_the_page_of_each_pinned_repository", async () => {
    const c = await card("Insightify");
    expect(c).toContain('href="/projects/website-scraper"');
    expect(c).toContain('href="/projects/message-queue"');
    // Insightify's own repository is not pinned in the fixture: no page to link.
    expect(c).not.toContain('href="/projects/insightify"');
  });

  it("s11_the_card_keeps_its_sentence_until_insightify_is_pinned", async () => {
    expect(await card("Insightify")).toContain(getProject("insightify")!.problem);
  });

  it("s11_no_other_card_names_its_repositories", async () => {
    const { html } = await page("/projects");
    expect(html).not.toContain('data-card="Message-Queue"');
    expect(html).not.toMatch(/data-card="[^"]*website-scraper[^"]*"/);
  });

  it("s11_a_repository_page_names_the_project_and_links_the_others", async () => {
    const { html, text } = await page("/projects/website-scraper");
    expect(html).toContain('data-part-of="Insightify"');
    expect(text).toMatch(/Part of Insightify ?, with Message-Queue ?\./);
    const line = html.slice(html.indexOf('data-part-of="Insightify"'), html.indexOf("</p>", html.indexOf('data-part-of="Insightify"')));
    expect(line).toContain('href="/projects/message-queue"');
  });

  it("s11_a_repository_of_no_project_says_nothing_of_one", async () => {
    expect((await page("/projects/cross-shop")).html).not.toContain("data-part-of");
  });
});

describe("the e-commerce platform and SnapSyncAi before they are pinned", () => {
  it("s11_the_toy_store_is_a_card_with_its_repository_until_pinned", async () => {
    const c = await card("E-commerce platform (university project)");
    expect(c).toContain(getProject("ecommerce-platform")!.problem);
    expect(c).toContain('href="https://github.com/bok1c4/toy_store"');
    expect(c).not.toContain('href="/projects/');
  });

  it("s11_a_private_repository_has_no_repository_link", async () => {
    const c = await card("SnapSyncAi: AI image-editing SaaS");
    expect(c).toContain(getProject("snapsyncai")!.problem);
    expect(c).not.toContain("github.com");
  });
});
