// R-077: a key decision is its record's title and the first sentence of its
// "Decision" section. A decision that has no first sentence shows its title
// alone.
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import type { Document } from "@/lib/workspace/documents";
import { decisions } from "@/lib/workspace/overview";

function decisionOf(body: string, title = "ADR-0001: Example decision") {
  const root = mkdtempSync(join(tmpdir(), "overview-"));
  const file = "example/docs/adr/0001-example.md";
  mkdirSync(join(root, "example/docs/adr"), { recursive: true });
  writeFileSync(join(root, file), `# ${title}\n\n## Context\n\nWhy.\n\n## Decision\n\n${body}\n\n## Consequences\n\nNone.\n`);
  const documents = [{ file, address: "/projects/example/docs/docs/adr/0001-example" }] as Document[];
  return decisions(root, documents, "example")[0];
}

describe("a key decision", () => {
  it("r077_first_sentence_of_the_decision", () => {
    expect(decisionOf("Use the example store. A second sentence.").decision).toBe("Use the example store.");
  });

  it("r077_a_decision_that_opens_with_a_list_shows_no_text", () => {
    expect(decisionOf("1. **Write tools store, they never write.** Every tool stores a proposal.\n2. Second.").decision).toBe("");
    expect(decisionOf("1. Run the dry run on the original file.\n2. Second.").decision).toBe("");
    expect(decisionOf("- First point.\n- Second point.").decision).toBe("");
    expect(decisionOf("* First point.").decision).toBe("");
  });

  it("r077_a_decision_that_opens_with_a_block_shows_no_text", () => {
    expect(decisionOf("| Field | Meaning |\n| --- | --- |\n| a | b. |").decision).toBe("");
    expect(decisionOf("> A quoted line.").decision).toBe("");
    expect(decisionOf("```yaml\nkey: value.\n```").decision).toBe("");
    expect(decisionOf("### A heading.").decision).toBe("");
  });

  it("r077_a_sentence_that_leads_into_a_list_shows_no_text", () => {
    expect(decisionOf("The gate has two jobs:\n\n1. One.\n2. Two.").decision).toBe("");
  });

  it("r077_a_sentence_that_starts_with_a_number_is_kept", () => {
    expect(decisionOf("1,000 writes a day is the limit. More.").decision).toBe("1,000 writes a day is the limit.");
  });

  it("r077_a_title_drops_its_number_and_code_marks", () => {
    expect(decisionOf("Text.", "ADR-0007: One job may write the branch `eval-results`").title).toBe("One job may write the branch eval-results");
  });
});
