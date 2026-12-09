// The owner's other repositories as the build sees them: the pins of
// ask-boris's pin file (R-074), each with its listed files fetched at its
// commit, and the address of each file's page (R-017, as changed by S-2).
// Nothing outside a repository's listed files is read (R-068).

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { isIncluded, PIN_FILE, readPins, type Pin } from "@/lib/build/repositories.mjs";
import { PROJECTS } from "./projects";

/** Addresses under /projects that are not an other repository's. */
const TAKEN = new Set<string>([...PROJECTS, "tokos-admin-panel"]);

export type Repository = Pin & {
  /** The listed Markdown files, README.md first, then by path as written (not by locale). */
  files: string[];
};

function filesUnder(root: string, dir = ""): string[] {
  return readdirSync(join(root, dir))
    .sort()
    .flatMap((name) => {
      const path = join(root, dir, name);
      if (statSync(path).isDirectory()) return name === ".git" ? [] : filesUnder(root, join(dir, name));
      return [relative(root, path).split(sep).join("/")];
    });
}

/** The page of a repository's file: `/projects/<slug>/docs/<path, lower case, without ".md">`. */
export function repositoryAddress(slug: string, file: string): string {
  return `/projects/${slug}/docs/${file.replace(/\.md$/, "").toLowerCase()}`;
}

/**
 * Every other repository of the pin file in `workspace`, read from its
 * folder in `repos`. Throws when a pinned repository is missing, would take
 * a workspace project's address, or two would share one (R-017, R-074).
 */
export function listRepositories(workspace: string, repos: string): Repository[] {
  const pinFile = join(workspace, PIN_FILE);
  if (!existsSync(pinFile)) return [];
  const slugs = new Set<string>();
  return readPins(readFileSync(pinFile, "utf8")).map((pin) => {
    if (TAKEN.has(pin.slug)) throw new Error(`${pin.repository} would take the address /projects/${pin.slug}`);
    if (slugs.has(pin.slug)) throw new Error(`two pinned repositories would share /projects/${pin.slug}`);
    slugs.add(pin.slug);
    const dir = join(repos, pin.name);
    if (!existsSync(join(dir, "README.md"))) throw new Error(`${pin.repository} was not fetched: no README.md in ${dir}`);
    const files = filesUnder(dir)
      .filter((file) => file.endsWith(".md") && isIncluded(file, pin.include))
      .sort((a, b) => (a === "README.md" ? -1 : b === "README.md" ? 1 : a < b ? -1 : a > b ? 1 : 0));
    const addresses = new Map<string, string>();
    for (const file of files) {
      const address = repositoryAddress(pin.slug, file);
      const earlier = addresses.get(address);
      if (earlier) throw new Error(`${pin.repository}: ${earlier} and ${file} would share the address ${address}`);
      addresses.set(address, file);
    }
    return { ...pin, files };
  });
}

/** The text of a repository's listed file. Refuses any file it does not list. */
export function readRepositoryFile(repos: string, repository: Repository, file: string): string {
  if (!repository.files.includes(file)) throw new Error(`${file} is not a file the site shows of ${repository.repository}`);
  return readFileSync(join(repos, repository.name, file), "utf8");
}
