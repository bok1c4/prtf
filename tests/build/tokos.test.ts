// R-073 (amended by S-3): the Tokos page is the owner's approved text and
// diagram and nothing else; R-076: nothing private on it.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { tokos } from "@/data/tokos";
import { OUT, page } from "../support/built-page";

const html = (dir: string): string[] =>
  readdirSync(dir).flatMap((n) => (statSync(join(dir, n)).isDirectory() ? html(join(dir, n)) : n.endsWith(".html") ? [join(dir, n)] : []));

describe("the Tokos page", () => {
  it("r073_shows_the_owners_text_in_its_parts", async () => {
    const { status, html: h, text } = await page(`/projects/${tokos.slug}`);
    expect(status).toBe(200);
    expect([...h.matchAll(/data-part="([a-z]+)"/g)].map((m) => m[1])).toEqual(["what", "architecture", "how", "decisions"]);
    expect(text).toContain("When a customer's order is confirmed, it appears on every open panel within moments, with no refresh.");
    expect(text).toContain("An event names the order, rather than carrying it.");
    expect(h).toContain('class="language-mermaid"');
  });

  it("r073_names_no_account_and_links_no_repository", async () => {
    const { html: h } = await page(`/projects/${tokos.slug}`);
    expect(h).not.toMatch(/github\.com\/[^"]*tokos/i);
    expect(h.toLowerCase()).not.toContain("u-stojanovic");
  });

  it("r070_listed_with_the_other_projects", async () => {
    const { html: h } = await page("/projects");
    expect(h).toContain(`href="/projects/${tokos.slug}"`);
  });

  it("r076_private_strings_appear_on_no_page", () => {
    const review = readFileSync("CONTENT_REVIEW.md", "utf8");
    expect(review).toContain("`u-stojanovic`");
    for (const file of html(OUT)) expect(readFileSync(file, "utf8").toLowerCase(), file).not.toContain("u-stojanovic");
  });
});
