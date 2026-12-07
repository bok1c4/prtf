// The site's own page scores (R-026): one file per production deploy,
// kept on the branch `site-metrics` of this repository and read when the
// site builds, from METRICS_DIR (default `.metrics`).

import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

export type PageScore = { address: string; performance: number | null; accessibility: number | null };

export type Measurement =
  | {
      file: string;
      measured_at: string;
      site_commit: string | null;
      tool: string | null;
      pages: PageScore[];
      not_measured: string | null;
    }
  | { file: string; unreadable: true };

const isScore = (v: unknown) => v === null || (typeof v === "number" && v >= 0 && v <= 100);

function parse(file: string, text: string): Measurement {
  try {
    const r = JSON.parse(text);
    const pagesOk = Array.isArray(r.pages) && r.pages.every((p: PageScore) => typeof p.address === "string" && isScore(p.performance) && isScore(p.accessibility));
    if (r.format !== 1 || typeof r.measured_at !== "string" || Number.isNaN(Date.parse(r.measured_at)) || !pagesOk) return { file, unreadable: true };
    return { file, measured_at: r.measured_at, site_commit: r.site_commit ?? null, tool: r.tool ?? null, pages: r.pages, not_measured: r.not_measured ?? null };
  } catch {
    return { file, unreadable: true };
  }
}

/** Every measurement, newest first; an unreadable file is listed as such, last. */
export function readMeasurements(dir = process.env.METRICS_DIR ?? ".metrics"): Measurement[] {
  const root = resolve(dir);
  if (!existsSync(root)) return [];
  const all = readdirSync(root)
    .filter((name) => name.endsWith(".json"))
    .map((name) => parse(name, readFileSync(join(root, name), "utf8")));
  const readable = all.filter((m): m is Extract<Measurement, { measured_at: string }> => !("unreadable" in m));
  readable.sort((a, b) => b.measured_at.localeCompare(a.measured_at));
  return [...readable, ...all.filter((m) => "unreadable" in m)];
}
