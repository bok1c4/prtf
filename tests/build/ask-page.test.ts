// T-25: the "Ask" page as built, before any script runs. R-042, R-043.
import { describe, expect, it } from "vitest";
import { sitemapAddresses } from "@/app/sitemap";
import { page } from "../support/built-page";

describe("the Ask page", () => {
  it("r042_a_field_and_a_control_to_send", async () => {
    const { status, html } = await page("/ask");
    expect(status).toBe(200);
    expect(html).toMatch(/<textarea[^>]*id="question"/);
    expect(html).toContain("data-send");
  });

  it("r043_the_limit_before_any_question", async () => {
    const { text } = await page("/ask");
    expect(text).toContain("10 questions a day, shared with every demo on the site.");
    expect(text).toContain("A follow-up counts as a question.");
    expect(text).toContain("The count starts again at 00:00 UTC.");
  });

  it("r043_english_only_about_the_owners_work", async () => {
    const { text } = await page("/ask");
    expect(text).toContain("It answers in English, and only about Boris's work.");
  });

  it("r043_says_what_is_kept_before_any_question", async () => {
    const { html, text } = await page("/ask");
    expect(text).toContain("Questions and answers are kept for 14 days so Boris can check the answers are right, sometimes with the help of an AI assistant. Your address is not kept. Please don't include personal details. To have a question deleted, write through the contact page with roughly what you asked and when.");
    expect(text).not.toContain("is not kept:");
    const before = html.slice(html.indexOf("data-before-asking"), html.indexOf("</ul>", html.indexOf("data-before-asking")));
    expect(before).toContain('href="/#contact"');
  });

  it("r043_links_to_the_eval_results_and_privacy", async () => {
    const { html } = await page("/ask");
    expect(html).toContain('href="/projects/ask-boris/evals"');
    expect(html).toContain('href="/privacy"');
  });

  it("r044_exactly_the_files_example_questions", async () => {
    const { html } = await page("/ask");
    const offered = [...html.matchAll(/data-example[^>]*>([^<]+)</g)].map((m) => m[1]);
    expect(offered).toEqual(["Fixture example one?", "Fixture example two?", "Fixture example three?"]);
  });

  it("r018_the_sitemap_lists_it", () => {
    expect(sitemapAddresses()).toContain("/ask");
  });
});

describe("the demo link (R-008, as amendment S-13 places it)", () => {
  it("r008_ask_boris_links_its_demo_in_its_first_part", async () => {
    const { html } = await page("/projects/ask-boris");
    const first = html.slice(html.indexOf('aria-labelledby="status-title"'), html.indexOf('data-part="'));
    expect(first).toContain('data-demo-link');
    expect(first).toMatch(/href="\/ask"[^>]*data-demo-link|data-demo-link[^>]*href="\/ask"/);
  });

  it.each(["platform", "evals", "site", "odoo-copilot", "doc-intake", "incident-agent", "cross-shop"])("r008_no_demo_link_on %s", async (project) => {
    expect((await page(`/projects/${project}`)).html).not.toContain("data-demo-link");
  });
});
