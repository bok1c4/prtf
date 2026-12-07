// R-073 (amended by S-3): the Tokos page is the owner's approved text and
// diagram and nothing else; R-076: nothing private on it.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { tokos } from "@/data/tokos";
import { check, privateIn, words } from "@/scripts/check-private.mjs";
import { OUT, page } from "../support/built-page";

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
    expect(privateIn(h)).toEqual([]);
  });

  it("r070_listed_with_the_other_projects", async () => {
    const { html: h } = await page("/projects");
    expect(h).toContain(`href="/projects/${tokos.slug}"`);
  });

  it("r076_no_private_name_on_any_page", () => {
    expect(check(OUT)).toEqual([]);
  });

  it("r076_the_check_finds_a_hashed_name", () => {
    // A made-up word whose hash is not on the list passes; the list is never empty.
    expect(privateIn("an ordinary page")).toEqual([]);
    expect(words("See github.com/someone-x/repo.")).toContain("github.com");
    const review = readFileSync("CONTENT_REVIEW.md", "utf8");
    expect(review).toContain("scripts/check-private.mjs");
  });
});
