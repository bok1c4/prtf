// R-077 as changed by S-10: the parts of an other repository's page, each
// from a section of its README.
import { describe, expect, it } from "vitest";
import { plainText, repositoryParts } from "@/lib/workspace/repository-page";

const README = `# Example

Intro line.

## What it is

Example (\`ex\`) is a tool over [Some API](https://example.com) and **two** stores. More.

## How it works

Text before.

\`\`\`mermaid
flowchart LR
  a --> b
\`\`\`

Text after.

## Design decisions

- One.
`;

describe("an other repository's parts", () => {
  it("s10_purpose_is_the_first_sentence_as_plain_text", () => {
    expect(repositoryParts(README).purpose).toBe("Example (ex) is a tool over Some API and two stores.");
  });

  it("s10_purpose_falls_back_to_the_first_section", () => {
    expect(repositoryParts("# T\n\n## Overview\n\nT is a tool. Second.\n\n- a list\n").purpose).toBe("T is a tool.");
    expect(repositoryParts("# T\n\nNo sections.\n").purpose).toBeNull();
  });

  it("s10_how_it_works_without_its_diagrams", () => {
    const parts = repositoryParts(README);
    expect(parts.howItWorks).toBe("Text before.\n\nText after.");
    expect(parts.diagrams).toHaveLength(1);
    expect(parts.diagrams[0].title).toBe("How it works");
  });

  it("r077_a_missing_section_is_left_out", () => {
    const parts = repositoryParts("# T\n\n## What it is\n\nT is a tool.\n");
    expect(parts.howItWorks).toBeNull();
    expect(parts.decisions).toBeNull();
    expect(parts.diagrams).toEqual([]);
  });

  it("s10_plain_text_keeps_words_and_drops_marks", () => {
    expect(plainText("a *b* _c_ snake_case_name `d` [e](f)")).toBe("a b c snake_case_name d e");
  });
});
