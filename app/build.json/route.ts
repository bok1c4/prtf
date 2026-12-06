import { readManifest } from "@/lib/build/manifest";

/** Made once at build time: the site is exported as static files (ADR-0001). */
export const dynamic = "force-static";

/**
 * The commits this build read. The timer compares them with the workspace
 * to decide whether to build again (R-020, R-021; ADR-0003). Public: commit
 * ids and a time, nothing else.
 */
export function GET() {
  const { site_commit, workspace_commit, results_commit, built_at } = readManifest();
  return Response.json({ site_commit, workspace_commit, results_commit, built_at });
}
