// Where the workspace lives, and how to read which commit each of its
// branches points at (ADR-0002, ADR-0003). Node's built-ins only: the
// timer's job (`changed`) runs this without installing any package.

export const REPOSITORY = "https://github.com/bok1c4/portfolio-workspace.git";
export const RESULTS_BRANCH = "eval-results";

/** The commit each branch points at now, from `git ls-remote` output. */
export function parseRemoteHeads(output) {
  const heads = {};
  for (const line of output.split("\n")) {
    const [sha, ref] = line.trim().split(/\s+/);
    if (sha && ref?.startsWith("refs/heads/")) heads[ref.slice("refs/heads/".length)] = sha;
  }
  return heads;
}
