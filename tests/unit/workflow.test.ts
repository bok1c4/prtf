// R-024 (a failed or missing test run blocks the deploy) and R-066 (no key
// where this repository's code runs), with ADR-0006: the rules of the
// site's workflow, read from the file itself.
import { readdirSync, readFileSync } from "node:fs";
import { dirname, relative, resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { parse } from "yaml";

type Step = { uses?: string; run?: string; env?: Record<string, string> };
type Job = { needs?: string | string[]; if?: string; environment?: string; permissions?: unknown; steps: Step[] };

const files = readdirSync(".github/workflows").filter((f) => /\.ya?ml$/.test(f));
const text = readFileSync(".github/workflows/site.yml", "utf8");
const workflow = parse(text) as { on: Record<string, unknown>; permissions: unknown; jobs: Record<string, Job> };
const jobs = workflow.jobs;
const needs = (job: Job) => [job.needs ?? []].flat();

describe("the site's workflow", () => {
  it("r024_one_workflow_for_test_and_deploy", () => {
    expect(files).toEqual(["site.yml"]);
  });

  it("r066_no_trigger_that_runs_a_strangers_code_with_secrets", () => {
    for (const file of files) {
      const t = readFileSync(`.github/workflows/${file}`, "utf8");
      expect(t).not.toMatch(/^\s*(pull_request_target|workflow_run)\s*:/m);
    }
  });

  it("r066_token_is_read_only_and_only_deploy_may_write", () => {
    expect(workflow.permissions).toEqual({ contents: "read" });
    for (const [name, job] of Object.entries(jobs)) {
      if (name === "deploy") expect(job.permissions, name).toEqual({ contents: "write" });
      else expect(job.permissions, name).toBeUndefined();
    }
  });

  it("r026_deploy_writes_only_the_score_branch", () => {
    const record = jobs.deploy.steps.find((s) => s.run?.includes("git push"));
    expect(record?.run).toContain("git push -q origin site-metrics");
    expect(text.match(/git push/g)).toHaveLength(1);
  });

  it("r024_deploy_needs_verify_needs_test", () => {
    expect(needs(jobs.deploy)).toEqual(["verify"]);
    expect(needs(jobs.preview)).toEqual(["verify"]);
    expect(needs(jobs.verify)).toContain("test");
    expect(jobs.verify.if).toContain("needs.test.result == 'success'");
    expect(jobs.deploy.if).toContain("needs.verify.result == 'success'");
    expect(jobs.deploy.if).toContain("github.ref == 'refs/heads/main'");
  });

  it("r066_only_jobs_that_run_no_repository_code_hold_the_key", () => {
    for (const [name, job] of Object.entries(jobs)) {
      const usesSecret = JSON.stringify(job).includes("secrets.");
      if (["deploy", "preview"].includes(name)) {
        expect(usesSecret, name).toBe(true);
        expect(job.steps.some((s) => s.uses?.startsWith("actions/checkout")), name).toBe(false);
        for (const step of job.steps.filter((s) => s.run)) expect(step.run, name).toMatch(/npx --yes vercel@\d+\.\d+\.\d+ deploy --prebuilt|^git init -q record/);
      } else {
        expect(usesSecret, name).toBe(false);
        expect(job.environment, name).toBeUndefined();
      }
    }
  });

  it("r024_production_and_preview_use_their_environments", () => {
    expect(jobs.deploy.environment).toBe("Production");
    expect(jobs.preview.environment).toBe("Preview");
    expect(jobs.preview.if).toContain("github.event.pull_request.head.repo.full_name == github.repository");
  });

  it("r066_every_action_is_pinned_to_a_commit", () => {
    const uses = [...text.matchAll(/uses:\s*(\S+)/g)].map((m) => m[1]);
    expect(uses.length).toBeGreaterThan(0);
    for (const ref of uses) expect(ref).toMatch(/^[\w.-]+\/[\w.-]+@[0-9a-f]{40}$/);
  });

  it("r066_no_event_text_in_a_shell_command", () => {
    for (const job of Object.values(jobs)) {
      for (const step of job.steps) expect(step.run ?? "").not.toMatch(/\$\{\{/);
    }
  });

  it("r020_timer_runs_at_least_every_six_hours", () => {
    const cron = (workflow.on.schedule as { cron: string }[])[0].cron;
    expect(cron.split(" ")[1]).toBe("*/3");
    expect(jobs.changed.if).toBe("github.event_name == 'schedule'");
  });

  it("r021_test_runs_on_a_timer_only_when_the_workspace_moved", () => {
    expect(jobs.test.if).toContain("needs.changed.outputs.build == 'true'");
  });
});

describe("hosting settings", () => {
  it("r024_vercel_builds_nothing_from_git", () => {
    const config = JSON.parse(readFileSync("vercel.json", "utf8"));
    expect(config.git).toEqual({ deploymentEnabled: false });
  });
});

describe("the timer's job installs nothing (R-020)", () => {
  // The `changed` job runs scripts/timer-decision.mjs with Node alone, no
  // `npm ci`. On 2026-12-09 an import of the `yaml` package reached it
  // through scripts/fetch-workspace.mjs and the timer stopped deciding.
  it("r020_the_timer_imports_only_node_built_ins_and_the_repositorys_own_files", () => {
    const seen = new Set<string>();
    const packages: string[] = [];
    const walk = (file: string) => {
      if (seen.has(file)) return;
      seen.add(file);
      const text = readFileSync(file, "utf8");
      for (const m of text.matchAll(/^\s*(?:import|export)\s[^"']*?from\s+["']([^"']+)["']/gm)) {
        const spec = m[1];
        if (spec.startsWith("node:")) continue;
        if (spec.startsWith(".")) walk(resolve(dirname(file), spec));
        else packages.push(`${spec} (from ${relative(process.cwd(), file)})`);
      }
    };
    walk(resolve("scripts/timer-decision.mjs"));
    expect(packages).toEqual([]);
    expect(seen.size).toBeGreaterThan(1);
  });
});
