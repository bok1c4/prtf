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
};

export function readManifest(): Manifest {
  return JSON.parse(readFileSync(resolve(".workspace", "manifest.json"), "utf8"));
}

/** The folder holding the workspace's files for this build. */
export function workspaceDir(manifest: Manifest = readManifest()): string {
  return manifest.workspace_dir ?? join(resolve(".workspace"), "main");
}
