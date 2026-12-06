// R-021: no deploy when nothing changed; R-020: a change in the workspace
// leads to a build. The decision the timer's run takes (ADR-0003).
import { describe, expect, it } from "vitest";
import { buildNeeded } from "@/lib/build/changed.mjs";
import { parseRemoteHeads } from "@/scripts/fetch-workspace.mjs";

const live = { site_commit: "s1", workspace_commit: "w1", results_commit: "r1", built_at: "2026-12-06T00:00:00Z" };

describe("whether the timer builds", () => {
  it("r021_no_build_when_nothing_changed", () => {
    expect(buildNeeded(live, { workspace_commit: "w1", results_commit: "r1" })).toBe(false);
  });

  it("r021_no_build_when_there_are_still_no_results", () => {
    expect(buildNeeded({ ...live, results_commit: null }, { workspace_commit: "w1", results_commit: null })).toBe(false);
  });

  it("r020_build_when_main_moved", () => {
    expect(buildNeeded(live, { workspace_commit: "w2", results_commit: "r1" })).toBe(true);
  });

  it("r020_build_when_a_result_was_published", () => {
    expect(buildNeeded(live, { workspace_commit: "w1", results_commit: "r2" })).toBe(true);
    expect(buildNeeded({ ...live, results_commit: null }, { workspace_commit: "w1", results_commit: "r1" })).toBe(true);
  });

  it("r020_build_when_the_live_site_cannot_be_read", () => {
    expect(buildNeeded(null, { workspace_commit: "w1", results_commit: "r1" })).toBe(true);
    expect(buildNeeded({ something: "else" }, { workspace_commit: "w1", results_commit: "r1" })).toBe(true);
  });
});

describe("reading the workspace's branches", () => {
  it("r020_reads_the_heads_from_ls_remote", () => {
    const output = "aaa111\trefs/heads/main\nbbb222\trefs/heads/eval-results\n";
    expect(parseRemoteHeads(output)).toEqual({ main: "aaa111", "eval-results": "bbb222" });
    expect(parseRemoteHeads("aaa111\trefs/heads/main\n")).toEqual({ main: "aaa111" });
  });
});
