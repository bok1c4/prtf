// What the eval pages show, made from lib/workspace/results (T-19).
// Everything is said as the files measured it: a failed run and a run that
// did not finish are listed as plainly as a passed one, a run that did not
// finish has no count, and no run is called live (R-029 to R-031).

import { REPOSITORY_URL } from "./markdown";
import { documentFile, renderDocument } from "./site-data";
import { isProject } from "./projects";
import {
  projectsWithResults,
  readIndex,
  readResults,
  resultPath,
  siteResults,
  type Agreement,
  type IndexEntry,
  type Model,
  type Result,
  type Kind,
  type ResultRead,
  type ResultsSource,
  type Verdict,
} from "./results";

/** C010-10's reasons, in the words the contract gives a reader. */
export const REASONS: Record<string, string> = {
  invalid_eval_set: "The eval set broke its contract; nothing was run",
  wrong_environment: "The run was not started in development; nothing was run",
  judge_not_verified: "A judged check had no judge verified against the owner's labels; nothing was run",
  no_judge_of_other_family: "A case was answered by models of every family that has a judge",
  daily_allowance_too_low: "Too little of the day's free allowance was left to start",
  limit_reached: "The day's free allowance ran out during the run",
  no_capacity: "The model providers refused for lack of capacity",
  model_fault: "A model call failed",
  run_allowance_used: "The run reached its own limit of 1,000 units or 5 fallback requests",
  time_limit: "The run reached its time limit",
  usage_unknown: "No call reported the units it used, so the run's usage could not even be estimated",
  no_result: "The job ended without leaving a result",
  result_refused: "The job's result file did not match the job that produced it and was not published",
  judge_answer_unreadable: "A judge's answer was neither a pass nor a fail",
  unknown_model_family: "A model answered whose family the harness does not know, so no judge could be chosen",
  preparation_failed: "The project's preparation before the cases failed or used more than it stated",
  invalid_label_set: "A label set broke its rules; no agreement was measured",
  harness_error: "The harness itself failed",
};

/** A reason in words; one the site does not know as its own text (C010-10). */
export function reasonWords(reason: string | undefined): string {
  if (!reason) return "did not finish";
  return REASONS[reason] ?? `did not finish: ${reason}`;
}

export const VERDICT_WORDS: Record<Verdict, string> = { passed: "passed", failed: "failed", did_not_finish: "did not finish" };

export type Row = {
  id: string;
  kind: Kind;
  ranAt: string;
  commit: string;
  verdict: Verdict;
  /** Whether the run has a page of its own (R-069). */
  hasPage: boolean;
  /** "ok", why the result file is not shown (R-038, R-039), or "left" when
   *  R-069 leaves the run to its file and it was not read. */
  file: "ok" | "newer" | "unreadable" | "left";
  fileUrl: string;
  counts?: { cases: number; passed: number };
  /** A judge's measurement: how many labelled cases it agreed on (R-036). */
  agreement?: { cases: number; agreed: number };
  reason?: string;
  lastPassed: boolean;
};

export type History =
  | { state: "unreadable"; fileUrl: string }
  | { state: "ok"; project: string; lastPassed: string | null; rows: Row[]; results: Map<string, ResultRead> };

/** A file of the results root on GitHub, at the commit this build read. */
export function resultsFileUrl(path: string): string {
  const { commit } = siteResults();
  return `${REPOSITORY_URL}/blob/${commit && commit !== "fixture" ? commit : "eval-results"}/${path}`;
}

export function commitUrl(commit: string): string {
  return `${REPOSITORY_URL}/commit/${commit}`;
}

/** "2026-12-10 20:00 UTC". */
export function when(ranAt: string): string {
  return `${ranAt.slice(0, 10)} ${ranAt.slice(11, 16)} UTC`;
}

/** The seven projects that have a list of results (R-028). */
export function projectsWithEvals(): string[] {
  return projectsWithResults(siteResults().source).filter(isProject);
}

/** Counts for a finished eval run: from its entry, or else from its result
 *  (R-029). A run that did not finish has none (C010-16). */
function counts(entry: IndexEntry, read: ResultRead | undefined): Row["counts"] {
  if (entry.verdict === "did_not_finish" || entry.kind !== "eval") return undefined;
  if (entry.cases !== undefined && entry.passed !== undefined) return { cases: entry.cases, passed: entry.passed };
  if (read?.state !== "ok" || !read.result.cases) return undefined;
  return { cases: read.result.cases.length, passed: read.result.cases.filter((c) => c.passed === true).length };
}

