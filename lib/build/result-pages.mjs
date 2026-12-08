// Which runs of a project's list get a page of their own (R-069): the
// newest PAGE_LIMIT, and the last run that passed wherever it is. Shared by
// scripts/fetch-workspace.mjs, which fetches only their files before the
// build (ADR-0002), and lib/workspace/evals.ts, which makes their pages.

/** 200 is the spec's starting value. */
export const PAGE_LIMIT = 200;

/**
 * @param {{ runs: { id: string }[]; last_passed?: string | null }} index
 * @param {number} [limit]
 * @returns {Set<string>}
 */
export function pagedRunIds(index, limit = PAGE_LIMIT) {
  const ids = new Set(index.runs.slice(0, limit).map((r) => r.id));
  if (index.last_passed) ids.add(index.last_passed);
  return ids;
}
