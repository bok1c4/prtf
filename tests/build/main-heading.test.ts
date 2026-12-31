// No requirement of the spec names this. The owner asked for it on 2026-12-31
// after a review of the live site, where 74 pages (projects, eval results and
// privacy) opened with a level-two heading and had no main heading
// (CHANGELOG.md): the first heading of every page is its main heading. A
// document shown inside a page keeps its own headings as written.
import { describe, expect, it } from "vitest";
import { page } from "../support/built-page";

const PAGES = ["/", "/sr", "/blog", "/sr/blog", "/blog/od-koda-do-produkcije", "/resume", "/sr/resume", "/projects", "/sr/projects",
  "/projects/platform", "/sr/projects/platform", "/projects/incident-agent", "/projects/tokos-admin-panel", "/projects/cross-shop",
  "/projects/platform/docs/spec", "/system/docs/architecture", "/projects/cross-shop/docs/readme", "/projects/ask-boris/evals",
  "/projects/evals/evals", "/projects/ask-boris/evals/20261210T101500Z-0123456", "/privacy", "/sr/privacy"];

describe("a page opens with its main heading", () => {
  it.each(PAGES)("the_first_heading_is_the_main_one %s", async (address) => {
    const { status, html } = await page(address);
    expect(status).toBe(200);
    expect(html.match(/<h([1-6])[\s>]/)?.[1]).toBe("1");
  });
});
