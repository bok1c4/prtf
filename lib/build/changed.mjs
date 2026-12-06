// Whether the timer's run should build and deploy (R-020, R-021; ADR-0003
// of the site's design). The live site says in /build.json which commits it
// was built from; a build is needed only when the workspace has moved on.

/**
 * @param {unknown} live  The parsed /build.json of the live site, or null
 *                        when it could not be read.
 * @param {{ workspace_commit: string, results_commit: string | null }} now
 *                        The workspace's main and results branch now.
 * @returns {boolean}     true when a build is needed.
 */
export function buildNeeded(live, now) {
  if (!live || typeof live !== "object") return true;
  const record = /** @type {Record<string, unknown>} */ (live);
  if (typeof record.workspace_commit !== "string") return true;
  if (record.workspace_commit !== now.workspace_commit) return true;
  return (record.results_commit ?? null) !== (now.results_commit ?? null);
}
