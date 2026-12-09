// R-022 (changed by S-16): a privacy note names the page-view counts and who
// collects them, says a conversation lives only in the browser and what the
// service keeps of a question, and every page's footer links to it; no page
// says questions or answers are not kept.
import { readdirSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { describe, expect, it } from "vitest";
import { OUT, page } from "../support/built-page";

const QUESTIONS_TO_ASK_BORIS =
  "The service that answers keeps each question and its answer for 14 days, so Boris can check the answers are right, sometimes with the help of an AI assistant. It keeps the question as you typed it, the question rewritten for searching (which may repeat words of your earlier questions in the same conversation), the answer and its sources, and the hour, and nothing that identifies you: not your address, nor anything derived from it. After 14 days they are deleted. To have one deleted sooner, write through the contact page with roughly what you asked and when. The site itself sends your questions nowhere else.";

/** Every page the site writes itself: documents shown from other projects' files are theirs. */
function ownPages(dir = OUT): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return entry.name === "docs" || entry.name === "_next" ? [] : ownPages(path);
    return entry.name.endsWith(".html") ? ["/" + relative(OUT, path).split(sep).join("/")] : [];
  });
}

describe("privacy note", () => {
  it("r022_names_the_counts_and_who_collects_them", async () => {
    const { status, text } = await page("/privacy");
    expect(status).toBe(200);
    expect(text).toContain("Vercel");
    expect(text).toContain("counts page views");
  });

  it("r022_says_the_conversation_lives_in_the_browser", async () => {
    const { text } = await page("/privacy");
    expect(text).toContain("The conversation lives only in the open page in your browser.");
  });

  it("r022_says_what_the_service_keeps_of_a_question", async () => {
    const { html, text } = await page("/privacy");
    expect(text).toContain("Questions to ask-boris");
    expect(text).toContain(QUESTIONS_TO_ASK_BORIS);
    expect(html).toContain('href="/#contact"');
  });

  it("s16_no_page_says_questions_or_answers_are_not_kept", async () => {
    const pages = ownPages();
    expect(pages.length).toBeGreaterThan(10);
    for (const file of pages) {
      const { text } = await page(file.replace(/(index)?\.html$/, ""));
      expect(text, file).not.toMatch(/nothing is kept|(question|answer|conversation)s?[^.]{0,40}\b(is|are) not (kept|stored)/i);
    }
  });

  it.each(["/", "/resume", "/projects", "/projects/evals", "/system/docs/readme", "/privacy", "/nothing-here"])("r022_footer_links_privacy %s", async (address) => {
    const footer = (await page(address)).html.match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? "";
    expect(footer).toContain('href="/privacy"');
  });
});
