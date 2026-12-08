// R-069 (T-22): a list of more than 200 runs gives a page to the newest 200
// and to the last run that passed; every older run stays in the history,
// with its date, commit, verdict, reason and a link to its file, and its
// file is not read.
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { buildHistory } from "@/lib/workspace/evals";
import { dirSource, makeValidator, type ResultsSource } from "@/lib/workspace/results";

const CONTRACT = join(process.cwd(), "tests/fixtures/workspace/evals/contracts");
const validate = makeValidator(readFileSync(join(CONTRACT, "c-010-eval-result.schema.json"), "utf8"));
const finished = JSON.parse(readFileSync(join(CONTRACT, "examples/c-010/result-passed.json"), "utf8"));
const stopped = JSON.parse(readFileSync(join(CONTRACT, "examples/c-010/result-did-not-finish.json"), "utf8"));

/** A results root with `n` runs of project "p", newest first; the oldest
 *  did not finish, and `lastPassed` names the run at that position. */
function root(n: number, lastPassedAt: number) {
  const dir = mkdtempSync(join(tmpdir(), "older-results-"));
  mkdirSync(join(dir, "p/runs"), { recursive: true });
  const runs = Array.from({ length: n }, (_, i) => {
    const t = new Date(Date.UTC(2026, 0, 1) + (n - i) * 3600_000).toISOString().replace(/\.\d+Z$/, "Z");
    const id = `${t.replace(/[-:]/g, "")}-${(0x1000000 + i).toString(16).slice(-7)}`;
    const commit = id.slice(-7).padEnd(40, "0");
    const oldest = i === n - 1;
    const doc = { ...(oldest ? stopped : finished), project: "p", id, commit, ran_at: t, ...(oldest ? {} : { verdict: i === lastPassedAt ? "passed" : "failed" }) };
    writeFileSync(join(dir, "p/runs", `${id}.json`), JSON.stringify(doc));
    return { id, file: `runs/${id}.json`, kind: "eval", ran_at: t, commit, verdict: doc.verdict, ...(oldest ? { reason: stopped.reason } : {}) };
  });
  const last = runs[lastPassedAt].id;
  writeFileSync(join(dir, "p/index.json"), JSON.stringify({ format_version: 1, document: "index", project: "p", last_passed: last, runs }));
  return { dir, runs, last };
}

/** The source, recording every path read. */
function recording(dir: string): { source: ResultsSource; read: Set<string> } {
  const inner = dirSource(dir);
  const read = new Set<string>();
  return {
    read,
    source: {
      files: inner.files,
      read(paths) {
        paths.forEach((p) => read.add(p));
        return inner.read(paths);
      },
    },
  };
}

describe("older results are left to their files (R-069)", () => {
  const { dir, runs, last } = root(201, 199); // the last run that passed is the 200th, inside the newest 200
  const url = (path: string) => `https://example.invalid/${path}`;

  it("r069_201_runs_listed_the_newest_200_with_a_page_the_oldest_linking_its_file", () => {
    const h = buildHistory(dirSource(dir), validate, "p", url);
    if (h?.state !== "ok") throw new Error("not read");
    expect(h.rows).toHaveLength(201);
    expect(h.rows.filter((r) => r.hasPage)).toHaveLength(200);
    const oldest = h.rows[200];
    expect(oldest.hasPage).toBe(false);
    expect(oldest.file).toBe("left");
    expect(oldest.fileUrl).toBe(`https://example.invalid/p/runs/${runs[200].id}.json`);
    expect(oldest.ranAt).toBe(runs[200].ran_at);
    expect(oldest.commit).toBe(runs[200].commit);
    expect(last).toBe(runs[199].id);
  });

  it("r069_the_oldest_run_that_did_not_finish_keeps_its_reason", () => {
    const h = buildHistory(dirSource(dir), validate, "p", url);
    if (h?.state !== "ok") throw new Error("not read");
    expect(h.rows[200].verdict).toBe("did_not_finish");
    expect(h.rows[200].reason).toBe("limit_reached");
  });

  it("r069_the_file_of_a_run_left_to_it_is_never_read", () => {
    const { source, read } = recording(dir);
    buildHistory(source, validate, "p", url);
    expect(read.has(`p/runs/${runs[200].id}.json`)).toBe(false);
    expect(read.has(`p/runs/${runs[0].id}.json`)).toBe(true);
  });

  it("r069_the_last_run_that_passed_keeps_its_page_when_older_than_the_newest_200", () => {
    const older = root(205, 203);
    const h = buildHistory(dirSource(older.dir), validate, "p", url);
    if (h?.state !== "ok") throw new Error("not read");
    const lastRow = h.rows.find((r) => r.id === older.last)!;
    expect(lastRow.hasPage).toBe(true);
    expect(lastRow.file).toBe("ok");
    expect(h.rows.filter((r) => r.hasPage)).toHaveLength(201);
  });
});
