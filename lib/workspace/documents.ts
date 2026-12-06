// Which files of the workspace the site shows as pages, and the address of
// each (R-009, R-017, R-068). This is the only way to a workspace file: the
// build reads nothing it does not list.

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { PROJECTS, type Project } from "./projects";

export type Document = {
  /** The project, or "system" for shared/ and the root README.md. */
  owner: Project | "system";
  /** Path from the workspace's root, with "/" separators. */
  file: string;
  /** The page's address on the site. */
  address: string;
};

export const PROJECT_FILES = ["BRIEF.md", "SPEC.md", "STATUS.md", "CHANGELOG.md", "OPEN_QUESTIONS.md"];
const PROJECT_FOLDERS = ["docs", "contracts"];

function markdownUnder(root: string, dir: string): string[] {
  const full = join(root, dir);
  if (!existsSync(full)) return [];
  return readdirSync(full)
    .sort()
    .flatMap((name) => {
      const path = join(full, name);
      if (statSync(path).isDirectory()) return markdownUnder(root, join(dir, name));
      return name.endsWith(".md") ? [relative(root, path).split(sep).join("/")] : [];
    });
}

function pathPart(file: string): string {
  return file.replace(/\.md$/, "").toLowerCase();
}

export function addressOf(owner: Project | "system", file: string): string {
  if (owner === "system") {
    const below = file === "README.md" ? "readme" : pathPart(file.replace(/^shared\//, ""));
    return `/system/docs/${below}`;
  }
  return `/projects/${owner}/docs/${pathPart(file.slice(owner.length + 1))}`;
}

export function listDocuments(root: string): Document[] {
  const documents: Document[] = [];
  for (const project of PROJECTS) {
    const files = [
      ...PROJECT_FILES.map((name) => `${project}/${name}`).filter((file) => existsSync(join(root, file))),
      ...PROJECT_FOLDERS.flatMap((folder) => markdownUnder(root, `${project}/${folder}`)),
    ];
    for (const file of files) documents.push({ owner: project, file, address: addressOf(project, file) });
  }
  for (const file of [...(existsSync(join(root, "README.md")) ? ["README.md"] : []), ...markdownUnder(root, "shared")]) {
    documents.push({ owner: "system", file, address: addressOf("system", file) });
  }
  const seen = new Map<string, string>();
  for (const doc of documents) {
    const earlier = seen.get(doc.address);
    if (earlier) throw new Error(`${earlier} and ${doc.file} would share the address ${doc.address}`);
    seen.set(doc.address, doc.file);
  }
  return documents;
}

/** The text of a listed document. Refuses any file the list does not hold. */
export function readDocument(root: string, documents: Document[], file: string): string {
  if (!documents.some((doc) => doc.file === file)) throw new Error(`${file} is not a document the site shows`);
  return readFileSync(join(root, file), "utf8");
}

/** A project's STATUS.md text, or null when it has none. */
export function readStatusFile(root: string, documents: Document[], project: Project): string | null {
  const file = `${project}/STATUS.md`;
  return documents.some((doc) => doc.file === file) ? readDocument(root, documents, file) : null;
}
