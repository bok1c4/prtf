// R-079 as S-17 changes it: the portfolio-workspace line's counts, and the
// one-page check of a printed CV.
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { pdfPages } from "@/lib/build/pdf-pages.mjs";
import { countsSentence, registerRows, testFunctions, withCounts } from "@/lib/cv/counts";
import { mergedPullRequests } from "../../scripts/fetch-workspace.mjs";

describe("counts (S-17)", () => {
  it("s17_register_rows_are_ids_in_the_first_cell", () => {
    const text = "| ID | Decision |\n| --- | --- |\n| D-001 | a |\n| D-002 | b |\n| C-001 | c |\nSee D-003 in text.\n";
    expect(registerRows(text, "D")).toBe(2);
    expect(registerRows(text, "C")).toBe(1);
  });

  it("s17_python_and_go_test_functions", () => {
    const dir = mkdtempSync(join(tmpdir(), "ws-"));
    mkdirSync(join(dir, "a/tests"), { recursive: true });
    mkdirSync(join(dir, "node_modules/x"), { recursive: true });
    writeFileSync(join(dir, "a/tests/test_x.py"), "def test_one():\n    pass\nasync def test_two():\n    pass\ndef helper():\n    pass\n");
    writeFileSync(join(dir, "a/x_test.go"), "func TestOne(t *testing.T) {}\nfunc helper() {}\nfunc Test_Two(t *testing.T) {}\n");
    writeFileSync(join(dir, "node_modules/x/test_y.py"), "def test_skipped():\n    pass\n");
    expect(testFunctions(dir)).toBe(4);
  });

  it("s17_the_sentence_rounds_tests_down_and_says_over", () => {
    expect(countsSentence({ prs: 319, decisions: 76, contracts: 16, tests: 1909 })).toBe("319 merged pull requests, 76 recorded decisions, 16 interface contracts and over 1,900 tests so far");
    expect(countsSentence({ prs: 1, decisions: 1, contracts: 1, tests: 1 })).toBe("1 merged pull request, 1 recorded decision, 1 interface contract and 1 test so far");
    expect(countsSentence({ prs: 2, decisions: 0, contracts: 0, tests: 2000 })).toContain("and 2,000 tests so far");
    expect(withCounts("approved; {counts}.", { prs: 2, decisions: 3, contracts: 4, tests: 5 })).toBe("approved; 2 merged pull requests, 3 recorded decisions, 4 interface contracts and 5 tests so far.");
  });

  it("s17_merged_prs_from_github_or_null_when_it_does_not_answer", async () => {
    const ok = async () => new Response(JSON.stringify({ total_count: 321 }), { status: 200 });
    expect(await mergedPullRequests(ok as typeof fetch)).toBe(321);
    expect(await mergedPullRequests((async () => new Response("rate limited", { status: 403 })) as typeof fetch)).toBeNull();
    expect(await mergedPullRequests((async () => { throw new Error("offline"); }) as typeof fetch)).toBeNull();
  });
});

describe("one page (R-079)", () => {
  it("r079_page_objects_counted", () => {
    expect(pdfPages("%PDF /Type /Pages /Kids [] /Type /Page /Type/Page")).toBe(2);
    expect(pdfPages("%PDF /Type /Pages /Type /Page")).toBe(1);
  });
});
