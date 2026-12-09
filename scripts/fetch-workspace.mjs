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
//   REPOS_DIR=<folder>       with WORKSPACE_DIR: that folder holds the other
//                            repositories, one folder each by name (tests use
//                            tests/fixtures/repos)
//
// It also fetches each of the owner's other repositories that ask-boris's
// pin file lists, at its pinned commit, keeping only its listed files
// (R-074; ADR-0007; C-015). One that cannot be fetched fails the build.

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, posix, resolve } from "node:path";
import { pagedRunIds } from "../lib/build/result-pages.mjs";
import { isIncluded, PIN_FILE, readPins } from "../lib/build/repositories.mjs";

import { parseRemoteHeads, REPOSITORY, RESULTS_BRANCH } from "../lib/build/workspace-remote.mjs";

export { parseRemoteHeads, REPOSITORY, RESULTS_BRANCH };
const ROOT = resolve(".workspace");

function git(args, cwd) {
  return execFileSync("git", args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] }).trim();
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

/**
 * One pinned repository at its commit, in `dir`, with only its listed files
 * and no Git folder (R-074). Throws when it cannot be fetched or has no
 * README, so the build fails and the live site stays as it was.
 */
export function fetchRepository(pin, dir, url = `https://github.com/${pin.repository}.git`) {
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  git(["init", "-q"], dir);
  git(["remote", "add", "origin", url], dir);
  try {
    git(["fetch", "-q", "--depth", "1", "--filter=blob:none", "origin", pin.commit], dir);
  } catch {
    throw new Error(`${pin.repository} could not be fetched at ${pin.commit}`);
  }
  const files = git(["ls-tree", "-r", "--name-only", "FETCH_HEAD"], dir)
    .split("\n")
    .filter((file) => file && isIncluded(file, pin.include));
  if (!files.includes("README.md")) throw new Error(`${pin.repository} has no README.md at ${pin.commit}`);
  git(["checkout", "-q", "FETCH_HEAD", "--", ...files], dir);
  rmSync(join(dir, ".git"), { recursive: true, force: true });
  return files;
}

/** The pins of the workspace in `dir`, or none when it has no pin file. */
function pinsOf(dir) {
  const file = join(dir, PIN_FILE);
  return existsSync(file) ? readPins(readFileSync(file, "utf8")) : [];
}

/**
 * Merged pull requests of the workspace, from GitHub's public search, with
 * no key; null when GitHub does not answer in time (the CV then uses the
 * last written count, S-17).
 */
export async function mergedPullRequests(fetchImpl = fetch) {
  try {
    const response = await fetchImpl("https://api.github.com/search/issues?q=repo:bok1c4/portfolio-workspace+is:pr+is:merged&per_page=1", {
      headers: { Accept: "application/vnd.github+json", "User-Agent": "prtf-build" },
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) return null;
    const count = (await response.json())?.total_count;
    return Number.isInteger(count) ? count : null;
  } catch {
    return null;
  }
}

export async function main() {
  mkdirSync(ROOT, { recursive: true });
  const manifest = { site_commit: siteCommit(), workspace_commit: null, results_commit: null, built_at: new Date().toISOString() };

  if (process.env.WORKSPACE_DIR) {
    manifest.workspace_commit = "fixture";
    manifest.workspace_dir = resolve(process.env.WORKSPACE_DIR);
    if (process.env.RESULTS_DIR) {
      manifest.results_commit = "fixture";
      manifest.results_dir = resolve(process.env.RESULTS_DIR);
    }
    const pins = pinsOf(manifest.workspace_dir);
    if (process.env.REPOS_DIR) manifest.repos_dir = resolve(process.env.REPOS_DIR);
    else if (pins.length > 0) throw new Error(`${PIN_FILE} of the fixture workspace lists other repositories: set REPOS_DIR`);
  } else {
    const heads = parseRemoteHeads(git(["ls-remote", REPOSITORY, "refs/heads/main", `refs/heads/${RESULTS_BRANCH}`]));
    const workspaceCommit = process.env.WORKSPACE_COMMIT || heads.main;
    if (!workspaceCommit) throw new Error("the workspace's main could not be found");
    fetchAt(join(ROOT, "main"), workspaceCommit, { blobs: true });
    manifest.workspace_commit = git(["rev-parse", "HEAD"], join(ROOT, "main"));

    // The other repositories, each at its pin (R-074).
    const repos = join(ROOT, "repos");
    rmSync(repos, { recursive: true, force: true });
    for (const pin of pinsOf(join(ROOT, "main"))) fetchRepository(pin, join(repos, pin.name));
    manifest.merged_prs = await mergedPullRequests();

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

if (import.meta.url === `file://${process.argv[1]}`) await main();
