import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";

/** What a build read (R-011, R-020): written by scripts/fetch-workspace.mjs. */
export type Manifest = {
  site_commit: string | null;
  workspace_commit: string;
  results_commit: string | null;
  built_at: string;
  workspace_dir?: string;
  /** A folder used as the results root instead of the results branch. */
  results_dir?: string;
  /** A folder holding the other repositories instead of the fetched ones. */
  repos_dir?: string;
  /** The workspace's merged pull requests from GitHub's public search, or null when it did not answer (S-17). */
  merged_prs?: number | null;
};

export function readManifest(): Manifest {
  return JSON.parse(readFileSync(resolve(".workspace", "manifest.json"), "utf8"));
}

/** The folder holding the workspace's files for this build. */
export function workspaceDir(manifest: Manifest = readManifest()): string {
  return manifest.workspace_dir ?? join(resolve(".workspace"), "main");
}

/** The folder holding one folder per other repository, by its name (R-074). */
export function reposDir(manifest: Manifest = readManifest()): string {
  return manifest.repos_dir ?? join(resolve(".workspace"), "repos");
}
