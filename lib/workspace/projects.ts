// The seven projects of the portfolio workspace, and the one-sentence
// purpose of each (R-003, R-004).

export const PROJECTS = [
  "platform",
  "evals",
  "site",
  "ask-boris",
  "odoo-copilot",
  "doc-intake",
  "incident-agent",
] as const;

export type Project = (typeof PROJECTS)[number];

export function isProject(name: string): name is Project {
  return (PROJECTS as readonly string[]).includes(name);
}

/** The first sentence of a text: up to the first full stop followed by a space. */
export function firstSentence(text: string): string {
  const end = text.search(/\.\s/);
  return end === -1 ? text.trim() : text.slice(0, end + 1).trim();
}

/**
 * Each project's purpose, from the table "What is in here" of the
 * workspace's README.md: the first sentence of the second cell of the row
 * whose first cell names the project's folder. null when there is no such
 * row; the page then says the purpose could not be read.
 */
export function readPurposes(readme: string): Record<Project, string | null> {
  const purposes = Object.fromEntries(PROJECTS.map((p) => [p, null])) as Record<Project, string | null>;
  const start = readme.search(/^## What is in here\s*$/m);
  if (start === -1) return purposes;
  const section = readme.slice(start).split(/\n## /)[0];
  for (const line of section.split("\n")) {
    const cells = line.split("|").slice(1, -1).map((cell) => cell.trim());
    if (cells.length !== 2) continue;
    const folder = cells[0].match(/`([a-z-]+)\/`/)?.[1];
    if (folder && isProject(folder) && cells[1]) purposes[folder] = firstSentence(cells[1]);
  }
  return purposes;
}
