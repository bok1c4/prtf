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
import { join, posix, resolve } from "node:path";
import { pagedRunIds } from "../lib/build/result-pages.mjs";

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

/**
 * The files of the results branch the build will read, checked out in one
 * batch: every list, and the result file of every run that gets a page
 * (R-069). Done here, in one process, because the build renders pages in
 * several processes at once and two checkouts in one repository collide.
 */
export function checkOutResults(dir, sha) {
  const files = git(["ls-tree", "-r", "--name-only", sha], dir).split("\n").filter(Boolean);
  const lists = files.filter((f) => /^[^/]+\/index\.json$/.test(f));
  if (lists.length === 0) return;
  git(["checkout", sha, "--", ...lists], dir);
  const present = new Set(files);
  const wanted = [];
  for (const list of lists) {
    const project = list.split("/")[0];
    let index;
    try {
      index = JSON.parse(execFileSync("git", ["show", `${sha}:${list}`], { cwd: dir, encoding: "utf8", maxBuffer: 256 * 1024 * 1024 }));
    } catch {
      continue; // a list that cannot be read is reported by the build (R-040)
    }
    if (!Array.isArray(index?.runs)) continue;
    const paged = pagedRunIds(index);
    for (const run of index.runs) {
      if (!paged.has(run?.id) || typeof run.file !== "string") continue;
      const path = posix.normalize(`${project}/${run.file}`);
      if (path.startsWith(`${project}/`) && present.has(path)) wanted.push(path);
    }
  }
  for (let i = 0; i < wanted.length; i += 500) git(["checkout", sha, "--", ...wanted.slice(i, i + 500)], dir);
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
      checkOutResults(join(ROOT, "results"), resultsCommit);
      manifest.results_commit = resultsCommit;
    } else {
      rmSync(join(ROOT, "results"), { recursive: true, force: true });
    }
  }

  writeFileSync(join(ROOT, "manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
  console.log(`workspace ${manifest.workspace_commit}, results ${manifest.results_commit ?? "none"}`);
}

if (import.meta.url === `file://${process.argv[1]}`) main();
