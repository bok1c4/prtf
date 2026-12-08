// Fetches the portfolio workspace at fixed commits before every build and
// writes the build manifest (site design, "fetch-workspace"; ADR-0002).
// It uses Git on a public repository: no key, no API.
//
//   WORKSPACE_DIR=<folder>   use that folder as the workspace (tests use a
//                            fixture) and fetch nothing
//   RESULTS_DIR=<folder>     with WORKSPACE_DIR: that folder as the results
//                            root (tests use tests/fixtures/results)
//   WORKSPACE_COMMIT=<sha>   fetch main at this commit (default: main now)
//   RESULTS_COMMIT=<sha>     the results branch at this commit (default: its
//                            head now; none when the branch does not exist)

import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

export const REPOSITORY = "https://github.com/bok1c4/portfolio-workspace.git";
export const RESULTS_BRANCH = "eval-results";
const ROOT = resolve(".workspace");

function git(args, cwd) {
  return execFileSync("git", args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] }).trim();
}

/** The commit each branch points at now, from `git ls-remote` output. */
export function parseRemoteHeads(output) {
  const heads = {};
  for (const line of output.split("\n")) {
    const [sha, ref] = line.trim().split(/\s+/);
    if (sha && ref?.startsWith("refs/heads/")) heads[ref.slice("refs/heads/".length)] = sha;
  }
  return heads;
}

function siteCommit() {
  const fromCi = process.env.GITHUB_SHA || process.env.VERCEL_GIT_COMMIT_SHA;
  if (fromCi) return fromCi;
  try {
    return git(["rev-parse", "HEAD"]);
  } catch {
    return null;
  }
}

function fetchAt(dir, sha, { blobs }) {
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  git(["init", "-q"], dir);
  git(["remote", "add", "origin", REPOSITORY], dir);
  const filter = blobs ? [] : ["--filter=blob:none"];
  git(["fetch", "-q", "--depth", "1", ...filter, "origin", sha], dir);
  if (blobs) git(["checkout", "-q", "FETCH_HEAD"], dir);
}

export function main() {
  mkdirSync(ROOT, { recursive: true });
  const manifest = { site_commit: siteCommit(), workspace_commit: null, results_commit: null, built_at: new Date().toISOString() };

  if (process.env.WORKSPACE_DIR) {
    manifest.workspace_commit = "fixture";
    manifest.workspace_dir = resolve(process.env.WORKSPACE_DIR);
    if (process.env.RESULTS_DIR) {
      manifest.results_commit = "fixture";
      manifest.results_dir = resolve(process.env.RESULTS_DIR);
    }
  } else {
    const heads = parseRemoteHeads(git(["ls-remote", REPOSITORY, "refs/heads/main", `refs/heads/${RESULTS_BRANCH}`]));
    const workspaceCommit = process.env.WORKSPACE_COMMIT || heads.main;
    if (!workspaceCommit) throw new Error("the workspace's main could not be found");
    fetchAt(join(ROOT, "main"), workspaceCommit, { blobs: true });
    manifest.workspace_commit = git(["rev-parse", "HEAD"], join(ROOT, "main"));

    // Results: fetched without file contents; only the files a page needs
    // are read later (R-069). No branch yet means no results (R-028).
    const resultsCommit = process.env.RESULTS_COMMIT || heads[RESULTS_BRANCH] || null;
    if (resultsCommit) {
      fetchAt(join(ROOT, "results"), resultsCommit, { blobs: false });
      manifest.results_commit = resultsCommit;
    } else {
      rmSync(join(ROOT, "results"), { recursive: true, force: true });
    }
  }

  writeFileSync(join(ROOT, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
  console.log(`workspace ${manifest.workspace_commit}, results ${manifest.results_commit ?? "none"}`);
}

if (import.meta.url === `file://${process.argv[1]}`) main();
