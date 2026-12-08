// Published eval results: the only code that reads contract C-010 (site
// design, "results"; T-18). Every file is checked against the contract's
// schema, read from the workspace at the built commit. A list or a result
// that cannot be read is said so, and never stops the build (R-038 to
// R-040).

import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, posix, resolve } from "node:path";
import Ajv2020 from "ajv/dist/2020";
import addFormats from "ajv-formats";
import { readManifest, workspaceDir } from "@/lib/build/manifest";

/** The format version this site reads (C010-15). */
export const FORMAT_VERSION = 1;

export type Verdict = "passed" | "failed" | "did_not_finish";
export type Kind = "eval" | "judge_agreement";

export type IndexEntry = {
  id: string;
  file: string;
  kind: Kind;
  ran_at: string;
  commit: string;
  verdict: Verdict;
  reason?: string;
  cases?: number;
  passed?: number;
};

export type Index = {
  format_version: 1;
  document: "index";
  project: string;
  last_passed: string | null;
  runs: IndexEntry[];
};

export type Model = { provider: string; model: string; family?: string; fell_back?: boolean };

export type Usage = {
  workers_ai_units: number;
  openrouter_requests: number;
  estimated: boolean;
  lower_bound?: boolean;
  limit_workers_ai_units: number;
  limit_openrouter_requests: number;
  preparation_workers_ai_units?: number;
};

export type Agreement = {
  check?: string;
  judge: Model;
  cases: number;
  agreed: number;
  share: number;
  owner_fail_judge_pass: number;
  owner_pass_judge_fail: number;
  measured_at: string;
  run_id?: string;
  instructions_version?: string;
  label_set_digest?: string;
};

/** A result as C010-8 to C010-13 describe it. Fields a kind does not have
 *  are absent; the schema has already checked which. */
export type Result = {
  format_version: 1;
  document: "result";
  id: string;
  project: string;
  kind: Kind;
  commit: string;
  ran_at: string;
  verdict: Verdict;
  harness_version: string;
  ci_run_url?: string;
  usage: Usage;
  reason?: string;
  reason_detail?: string;
  eval_set?: Record<string, unknown>;
  requirements?: { id: string; cases: number; passed: number; min_passed: number; must_pass_failed: number; met: boolean }[];
  requirements_without_case?: string[];
  checks?: { name: string; kind: "fixed" | "judged"; cases: number; passed: number; not_judged?: number }[];
  cases?: Record<string, unknown>[];
  judges?: Agreement[];
  agreements?: Agreement[];
  labelled_cases?: Record<string, unknown>[];
  attempted?: Record<string, unknown>;
  sampling?: Record<string, unknown> | null;
  not_measured?: string[];
};

export type IndexRead = { state: "ok"; index: Index } | { state: "unreadable"; file: string; why: string };
export type ResultRead =
  | { state: "ok"; result: Result }
  | { state: "newer"; file: string; version: number }
  | { state: "unreadable"; file: string; why: string };

/** Where the results root's files come from: a folder (tests, a fixture
 *  build) or the blobless clone of the results branch (a real build). */
export type ResultsSource = {
  /** Every file under the results root, as paths relative to it. */
  files(): Set<string>;
  /** The text of each path that exists; a missing path is left out. */
  read(paths: string[]): Map<string, string>;
};

/** A folder as the results root. `map` turns a root path into a path of
 *  the folder (used to read the contract's examples, which are not laid
 *  out as a results root). */
export function dirSource(root: string, map: (path: string) => string = (p) => p): ResultsSource {
  let listing: Set<string> | undefined;
  const walk = (dir: string, prefix: string): string[] =>
    readdirSync(join(root, dir), { withFileTypes: true }).flatMap((e) =>
      e.isDirectory() ? walk(join(dir, e.name), `${prefix}${e.name}/`) : [`${prefix}${e.name}`],
    );
  return {
    files: () => (listing ??= new Set(existsSync(root) ? walk("", "") : [])),
    read(paths) {
      const out = new Map<string, string>();
      for (const path of paths) {
        const file = join(root, map(path));
        if (existsSync(file)) out.set(path, readFileSync(file, "utf8"));
      }
      return out;
    },
  };
}

/** The results branch as fetched by scripts/fetch-workspace.mjs: trees
 *  only, with the files the pages need already checked out in one batch
 *  (ADR-0002; R-069). Any other file is read with `git cat-file`, which
 *  takes no lock, since the build reads from several processes at once. */
