// The timer's run: asks the live site which commits it was built from and
// the workspace where its branches are now, and says whether to build
// (R-020, R-021; ADR-0003). Writes `build`, `workspace_commit` and
// `results_commit` to $GITHUB_OUTPUT. Holds no key.

import { execFileSync } from "node:child_process";
import { appendFileSync } from "node:fs";
import { buildNeeded } from "../lib/build/changed.mjs";
// Only modules with no package dependency: the `changed` job installs none.
import { parseRemoteHeads, REPOSITORY, RESULTS_BRANCH } from "../lib/build/workspace-remote.mjs";

const SITE = process.env.SITE_URL || "https://bok1c4.com";

async function liveRecord() {
  try {
    const response = await fetch(`${SITE}/build.json`, { cache: "no-store" });
    return response.ok ? await response.json() : null;
  } catch {
    return null;
  }
}

const heads = parseRemoteHeads(execFileSync("git", ["ls-remote", REPOSITORY, "refs/heads/main", `refs/heads/${RESULTS_BRANCH}`], { encoding: "utf8" }));
const now = { workspace_commit: heads.main, results_commit: heads[RESULTS_BRANCH] ?? null };
const live = await liveRecord();
const build = buildNeeded(live, now);
console.log(`live ${live?.workspace_commit ?? "unreadable"} / ${live?.results_commit ?? "none"}; now ${now.workspace_commit} / ${now.results_commit ?? "none"}; build: ${build}`);
const lines = [`build=${build}`, `workspace_commit=${now.workspace_commit}`, `results_commit=${now.results_commit ?? ""}`];
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, lines.join("\n") + "\n");
