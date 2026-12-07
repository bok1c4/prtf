// R-077: a project page leads with the idea and the architecture, each part
// taken whole from a named document, the documents folded at the end.
// Built from the fixture workspace.
import { describe, expect, it } from "vitest";
import { page } from "../support/built-page";

const partsOf = (html: string) => [...html.matchAll(/data-part="([a-z]+)"/g)].map((m) => m[1]);

describe("a project page", () => {
  it("r077_parts_in_order", async () => {
    const { html } = await page("/projects/ask-boris");
    expect(partsOf(html)).toEqual(["what", "architecture", "how", "decisions", "documents"]);
  });

  it("r077_each_part_is_the_named_documents_text", async () => {
    const { html, text } = await page("/projects/ask-boris");
    expect(text).toContain("Fixture purpose of ask-boris: it answers questions in the fixture. It has a second paragraph.");
    expect(text).not.toContain("Not shown on the project page.");
    expect(text).toContain("Fixture summary: the service has two parts.");
    expect(html).toContain('data-source="ask-boris/BRIEF.md"');
    expect(html).toContain('data-source="ask-boris/docs/design.md"');
  });

  it("r077_one_diagram_shown_the_rest_behind_one_toggle", async () => {
    const { html } = await page("/projects/ask-boris");
    const arch = html.slice(html.indexOf('data-part="architecture"'), html.indexOf('data-part="how"'));
    const before = arch.split("<details")[0];
    expect(before.match(/language-mermaid/g)).toHaveLength(1);
    expect(arch).toContain('data-more-diagrams="2"');
    expect(arch).toContain("A question");
    expect(arch).not.toContain("(R-001)");
  });

  it("r077_key_decision_is_title_and_first_sentence", async () => {
    const { html, text } = await page("/projects/ask-boris");
    expect(html).toContain('href="/projects/ask-boris/docs/docs/adr/0001-example"');
    expect(text).toContain("Example decision");
    expect(text).toContain("Use the example store, one per environment.");
    expect(text).not.toContain("A second sentence is not shown.");
  });

  it("r077_documents_are_folded", async () => {
    const { html } = await page("/projects/ask-boris");
    expect(html).toMatch(/<details data-documents="true">/);
    expect(html).not.toMatch(/<details[^>]*data-documents[^>]*open/);
  });

  it("r077_brief_only_project_shows_what_it_is_and_nothing_more", async () => {
    const { html, text } = await page("/projects/evals");
    expect(partsOf(html)).toEqual(["what", "documents"]);
    expect(text).toContain("Fixture purpose of evals, a project with only a brief.");
  });
});