export function gitSource(dir: string, commit: string): ResultsSource {
  let listing: Set<string> | undefined;
  const git = (args: string[]) => execFileSync("git", ["-C", dir, ...args], { encoding: "utf8", maxBuffer: 512 * 1024 * 1024, stdio: ["ignore", "pipe", "inherit"] });
  const files = () => (listing ??= new Set(git(["ls-tree", "-r", "--name-only", commit]).split("\n").filter(Boolean)));
  return {
    files,
    read(paths) {
      const out = new Map<string, string>();
      for (const p of paths) {
        if (!files().has(p)) continue;
        const local = join(dir, p);
        out.set(p, existsSync(local) ? readFileSync(local, "utf8") : git(["cat-file", "blob", `${commit}:${p}`]));
      }
      return out;
    },
  };
}

/** A check of a file against the contract's schema. */
export function makeValidator(schemaText: string): (doc: unknown) => boolean {
  const ajv = new Ajv2020({ allErrors: false, strict: false });
  addFormats(ajv);
  const check = ajv.compile(JSON.parse(schemaText));
  return (doc) => check(doc) === true;
}

/** Projects that have a list of results (R-028). */
export function projectsWithResults(source: ResultsSource): string[] {
  return [...source.files()].filter((f) => /^[^/]+\/index\.json$/.test(f)).map((f) => f.split("/")[0]);
}

const parse = (text: string): unknown => {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
};

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

/** A project's list, or undefined when it has none (C010-6). */
export function readIndex(source: ResultsSource, validate: (doc: unknown) => boolean, project: string): IndexRead | undefined {
  const file = `${project}/index.json`;
  if (!source.files().has(file)) return undefined;
  const doc = parse(source.read([file]).get(file) ?? "");
  const unreadable = (why: string): IndexRead => ({ state: "unreadable", file, why });
  if (!isObject(doc)) return unreadable("not JSON");
  if (doc.format_version !== FORMAT_VERSION) return unreadable(`format version ${String(doc.format_version)}`);
  if (doc.document !== "index" || !validate(doc)) return unreadable("does not match the contract's schema");
  if (doc.project !== project) return unreadable("names another project");
  return { state: "ok", index: doc as Index };
}

/** The file of a run, as a path under the results root, or undefined when
 *  the list points outside the project's folder. */
export function resultPath(project: string, file: string): string | undefined {
  const path = posix.normalize(`${project}/${file}`);
  return path.startsWith(`${project}/`) && !posix.isAbsolute(file) ? path : undefined;
}

/** Every given run of a project's list, read in one batch (R-038, R-039). */
export function readResults(source: ResultsSource, validate: (doc: unknown) => boolean, project: string, entries: IndexEntry[]): Map<string, ResultRead> {
  const paths = new Map(entries.map((e) => [e.id, resultPath(project, e.file)]));
  const texts = source.read([...paths.values()].filter((p): p is string => p !== undefined));
  const out = new Map<string, ResultRead>();
  for (const entry of entries) {
    const path = paths.get(entry.id);
    const file = path ?? `${project}/${entry.file}`;
    const unreadable = (why: string) => out.set(entry.id, { state: "unreadable", file, why });
    if (!path) {
      unreadable("its path leaves the project's folder");
      continue;
    }
    const text = texts.get(path);
    if (text === undefined) {
      unreadable("the file does not exist");
      continue;
    }
    const doc = parse(text);
    if (!isObject(doc)) {
      unreadable("not JSON");
      continue;
    }
    if (typeof doc.format_version === "number" && doc.format_version > FORMAT_VERSION) {
      out.set(entry.id, { state: "newer", file, version: doc.format_version });
      continue;
    }
    if (doc.format_version !== FORMAT_VERSION || doc.document !== "result" || !validate(doc)) {
      unreadable("does not match the contract's schema");
      continue;
    }
    if (doc.id !== entry.id || doc.project !== project) {
      unreadable("is not the run its list entry names");
      continue;
    }
    out.set(entry.id, { state: "ok", result: doc as Result });
  }
  return out;
}

/** The schema's place in the workspace (C-010). */
export const SCHEMA_FILE = "evals/contracts/c-010-eval-result.schema.json";

type Results = { source: ResultsSource; validate: (doc: unknown) => boolean; commit: string | null };
let cache: Results | undefined;

/** This build's results root and the contract's check, loaded once. With no
 *  results branch the root is empty and no project has results (R-028). */
export function siteResults(): Results {
  if (cache) return cache;
  const manifest = readManifest();
  const schema = join(workspaceDir(manifest), SCHEMA_FILE);
  // Without the schema nothing can be checked, so nothing is read as valid.
  const validate = existsSync(schema) ? makeValidator(readFileSync(schema, "utf8")) : () => false;
  const source = manifest.results_dir
    ? dirSource(manifest.results_dir)
    : manifest.results_commit
      ? gitSource(resolve(".workspace", "results"), manifest.results_commit)
      : dirSource(resolve(".workspace", "no-results"));
  cache = { source, validate, commit: manifest.results_commit };
  return cache;
}
