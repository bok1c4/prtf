// R-003 (purposes for the projects list), R-009 (documents as pages),
// R-017 (fixed addresses), R-068 (pages only from the named sources).
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { addressOf, listDocuments, readDocument } from "@/lib/workspace/documents";
import { PROJECTS, firstSentence, readPurposes } from "@/lib/workspace/projects";

const ROOT = "tests/fixtures/workspace";
const docs = listDocuments(ROOT);
const files = docs.map((d) => d.file);

describe("documents the site shows", () => {
  it("r009_lists_the_named_files_of_each_project", () => {
    expect(files).toEqual(expect.arrayContaining([
      "platform/BRIEF.md", "platform/SPEC.md", "platform/STATUS.md", "platform/CHANGELOG.md", "platform/OPEN_QUESTIONS.md",
      "ask-boris/docs/design.md", "ask-boris/docs/adr/0001-Example.md", "ask-boris/contracts/c-006-example.md",
    ]));
  });

  it("r009_lists_shared_documents_and_the_readme", () => {
    expect(docs.filter((d) => d.owner === "system").map((d) => d.file)).toEqual([
      "README.md", "shared/ARCHITECTURE.md", "shared/CONTRACTS.md", "shared/CONVENTIONS.md", "shared/DECISIONS.md", "shared/OPEN_QUESTIONS.md",
    ]);
  });

  it("r009_no_page_for_claude_md", () => {
    expect(files.filter((f) => f.endsWith("CLAUDE.md"))).toEqual([]);
  });

  it("r068_nothing_outside_the_named_places", () => {
    expect(files).not.toContain("ask-boris/ask_boris/notes.md");
    expect(files.filter((f) => !f.endsWith(".md"))).toEqual([]);
    expect(() => readDocument(ROOT, docs, "ask-boris/ask_boris/service.py")).toThrow();
    expect(() => readDocument(ROOT, docs, "CLAUDE.md")).toThrow();
  });

  it("r017_document_addresses_follow_the_scheme", () => {
    expect(addressOf("ask-boris", "ask-boris/docs/adr/0003-example.md")).toBe("/projects/ask-boris/docs/docs/adr/0003-example");
    expect(addressOf("site", "site/BRIEF.md")).toBe("/projects/site/docs/brief");
    expect(addressOf("system", "shared/DECISIONS.md")).toBe("/system/docs/decisions");
    expect(addressOf("system", "README.md")).toBe("/system/docs/readme");
    expect(docs.find((d) => d.file === "ask-boris/docs/adr/0001-Example.md")?.address).toBe("/projects/ask-boris/docs/docs/adr/0001-example");
  });

  it("r017_two_files_may_not_share_an_address", () => {
    expect(new Set(docs.map((d) => d.address)).size).toBe(docs.length);
  });
});

describe("projects and their purposes", () => {
  it("r003_seven_projects", () => {
    expect(PROJECTS).toEqual(["platform", "evals", "site", "ask-boris", "odoo-copilot", "doc-intake", "incident-agent"]);
  });

  it("r003_purpose_is_the_first_sentence_of_the_readme_row", () => {
    const purposes = readPurposes(readFileSync(`${ROOT}/README.md`, "utf8"));
    expect(purposes.evals).toBe("Fixture project evals, made up for the tests.");
    expect(purposes["incident-agent"]).toBeNull();
    expect(firstSentence("One: two, three. Four.")).toBe("One: two, three.");
  });
});
