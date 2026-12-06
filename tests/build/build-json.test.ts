// R-020, R-021: the built site says which commits it was built from, so the
// timer can compare them with the workspace (ADR-0003).
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

describe("/build.json", () => {
  it("r020_built_site_names_the_commits_it_read", () => {
    const record = JSON.parse(readFileSync(join(process.cwd(), "out", "build.json"), "utf8"));
    expect(Object.keys(record).sort()).toEqual(["built_at", "results_commit", "site_commit", "workspace_commit"]);
    expect(typeof record.workspace_commit).toBe("string");
    expect(Number.isNaN(Date.parse(record.built_at))).toBe(false);
  });
});
