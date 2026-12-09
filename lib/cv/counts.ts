// The portfolio-workspace line's counts, recounted at every build (R-079 as
// amendment S-17 changes it): decisions and contracts as the rows of the
// registers, tests as the Python and Go test functions of the workspace
// copy, merged pull requests from GitHub's public search, read by the fetch
// script into the manifest. When GitHub did not answer, the last count
// written here is used and the build does not fail.

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { COUNTS_TOKEN } from "@/data/cvs";
import { siteData } from "@/lib/workspace/site-data";

/** Merged pull requests of the workspace, last written 2026-12-09. */
export const LAST_MERGED_PRS = 319;

export type WorkspaceCounts = { prs: number; decisions: number; contracts: number; tests: number };

/** Rows of a register whose first cell is an ID with this letter, e.g. "| D-047 |". */
export function registerRows(text: string, letter: "D" | "C"): number {
  return text.split("\n").filter((line) => new RegExp(`^\\| ${letter}-\\d{3} \\|`).test(line)).length;
}

const PY_TEST = /^\s*(?:async\s+)?def test_/gm;
const GO_TEST = /^func Test[A-Z_]/gm;

/** Python and Go test functions under `root`, skipping dependency and Git folders. */
export function testFunctions(root: string): number {
  let count = 0;
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      if (name === "node_modules" || name === ".git" || name === ".venv") continue;
      const path = join(dir, name);
      if (statSync(path).isDirectory()) walk(path);
      else if (name.endsWith(".py")) count += readFileSync(path, "utf8").match(PY_TEST)?.length ?? 0;
      else if (name.endsWith(".go")) count += readFileSync(path, "utf8").match(GO_TEST)?.length ?? 0;
    }
  };
  if (existsSync(root)) walk(root);
  return count;
}

export function workspaceCounts(): WorkspaceCounts {
  const { root, manifest } = siteData();
  const read = (file: string) => (existsSync(join(root, file)) ? readFileSync(join(root, file), "utf8") : "");
  return {
    prs: typeof manifest.merged_prs === "number" ? manifest.merged_prs : LAST_MERGED_PRS,
    decisions: registerRows(read("shared/DECISIONS.md"), "D"),
    contracts: registerRows(read("shared/CONTRACTS.md"), "C"),
    tests: testFunctions(root),
  };
}

const n = (value: number) => value.toLocaleString("en-US");
const of = (value: number, one: string, many: string) => `${n(value)} ${value === 1 ? one : many}`;

/** "319 merged pull requests, 76 recorded decisions, 16 interface contracts and over 1,900 tests so far". */
export function countsSentence(c: WorkspaceCounts): string {
  const floor = Math.floor(c.tests / 100) * 100;
  const tests = c.tests >= 100 && c.tests > floor ? `over ${n(floor)} tests` : of(c.tests, "test", "tests");
  return `${of(c.prs, "merged pull request", "merged pull requests")}, ${of(c.decisions, "recorded decision", "recorded decisions")}, ${of(c.contracts, "interface contract", "interface contracts")} and ${tests} so far`;
}

/** A CV line with its counts filled in. */
export const withCounts = (text: string, c: WorkspaceCounts): string => text.replace(COUNTS_TOKEN, countsSentence(c));
