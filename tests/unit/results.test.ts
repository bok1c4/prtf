// T-18: reading published eval results (C-010, format version 1). R-028:
// which projects have a list; R-038: a result in a newer format; R-039: a
// result that is missing or breaks the schema; R-040: a list that cannot be
// read. Contract tests: the reader accepts every example of the contract
// and reads it as the contract means it.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { dirSource, makeValidator, projectsWithResults, readIndex, readResults, type IndexEntry } from "@/lib/workspace/results";

const WORKSPACE = join(process.cwd(), "tests/fixtures/workspace");
const CONTRACT = join(WORKSPACE, "evals/contracts");
const EXAMPLES = join(CONTRACT, "examples/c-010");
const validate = makeValidator(readFileSync(join(CONTRACT, "c-010-eval-result.schema.json"), "utf8"));
const source = dirSource(join(process.cwd(), "tests/fixtures/results"));

const ok = (s: ReturnType<typeof readIndex>) => {
  if (s?.state !== "ok") throw new Error(`list not read: ${JSON.stringify(s)}`);
  return s.index;
};

describe("contract C-010", () => {
  it.each(readdirSync(EXAMPLES).filter((f) => f.endsWith(".json")))("c010_every_example_is_accepted %s", (name) => {
    expect(validate(JSON.parse(readFileSync(join(EXAMPLES, name), "utf8")))).toBe(true);
  });

  it("c010_the_example_list_and_its_results_read_as_meant", () => {
    // The examples sit side by side, not in the layout of C010-2, so the
    // list is offered where a results root would hold it.
    const folder = dirSource(EXAMPLES, (path) => path.replace(/^example\//, ""));
    const examples = { files: () => new Set(["example/index.json"]), read: folder.read };
    const index = ok(readIndex(examples, validate, "example"));
    expect(index.runs.map((r) => r.verdict)).toEqual(["did_not_finish", "passed"]);
    expect(index.last_passed).toBe("20261210T101500Z-0123456");
  });

  it.each(readdirSync(EXAMPLES).filter((f) => f.startsWith("result-")))("c010_every_example_result_reads %s", (name) => {
    const doc = JSON.parse(readFileSync(join(EXAMPLES, name), "utf8"));
    const examples = dirSource(EXAMPLES, (path) => path.replace(/^[^/]+\//, ""));
    const entry: IndexEntry = { id: doc.id, file: name, kind: doc.kind, ran_at: doc.ran_at, commit: doc.commit, verdict: doc.verdict };
    expect(readResults(examples, validate, doc.project, [entry]).get(doc.id)).toMatchObject({ state: "ok", result: { id: doc.id } });
  });

  it("c010_the_fixture_copy_matches_the_workspace_when_one_is_fetched", () => {
    const real = join(process.cwd(), ".workspace/main/evals/contracts");
    if (!existsSync(real)) return; // only after a build of the real workspace
    for (const file of ["c-010-eval-result.schema.json", ...readdirSync(join(real, "examples/c-010")).map((f) => `examples/c-010/${f}`)]) {
      expect(readFileSync(join(CONTRACT, file), "utf8"), file).toBe(readFileSync(join(real, file), "utf8"));
    }
  });
});

describe("which projects have results (R-028)", () => {
  it("r028_a_project_with_a_list_has_results_and_others_do_not", () => {
    expect(projectsWithResults(source).sort()).toEqual(["ask-boris", "doc-intake", "evals", "odoo-copilot", "platform"]);
  });

  it("r028_a_project_without_a_folder_has_no_list", () => {
    expect(readIndex(source, validate, "incident-agent")).toBeUndefined();
  });
});

describe("a list (R-029, R-040)", () => {
  it("r029_every_run_in_the_order_of_the_file", () => {
    const index = ok(readIndex(source, validate, "ask-boris"));
    expect(index.runs.map((r) => r.verdict)).toEqual(["did_not_finish", "did_not_finish", "failed", "failed", "passed", "passed", "passed", "did_not_finish"]);
  });

  it("r040_a_list_that_is_not_valid_cannot_be_read", () => {
    expect(readIndex(source, validate, "platform")).toMatchObject({ state: "unreadable", file: "platform/index.json" });
  });

  it("r040_a_list_in_a_format_the_site_does_not_know_cannot_be_read", () => {
    expect(readIndex(source, validate, "doc-intake")).toMatchObject({ state: "unreadable", file: "doc-intake/index.json" });
  });
});

describe("results (R-038, R-039)", () => {
  const index = ok(readIndex(source, validate, "ask-boris"));
  const read = readResults(source, validate, "ask-boris", index.runs);
  const of = (id: string) => read.get(id);

  it("reads_a_finished_and_a_did_not_finish_result", () => {
    expect(of("20261210T101500Z-0123456")).toMatchObject({ state: "ok", result: { verdict: "passed", harness_version: "0.1.0" } });
    expect(of("20261211T080000Z-1234567")).toMatchObject({ state: "ok", result: { verdict: "did_not_finish", reason: "limit_reached" } });
  });

  it("r038_a_result_in_a_newer_format", () => {
    expect(of("20261210T140000Z-0000002")).toEqual({ state: "newer", file: "ask-boris/runs/20261210T140000Z-0000002.json", version: 2 });
  });

  it("r039_a_missing_file", () => {
    expect(of("20261210T150000Z-0000001")).toMatchObject({ state: "unreadable", file: "ask-boris/runs/20261210T150000Z-0000001.json" });
  });

  it("r039_a_file_that_breaks_the_schema", () => {
    expect(of("20261210T130000Z-0000003")).toMatchObject({ state: "unreadable", file: "ask-boris/runs/20261210T130000Z-0000003.json" });
  });

  it("r039_a_result_that_is_not_the_run_its_entry_names", () => {
    const entry: IndexEntry = { ...index.runs[0], id: "20261211T080000Z-7654321" };
    expect(readResults(source, validate, "ask-boris", [entry]).get(entry.id)).toMatchObject({ state: "unreadable" });
  });

  it("r039_a_file_outside_the_project_is_never_read", () => {
    const entry: IndexEntry = { ...index.runs[0], file: "../evals/runs/20261209T090000Z-89abcde.json" };
    expect(readResults(source, validate, "ask-boris", [entry]).get(entry.id)).toMatchObject({ state: "unreadable" });
  });

  it("every_run_of_the_list_is_answered", () => {
    expect([...read.keys()].sort()).toEqual(index.runs.map((r) => r.id).sort());
  });
});

describe("the results branch as a source", () => {
  it("lists_every_file_and_reads_only_those_asked_for_in_one_batch", async () => {
    const { mkdtempSync, writeFileSync, mkdirSync } = await import("node:fs");
    const { tmpdir } = await import("node:os");
    const { execFileSync } = await import("node:child_process");
    const { gitSource } = await import("@/lib/workspace/results");
    const origin = mkdtempSync(join(tmpdir(), "results-origin-"));
    const git = (cwd: string, ...args: string[]) => execFileSync("git", args, { cwd, encoding: "utf8" }).trim();
    git(origin, "init", "-q");
    mkdirSync(join(origin, "p/runs"), { recursive: true });
    writeFileSync(join(origin, "p/index.json"), "{}");
    writeFileSync(join(origin, "p/runs/a.json"), "A");
    git(origin, "add", ".");
    git(origin, "-c", "user.name=t", "-c", "user.email=t@example.invalid", "commit", "-q", "-m", "results");
    const commit = git(origin, "rev-parse", "HEAD");
    // A clone with no files checked out, as the build has it.
    const clone = mkdtempSync(join(tmpdir(), "results-clone-"));
    git(clone, "init", "-q");
    git(clone, "fetch", "-q", origin, commit);
    const source = gitSource(clone, commit);
    expect([...source.files()].sort()).toEqual(["p/index.json", "p/runs/a.json"]);
    // Nothing checked out, and no checkout while reading: read from Git.
    expect(existsSync(join(clone, "p/runs/a.json"))).toBe(false);
    const read = source.read(["p/runs/a.json", "p/runs/missing.json"]);
    expect([...read.entries()]).toEqual([["p/runs/a.json", "A"]]);
    expect(existsSync(join(clone, ".git/index.lock"))).toBe(false);
  });
});

describe("the fetch checks out what the pages need (ADR-0002, R-069)", () => {
  it("every_list_and_the_paged_results_are_checked_out_others_are_not", async () => {
    const { mkdtempSync, writeFileSync, mkdirSync } = await import("node:fs");
    const { tmpdir } = await import("node:os");
    const { execFileSync } = await import("node:child_process");
    const { checkOutResults } = await import("@/scripts/fetch-workspace.mjs");
    const origin = mkdtempSync(join(tmpdir(), "results-origin-"));
    const git = (cwd: string, ...args: string[]) => execFileSync("git", args, { cwd, encoding: "utf8" }).trim();
    git(origin, "init", "-q");
    mkdirSync(join(origin, "p/runs"), { recursive: true });
    const runs = Array.from({ length: 202 }, (_, i) => ({ id: `r${i}`, file: `runs/r${i}.json` }));
    for (const r of runs) writeFileSync(join(origin, "p", r.file), "{}");
    // The last run that passed is the oldest: it keeps its page.
    writeFileSync(join(origin, "p/index.json"), JSON.stringify({ last_passed: "r201", runs }));
    git(origin, "add", ".");
    git(origin, "-c", "user.name=t", "-c", "user.email=t@example.invalid", "commit", "-q", "-m", "results");
    const commit = git(origin, "rev-parse", "HEAD");
    const clone = mkdtempSync(join(tmpdir(), "results-clone-"));
    git(clone, "init", "-q");
    git(clone, "fetch", "-q", origin, commit);
    checkOutResults(clone, commit);
    expect(existsSync(join(clone, "p/index.json"))).toBe(true);
    expect(existsSync(join(clone, "p/runs/r0.json"))).toBe(true);
    expect(existsSync(join(clone, "p/runs/r199.json"))).toBe(true);
    expect(existsSync(join(clone, "p/runs/r200.json"))).toBe(false);
    expect(existsSync(join(clone, "p/runs/r201.json"))).toBe(true);
  });
});
