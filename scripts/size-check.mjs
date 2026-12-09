// R-063 (T-22): a build stays short. Generates a results root of 1,000
// results for each of four projects, each result of about 70 cases, builds
// the site against it with the fixture workspace, and fails when the build
// takes longer than the limit. R-069 gives 200 runs of each project a page.
//
//   node scripts/size-check.mjs [results per project] [limit in seconds]

import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const PER_PROJECT = Number(process.argv[2] ?? 1000);
const LIMIT_SECONDS = Number(process.argv[3] ?? 600);
const PROJECTS = ["ask-boris", "odoo-copilot", "doc-intake", "incident-agent"];
const CASES = 70;

const example = JSON.parse(readFileSync("tests/fixtures/workspace/evals/contracts/examples/c-010/result-passed.json", "utf8"));
const answer = example.cases[0];
// About the size of a real case: a long answer and its citations.
const text = "This is a generated answer of about the length of a real one, cited to its sources. ".repeat(12);

function result(project, id, commit, ranAt) {
  const cases = Array.from({ length: CASES }, (_, i) => ({
    ...answer,
    id: `case-${i}`,
    output: { ...answer.output, text, citations: [{ source: "example/docs/design.md#language", text }] },
  }));
  return {
    ...example,
    project,
    id,
    commit,
    ran_at: ranAt,
    eval_set: { ...example.eval_set, cases: CASES },
    requirements: example.requirements.map((r) => ({ ...r, cases: CASES, passed: CASES, min_passed: CASES })),
    cases,
  };
}

const root = mkdtempSync(join(tmpdir(), "size-check-"));
try {
  const started = Date.now();
  for (const project of PROJECTS) {
    mkdirSync(join(root, project, "runs"), { recursive: true });
    const runs = [];
    for (let i = 0; i < PER_PROJECT; i++) {
      const at = new Date(Date.UTC(2027, 0, 1) - i * 3600_000).toISOString().replace(/\.\d+Z$/, "Z");
      const commit = (0x1000000 + i).toString(16).slice(-7).padEnd(40, "0");
      const id = `${at.replace(/[-:]/g, "")}-${commit.slice(0, 7)}`;
      writeFileSync(join(root, project, "runs", `${id}.json`), JSON.stringify(result(project, id, commit, at)));
      runs.push({ id, file: `runs/${id}.json`, kind: "eval", ran_at: at, commit, verdict: "passed", cases: CASES, passed: CASES });
    }
    writeFileSync(join(root, project, "index.json"), JSON.stringify({ format_version: 1, document: "index", project, last_passed: runs[0].id, runs }));
  }
  console.log(`generated ${PROJECTS.length} x ${PER_PROJECT} results in ${Math.round((Date.now() - started) / 1000)} s`);

  const t0 = Date.now();
  execFileSync("npm", ["run", "build"], {
    stdio: ["ignore", "ignore", "inherit"],
    env: { ...process.env, WORKSPACE_DIR: "tests/fixtures/workspace", RESULTS_DIR: root, METRICS_DIR: "tests/fixtures/metrics", REPOS_DIR: "tests/fixtures/repos" },
  });
  const seconds = Math.round((Date.now() - t0) / 1000);
  console.log(`build: ${seconds} s (limit ${LIMIT_SECONDS} s)`);
  if (seconds > LIMIT_SECONDS) {
    console.error("R-063: the build took longer than the limit");
    process.exitCode = 1;
  }
} finally {
  rmSync(root, { recursive: true, force: true });
}
