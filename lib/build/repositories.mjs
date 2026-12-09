// The owner's other public repositories the site shows, read from
// ask-boris's pin file (R-074; ADR-0007; C-015). Plain JavaScript, so the
// fetch script and the build share it.
//
// Only the entries of kind `other_repository` are read, and of each only
// `repository`, `commit` and `include`; nothing else in the file (C-015).

import { parse } from "yaml";

/** The pin file, from the workspace's root. */
export const PIN_FILE = "ask-boris/sources/sources.yaml";

const REPOSITORY = /^[A-Za-z0-9-]+\/[A-Za-z0-9._-]+$/;
const COMMIT = /^[0-9a-f]{40}$/;

/**
 * @typedef {{ repository: string, name: string, slug: string, commit: string, include: string[] }} Pin
 */

/**
 * The `other_repository` entries of the pin file, in its order. Throws on
 * an entry the site could not fetch exactly, so a bad pin fails the build
 * (R-074) instead of showing something else.
 * @param {string} text
 * @returns {Pin[]}
 */
export function readPins(text) {
  const doc = parse(text);
  if (!Array.isArray(doc?.sources)) throw new Error(`${PIN_FILE} has no list "sources"`);
  return doc.sources
    .filter((entry) => entry?.kind === "other_repository")
    .map((entry) => {
      const { repository, commit, include } = entry;
      if (typeof repository !== "string" || !REPOSITORY.test(repository)) {
        throw new Error(`${PIN_FILE}: an other_repository entry has no repository like "owner/name"`);
      }
      if (typeof commit !== "string" || !COMMIT.test(commit)) {
        throw new Error(`${PIN_FILE}: ${repository} is not pinned at a full commit id`);
      }
      if (!Array.isArray(include) || include.length === 0 || !include.every((p) => typeof p === "string" && p !== "")) {
        throw new Error(`${PIN_FILE}: ${repository} has no include patterns`);
      }
      const name = repository.split("/")[1];
      return { repository, name, slug: name.toLowerCase(), commit, include };
    });
}

/**
 * A pattern of the pin file as a regular expression over a path with "/"
 * separators: `**` crosses folders, `*` and `?` do not.
 * @param {string} pattern
 */
export function globRegExp(pattern) {
  let out = "";
  for (let i = 0; i < pattern.length; i++) {
    const c = pattern[i];
    if (c === "*" && pattern[i + 1] === "*") {
      const slash = pattern[i + 2] === "/";
      out += slash ? "(?:.*/)?" : ".*";
      i += slash ? 2 : 1;
    } else if (c === "*") out += "[^/]*";
    else if (c === "?") out += "[^/]";
    else out += c.replace(/[.+^${}()|[\]\\]/g, "\\$&");
  }
  return new RegExp(`^${out}$`);
}

/**
 * Whether a file of the repository is one of its listed files.
 * @param {string} path
 * @param {string[]} patterns
 */
export function isIncluded(path, patterns) {
  return patterns.some((p) => globRegExp(p).test(path));
}
