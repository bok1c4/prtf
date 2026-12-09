// R-010 (a document is shown as written), R-013 (links between documents),
// R-014 (decision and contract numbers are links), R-064 (text from outside
// is never run).
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { listDocuments } from "@/lib/workspace/documents";
import { registerIds, renderMarkdown, rewriteUrl, type RenderContext } from "@/lib/workspace/markdown";

const ROOT = "tests/fixtures/workspace";
const FILE = "ask-boris/docs/markdown-cases.md";
const source = readFileSync(`${ROOT}/${FILE}`, "utf8");
const context: RenderContext = {
  file: FILE,
  commit: "abc123",
  addresses: new Map(listDocuments(ROOT).map((d) => [d.file, d.address])),
  knownIds: registerIds("| D-001 | x |\n| D-002 | y |", "| C-002 | z |"),
  exists: (path) => ["ask-boris/contracts/c-006-example.schema.json", "ask-boris/ask_boris"].includes(path),
};
const html = renderMarkdown(source, context);
const text = html.replace(/<[^>]+>/g, " ").replace(/&#x3C;/g, "<").replace(/&quot;/g, '"').replace(/&#x26;/g, "&").replace(/\s+/g, " ");

describe("a document as a page", () => {
  it("r010_every_line_of_content_is_shown_in_order", () => {
    const expected = ["Every kind of content", "A table", "Column one", "cell a1", "cell b2", "first item", "nested item",
      "numbered two", "func main() {", 'fmt.Println("line two of the code")', "flowchart LR", "a --> b", "Things that must not run"];
    let at = 0;
    for (const piece of expected) {
      const found = text.indexOf(piece.replace(/>/g, ">"), at);
      expect(found, piece).toBeGreaterThanOrEqual(at);
      at = found;
    }
  });

  it("r010_headings_get_github_anchors", () => {
    expect(html).toContain('<h2 id="a-table">A table</h2>');
  });

  it("r012_mermaid_block_is_marked_for_drawing", () => {
    expect(html).toContain('<code class="language-mermaid">flowchart LR');
  });

  it("r013_link_to_a_document_leads_to_its_page", () => {
    expect(html).toContain('href="/projects/ask-boris/docs/brief"');
    expect(html).toContain('href="/projects/ask-boris/docs/docs/design#design-ask-boris"');
    expect(html).toContain('href="/system/docs/decisions"');
    expect(html).toContain('href="#a-table"');
  });

  it("r013_link_to_another_file_leads_to_github_at_the_commit", () => {
    expect(html).toContain('href="https://github.com/bok1c4/portfolio-workspace/blob/abc123/ask-boris/contracts/c-006-example.schema.json"');
    expect(html).toContain('href="https://github.com/bok1c4/portfolio-workspace/tree/abc123/ask-boris/ask_boris"');
    expect(html).toContain('href="https://bok1c4.com"');
  });

  it("r014_known_ids_link_to_their_register_row", () => {
    expect(html).toContain('<a href="/system/docs/decisions#d-001">D-001</a>');
    expect(html).toContain('<a href="/system/docs/contracts#c-002">C-002</a>');
  });

  it("r014_unknown_ids_code_and_existing_links_stay_as_they_are", () => {
    expect(html).not.toContain("#d-999");
    expect(html).toContain("<code>D-001</code>");
    expect(html).toContain('<a href="https://example.com">D-001</a>');
  });

  it("r014_register_rows_get_anchors", () => {
    const register = renderMarkdown("| ID | Decision |\n| --- | --- |\n| D-047 | limit |\n", { ...context, file: "shared/DECISIONS.md" });
    expect(register).toContain('<tr id="d-047">');
  });

  it("r064_raw_html_is_shown_as_text_and_never_runs", () => {
    expect(html).not.toMatch(/<script/i);
    expect(html).not.toMatch(/<b onclick/i);
    // As text it is escaped; no element carries the attribute.
    expect(html).not.toMatch(/<[a-z][^>]*\son[a-z]+=/i);
    expect(text).toContain('<script>alert("raw html")</script>');
    expect(text).toContain("<b onclick=");
  });

  it("r064_unsafe_links_are_text_and_images_are_links", () => {
    expect(html).not.toContain("javascript:");
    expect(html).not.toMatch(/<img/i);
    expect(html).toContain('href="https://github.com/bok1c4/portfolio-workspace/tree/abc123/ask-boris/docs/picture.png"');
  });

  it("r025_a_badge_inside_a_link_is_the_links_text", () => {
    const out = renderMarkdown("[![ci](https://example.com/badge.svg)](https://example.com/ci)", context);
    expect(out).toContain('<a href="https://example.com/ci">ci</a>');
    expect(out.match(/<a /g)).toHaveLength(1);
  });

  it("r013_link_out_of_the_workspace_is_text", () => {
    expect(rewriteUrl("../../../../etc/passwd", context)).toBeNull();
    expect(rewriteUrl("//evil.example/x", context)).toBeNull();
  });
});
