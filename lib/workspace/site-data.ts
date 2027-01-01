// Everything the pages read from the workspace, loaded once per build.
// Pages never open a workspace file themselves (R-068).

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { readManifest, reposDir, workspaceDir, type Manifest } from "@/lib/build/manifest";
import { listDocuments, readDocument, readStatusFile, type Document } from "./documents";
import { REPOSITORY_URL, registerIds, renderMarkdown } from "./markdown";
import { firstSentence, PROJECTS, readPurposes, type Project } from "./projects";
import { listRepositories, readRepositoryFile, repositoryAddress, type Repository } from "./repositories";
import { firstParagraph, plainText, repositoryParts } from "./repository-page";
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
  // A title is shown as plain text, so the backticks of code in it are dropped.
  return text.match(/^# (.+)$/m)?.[1]?.replace(/`/g, "").trim() ?? doc.file.split("/").pop()!.replace(/\.md$/, "");
}

/**
 * What a page of a file says about itself (R-086): the file's own first
 * sentence, or, when that is too short to say what the page is, its title
 * and where the file is. Nothing is written for the file.
 */
function summary(text: string, title: string, where: string): string {
  const sentence = firstSentence(plainText(firstParagraph(text.replace(/^# .+$/m, ""))));
  if (sentence.length < 40) return `${title}. The file ${where}, whole and as written.`;
  return sentence.length <= 200 ? sentence : `${sentence.slice(0, 200).replace(/\s+\S*$/, "")}…`;
}

export function documentSummary(doc: Document): string {
  const text = readDocument(siteData().root, siteData().documents, doc.file);
  return summary(text, documentTitle(doc), `${doc.file} of the portfolio workspace`);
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

// The owner's other repositories (R-071, R-072, R-074).

export type { Repository };

/** The repository on GitHub. */
export function repositoryUrl(repo: Repository): string {
  return `https://github.com/${repo.repository}`;
}

/** A listed file on GitHub at the pinned commit (R-072). */
export function repositoryFileUrl(repo: Repository, file: string): string {
  return `${repositoryUrl(repo)}/blob/${repo.commit}/${file}`;
}

export function repositoryBySlug(slug: string): Repository | undefined {
  return siteData().repositories.find((r) => r.slug === slug);
}

/** The pinned repository of this name ("HTTP-Proxy"), if it is pinned. */
export function repositoryByName(name: string): Repository | undefined {
  return siteData().repositories.find((r) => r.name === name);
}

/** The repository and file whose page is at this address. */
export function repositoryFileAt(address: string): { repo: Repository; file: string } | undefined {
  for (const repo of siteData().repositories) {
    const file = repo.files.find((f) => repositoryAddress(repo.slug, f) === address);
    if (file) return { repo, file };
  }
  return undefined;
}

export function repositoryText(repo: Repository, file: string): string {
  return readRepositoryFile(siteData().repos, repo, file);
}

/** The file's first level-one heading, or its name. */
export function repositoryFileTitle(repo: Repository, file: string): string {
  return repositoryText(repo, file).match(/^# (.+)$/m)?.[1]?.trim() ?? file.split("/").pop()!.replace(/\.md$/, "");
}

export function repositoryFileSummary(repo: Repository, file: string): string {
  return summary(repositoryText(repo, file), repositoryFileTitle(repo, file), `${file} of the repository ${repo.name}`);
}

/** The purpose a repository's page shows under its name, or undefined (R-077 as S-10 changes it). */
export function repositoryPurpose(repo: Repository): string | undefined {
  return repositoryParts(repositoryText(repo, "README.md")).purpose ?? undefined;
}

/**
 * Text of a repository's file rendered as a workspace document is (R-010,
 * R-064): links to its other listed files lead to their pages, any other
 * link to the repository on GitHub at the pinned commit (R-013 as S-2 adds).
 */
export function renderRepositoryPart(repo: Repository, text: string, file: string): string {
  return renderMarkdown(text, {
    file,
    commit: repo.commit,
    addresses: new Map(repo.files.map((f) => [f, repositoryAddress(repo.slug, f)])),
    knownIds: new Set(),
    // Only the listed files are fetched; a path with an extension is taken
    // to be a file, anything else a folder.
    exists: (path) => /\.[a-z0-9]+$/i.test(path),
    repositoryUrl: repositoryUrl(repo),
  });
}
