// R-044 (C-006, rule C006-14): the example questions are read from the file
// ask-boris keeps; a file not in the contract's form gives none.
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { EXAMPLES_FILE, readExamples } from "@/lib/ask/examples";

function workspaceWith(text: string | null): string {
  const dir = mkdtempSync(join(tmpdir(), "ws-"));
  if (text !== null) {
    mkdirSync(join(dir, "ask-boris/sources"), { recursive: true });
    writeFileSync(join(dir, EXAMPLES_FILE), text);
  }
  return dir;
}

describe("example questions (R-044)", () => {
  it("r044_exactly_the_files_questions_in_order", () => {
    expect(readExamples("tests/fixtures/workspace")).toEqual(["Fixture example one?", "Fixture example two?", "Fixture example three?"]);
  });

  it("r044_no_file_or_a_file_out_of_form_gives_none", () => {
    expect(readExamples(workspaceWith(null))).toEqual([]);
    expect(readExamples(workspaceWith("questions: [a, b]\n"))).toEqual([]);
    expect(readExamples(workspaceWith("questions: [a, b, c, d, e, f, g]\n"))).toEqual([]);
    expect(readExamples(workspaceWith(`questions: [a, b, "${"x".repeat(501)}"]\n`))).toEqual([]);
    expect(readExamples(workspaceWith("questions: [a, b, 3]\n"))).toEqual([]);
    expect(readExamples(workspaceWith(": not yaml : [\n"))).toEqual([]);
  });
});
