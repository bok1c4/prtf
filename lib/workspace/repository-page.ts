// The parts of an other repository's page (R-077 as changed by S-10), each
// taken from a section of its README at the pinned commit. Nothing is
// written here: a part whose section does not exist is left out.

import { diagrams, section } from "./overview";
import { firstSentence } from "./projects";

export type RepositoryParts = {
  /** The one-sentence purpose, as plain text, or null. */
  purpose: string | null;
  whatItIs: string | null;
  diagrams: { title: string; source: string }[];
  /** "How it works" without its diagrams, which are under Architecture. */
  howItWorks: string | null;
  decisions: string | null;
};

/** Markdown inline marks taken off, so a sentence reads as plain text. */
export function plainText(markdown: string): string {
  return markdown
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/`([^`]*)`/g, "$1")
    .replace(/(\*\*|__)(.+?)\1/g, "$2")
    .replace(/(^|[^\w*])[*_]([^*_\n]+)[*_](?=[^\w*]|$)/g, "$1$2")
    .replace(/\s+/g, " ")
    .trim();
}

/** The body of the README's first level-two section, whatever its heading. */
function firstSection(readme: string): string | null {
  const heading = readme.match(/^## (.+)$/m)?.[1];
  return heading ? section(readme, new RegExp(`^${heading.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`)) : null;
}

/** The first paragraph of a section: its text up to the first blank line or block. */
export function firstParagraph(body: string): string {
  const lines: string[] = [];
  for (const line of body.split("\n")) {
    if (line.trim() === "") {
      if (lines.length > 0) break;
      continue;
    }
    if (/^(#|```|[-*+] |\d+\. |>|\|)/.test(line.trim())) break;
    lines.push(line);
  }
  return lines.join(" ");
}

const MERMAID = /^```mermaid\n[\s\S]*?^```\n?/gm;

export function repositoryParts(readme: string): RepositoryParts {
  const whatItIs = section(readme, /^What it is$/);
  const lead = whatItIs ?? firstSection(readme);
  const sentence = lead ? firstSentence(plainText(firstParagraph(lead))) : "";
  const how = section(readme, /^How it works$/);
  return {
    purpose: sentence || null,
    whatItIs,
    diagrams: diagrams(readme),
    howItWorks: how ? how.replace(MERMAID, "").replace(/\n{3,}/g, "\n\n").trim() || null : null,
    decisions: section(readme, /^Design decisions$/),
  };
}