/** R-069: how many of the newest runs of a list get a page of their own.
 *  Older runs are listed and left to their files; the last run that passed
 *  always keeps its page. 200 is the spec's starting value. */
export const PAGE_LIMIT = 200;

/** A project's history from a results root, or undefined when it has no
 *  list. Only the result files of runs with a page are read (R-069;
 *  ADR-0002). */
export function buildHistory(
  source: ResultsSource,
  validate: (doc: unknown) => boolean,
  project: string,
  fileUrl: (path: string) => string,
  limit = PAGE_LIMIT,
): History | undefined {
  const list = readIndex(source, validate, project);
  if (!list) return undefined;
  if (list.state === "unreadable") return { state: "unreadable", fileUrl: fileUrl(list.file) };
  const { index } = list;
  const paged = new Set(index.runs.slice(0, limit).map((r) => r.id));
  if (index.last_passed) paged.add(index.last_passed);
  const results = readResults(source, validate, project, index.runs.filter((r) => paged.has(r.id)));
  const rows = index.runs.map<Row>((entry) => {
    const hasPage = paged.has(entry.id);
    const read = results.get(entry.id);
    const path = resultPath(project, entry.file) ?? `${project}/${entry.file}`;
    return {
      id: entry.id,
      kind: entry.kind,
      ranAt: entry.ran_at,
      commit: entry.commit,
      verdict: entry.verdict,
      hasPage,
      file: hasPage ? (read?.state ?? "unreadable") : "left",
      fileUrl: fileUrl(path),
      counts: counts(entry, read),
      agreement: read?.state === "ok" && read.result.verdict !== "did_not_finish" ? read.result.agreements?.[0] : undefined,
      reason: entry.verdict === "did_not_finish" ? entry.reason : undefined,
      lastPassed: index.last_passed === entry.id,
    };
  });
  return { state: "ok", project, lastPassed: index.last_passed, rows, results };
}

const cache = new Map<string, History | undefined>();

/** A project's history in this build. */
export function history(project: string): History | undefined {
  if (!cache.has(project)) {
    const { source, validate } = siteResults();
    cache.set(project, buildHistory(source, validate, project, resultsFileUrl));
  }
  return cache.get(project);
}

/** The workspace's own Actions runs: the only `ci_run_url` the site links
 *  (R-041; the value is the file's own, so anything else is text, R-064). */
export const ACTIONS_PREFIX = `${REPOSITORY_URL}/actions/runs/`;

export function ciLink(url: string | undefined): { href?: string; text?: string } {
  if (!url) return {};
  return /^https:\/\/github\.com\/bok1c4\/portfolio-workspace\/actions\/runs\/\d+(\/[\w/-]*)?$/.test(url) ? { href: url } : { text: url };
}

const anchors = new Map<string, Map<string, string>>();

/** Each requirement ID of a project's spec, with the address of its heading
 *  on the spec's page (R-041). Read from the page as the site renders it. */
export function requirementLinks(project: string): Map<string, string> {
  const known = anchors.get(project);
  if (known) return known;
  const out = new Map<string, string>();
  const spec = documentFile(`${project}/SPEC.md`);
  if (spec) {
    for (const m of renderDocument(spec).matchAll(/<h[1-6] id="(r-(\d{3,})[^"]*)"/g)) {
      const id = `R-${m[2]}`;
      if (!out.has(id)) out.set(id, `${spec.address}#${m[1]}`);
    }
  }
  anchors.set(project, out);
  return out;
}

/** "1,000" and "212.5". */
export function number(n: number): string {
  return n.toLocaleString("en-US", { maximumFractionDigits: 2 });
}

const sameModel = (a: Model | undefined, b: Model | undefined) => !!a && !!b && a.provider === b.provider && a.model === b.model;

/** The measured agreement of the judge that gave a judged check's outcome
 *  (C010-12; R-035), or undefined when the result names none. */
export function agreementFor(result: Result, check: { name: string; judged_by?: Model }): Agreement | undefined {
  return result.judges?.find((j) => (j.check === undefined || j.check === check.name) && sameModel(j.judge, check.judged_by));
}

/** The page of a judge's measurement, when the build has it. */
export function measurementAddress(runId: string | undefined): string | undefined {
  if (!runId) return undefined;
  const found = history("evals");
  return found?.state === "ok" && found.rows.some((r) => r.id === runId) ? `/projects/evals/evals/${runId}` : undefined;
}

export function share(agreement: { cases: number; agreed: number }): string {
  return `${agreement.agreed} of ${agreement.cases} agreed`;
}
