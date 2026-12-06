// R-022: a privacy note names the page-view counts and who collects them,
// says questions and answers are not stored and a conversation lives only
// in the browser, and every page's footer links to it.
import { describe, expect, it } from "vitest";
import { page } from "../support/built-page";

describe("privacy note", () => {
  it("r022_names_the_counts_and_who_collects_them", async () => {
    const { status, text } = await page("/privacy");
    expect(status).toBe(200);
    expect(text).toContain("Vercel");
    expect(text).toContain("counts page views");
  });

  it("r022_states_the_two_facts_about_questions", async () => {
    const { text } = await page("/privacy");
    expect(text).toContain("are not stored");
    expect(text).toContain("The conversation lives only in the open page in your browser.");
  });

  it.each(["/", "/resume", "/projects", "/projects/evals", "/system/docs/readme", "/privacy", "/nothing-here"])("r022_footer_links_privacy %s", async (address) => {
    const footer = (await page(address)).html.match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? "";
    expect(footer).toContain('href="/privacy"');
  });
});
