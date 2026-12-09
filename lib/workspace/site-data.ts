// Everything the pages read from the workspace, loaded once per build.
// Pages never open a workspace file themselves (R-068).

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { readManifest, reposDir, workspaceDir, type Manifest } from "@/lib/build/manifest";
import { listDocuments, readDocument, readStatusFile, type Document } from "./documents";
import { REPOSITORY_URL, registerIds, renderMarkdown } from "./markdown";
import { PROJECTS, readPurposes, type Project } from "./projects";
import { listRepositories, type Repository } from "./repositories";
import { readStatus, type Status } from "./status";

type Data = {
  manifest: Manifest;
  root: string;
  documents: Document[];
  purposes: Record<Project, string | null>;
  statuses: Record<Project, Status>;
  knownIds: Set<string>;
  /** The folder holding the other repositories, one folder each. */
  repos: string;
  /** The other repositories of the pin file, in its order (R-074). */
  repositories: Repository[];
};

let cache: Data | undefined;

export function siteData(): Data {
  if (cache) return cache;
  const manifest = readManifest();
  const root = workspaceDir(manifest);
  const documents = listDocuments(root);
  const repos = reposDir(manifest);
  const read = (file: string) => (documents.some((d) => d.file === file) ? readDocument(root, documents, file) : "");
  cache = {
    manifest,
    root,
    documents,
    purposes: readPurposes(read("README.md")),
    statuses: Object.fromEntries(PROJECTS.map((p) => [p, readStatus(readStatusFile(root, documents, p))])) as Record<Project, Status>,
    knownIds: registerIds(read("shared/DECISIONS.md"), read("shared/CONTRACTS.md")),
    repos,
    repositories: listRepositories(root, repos),
  };
  return cache;
}

export function documentsOf(owner: Project | "system"): Document[] {
  return siteData().documents.filter((d) => d.owner === owner);
}

export function documentAt(address: string): Document | undefined {
  return siteData().documents.find((d) => d.address === address);
}

export function documentFile(file: string): Document | undefined {
  return siteData().documents.find((d) => d.file === file);
}

/** The file's first level-one heading, or its name. */
export function documentTitle(doc: Document): string {
  const text = readDocument(siteData().root, siteData().documents, doc.file);
  return text.match(/^# (.+)$/m)?.[1]?.trim() ?? doc.file.split("/").pop()!.replace(/\.md$/, "");
}

export function renderDocument(doc: Document): string {
  const { root, documents, manifest, knownIds } = siteData();
  return renderMarkdown(readDocument(root, documents, doc.file), {
    file: doc.file,
    commit: manifest.workspace_commit,
    addresses: new Map(documents.map((d) => [d.file, d.address])),
    knownIds,
    exists: (path) => existsSync(join(root, path)),
  });
}

/** The same file on GitHub at the built commit (R-011). */
export function githubUrl(file: string): string {
  return `${REPOSITORY_URL}/blob/${siteData().manifest.workspace_commit}/${file}`;
}

export function shortCommit(): string {
  return siteData().manifest.workspace_commit.slice(0, 7);
}

export { PROJECTS, type Project };

/** The text of a document the site shows (R-068: nothing else is read). */
export function documentText(file: string): string {
  return readDocument(siteData().root, siteData().documents, file);
}

/** A piece of a document rendered as that document would be (R-010 to R-014). */
export function renderPart(text: string, file: string): string {
  const { root, documents, manifest, knownIds } = siteData();
  return renderMarkdown(text, {
    file,
    commit: manifest.workspace_commit,
    addresses: new Map(documents.map((d) => [d.file, d.address])),
    knownIds,
    exists: (path) => existsSync(join(root, path)),
  });
}

/** R-081: a project's own disclosures about its eval results, rendered, or
 *  undefined when it keeps none. The one file under `<project>/evals/` the
 *  site reads; its path is the interface of P-021 in the workspace. */
export function disclosures(project: Project): { html: string; file: string } | undefined {
  const file = `${project}/evals/DISCLOSURES.md`;
  const path = join(siteData().root, file);
  if (!existsSync(path)) return undefined;
  return { html: renderPart(readFileSync(path, "utf8"), file), file };
}
