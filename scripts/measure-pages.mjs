// Measures page speed and accessibility of the build that is about to go
// live (R-026; ADR-0004 as superseded by ADR-0006 of the site's design).
// Serves `out/` locally, runs Lighthouse three times on each page, keeps
// the middle score, and writes one measurement file. A measurement that
// cannot be taken is written as "not measured" and never fails the job:
// page speed blocks nothing (the owner's answer to site OQ-023).
//
//   CHROME_PATH=<chrome> node scripts/measure-pages.mjs [out] [metrics dir]

import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { serve } from "../tests/support/static-server.mjs";

export const PAGES = ["/", "/projects", "/system/docs/decisions"];
export const RUNS = 3;
const PORT = 4174;

/** The middle value of a list of numbers. */
export function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}

/** The two scores of one Lighthouse report, 0 to 100, or null when missing. */
export function scoresOf(report) {
  const score = (id) => {
    const value = report?.categories?.[id]?.score;
    return typeof value === "number" ? Math.round(value * 100) : null;
  };
  return { performance: score("performance"), accessibility: score("accessibility") };
}

/**
 * One page's result from its runs: the middle of each score, or null.
 * @param {string} address
 * @param {{ performance: number | null, accessibility: number | null }[]} runs
 * @returns {{ address: string, performance: number | null, accessibility: number | null }}
 */
export function pageResult(address, runs) {
  /** @type {{ address: string, performance: number | null, accessibility: number | null }} */
  const result = { address, performance: null, accessibility: null };
  for (const key of ["performance", "accessibility"]) {
    const values = runs.map((r) => r[key]).filter((v) => typeof v === "number");
    result[key] = values.length === runs.length && values.length > 0 ? median(values) : null;
  }
  return result;
}

/**
 * One Lighthouse run, written to a file. It must not block this process:
 * the pages it measures are served from here.
 */
async function lighthouse(url) {
  const dir = mkdtempSync(join(tmpdir(), "lighthouse-"));
  const report = join(dir, "report.json");
  try {
    await promisify(execFile)(
      "npx",
      ["--no-install", "lighthouse", url, "--output=json", `--output-path=${report}`, "--quiet", "--only-categories=performance,accessibility", "--chrome-flags=--headless=new --no-sandbox"],
      { timeout: 120_000, maxBuffer: 16 * 1024 * 1024 },
    );
    return JSON.parse(readFileSync(report, "utf8"));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

export async function measure(out = "out", dir = ".metrics") {
  const manifest = JSON.parse(readFileSync(join(".workspace", "manifest.json"), "utf8"));
  const record = {
    format: 1,
    measured_at: new Date().toISOString(),
    site_commit: manifest.site_commit,
    workspace_commit: manifest.workspace_commit,
    tool: null,
    pages: [],
    not_measured: null,
  };
  const server = await serve(out, PORT);
  try {
    for (const address of PAGES) {
      const runs = [];
      for (let i = 0; i < RUNS; i++) {
        const report = await lighthouse(`http://127.0.0.1:${PORT}${address}`);
        record.tool ??= `Lighthouse ${report.lighthouseVersion}, mobile settings, middle of ${RUNS} runs`;
        runs.push(scoresOf(report));
      }
      record.pages.push(pageResult(address, runs));
    }
  } catch (error) {
    record.pages = [];
    record.not_measured = `The measurement failed: ${String(error.message ?? error).split("\n")[0].slice(0, 200)}`;
  } finally {
    server.close();
  }
  mkdirSync(dir, { recursive: true });
  const file = join(dir, `${record.measured_at.replace(/[:.]/g, "-")}.json`);
  writeFileSync(file, JSON.stringify(record, null, 2) + "\n");
  return file;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const file = await measure(process.argv[2], process.argv[3]);
  console.log(file);
  console.log(readFileSync(file, "utf8"));
}
