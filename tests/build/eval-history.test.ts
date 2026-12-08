// T-19: a project's eval history (R-008, R-028 to R-031, R-038 to R-040),
// built from tests/fixtures/results.
import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { OUT, page } from "../support/built-page";

const rows = (html: string) => [...html.matchAll(/<li[^>]*data-run="([^"]+)"[^>]*>([\s\S]*?)<\/li>/g)].map((m) => ({ id: m[1], tag: m[0].slice(0, m[0].indexOf(">") + 1), html: m[2], text: m[2].replace(/<[^>]+>/g, " ").replace(/&#x27;|&#39;/g, "'").replace(/\s+/g, " ").trim() }));
const row = async (project: string, id: string) => {
  const found = rows((await page(`/projects/${project}/evals`)).html).find((r) => r.id === id);
  if (!found) throw new Error(`no row ${id}`);
  return found;
};

describe("which projects have an eval page (R-008, R-028)", () => {
  it("r028_a_project_with_a_list_has_an_eval_page_its_project_page_links_to", async () => {
    expect((await page("/projects/ask-boris/evals")).status).toBe(200);
    expect((await page("/projects/ask-boris")).html).toMatch(/data-eval-link[^>]*href="\/projects\/ask-boris\/evals"|href="\/projects\/ask-boris\/evals"[^>]*data-eval-link/);
  });

  it("r028_a_project_without_a_folder_has_no_eval_page_and_no_eval_part", async () => {
    expect(existsSync(join(OUT, "projects/incident-agent/evals.html"))).toBe(false);
    const { html, text } = await page("/projects/incident-agent");
    expect(html).not.toContain("data-eval-link");
    expect(text).not.toMatch(/eval results/i);
  });
});

describe("the history (R-029, R-030)", () => {
  it("r029_every_run_in_the_order_of_the_list", async () => {
    expect(rows((await page("/projects/ask-boris/evals")).html).map((r) => r.id)).toEqual([
      "20261211T080000Z-1234567",
      "20261210T230000Z-abcdef0",
      "20261210T200000Z-fa11ed0",
      "20261210T150000Z-0000001",
      "20261210T140000Z-0000002",
      "20261210T130000Z-0000003",
      "20261210T101500Z-0123456",
      "20261209T070000Z-2345678",
    ]);
  });

  it("r029_each_run_has_its_date_commit_and_verdict", async () => {
    const r = await row("ask-boris", "20261210T200000Z-fa11ed0");
    expect(r.text).toContain("2026-12-10 20:00 UTC");
    expect(r.text).toContain("fa11ed0");
    expect(r.html).toContain('href="https://github.com/bok1c4/portfolio-workspace/commit/fa11ed0000000000000000000000000000000000"');
    expect(r.text).toMatch(/\bfailed\b/i);
  });

  it("r029_counts_from_the_list_entry", async () => {
    expect((await row("ask-boris", "20261210T200000Z-fa11ed0")).text).toContain("2 of 3 cases passed");
  });

  it("r029_counts_read_from_the_result_when_the_entry_has_none", async () => {
    expect((await row("ask-boris", "20261210T101500Z-0123456")).text).toContain("3 of 3 cases passed");
  });

  it("r030_a_run_that_did_not_finish_has_its_reason_in_words_and_no_count", async () => {
    const r = await row("ask-boris", "20261211T080000Z-1234567");
    expect(r.text).toContain("The day's free allowance ran out during the run");
    expect(r.text).not.toMatch(/\d+ of \d+/);
  });

  it("r030_a_reason_the_site_does_not_know_is_shown_as_its_text", async () => {
    expect((await row("ask-boris", "20261210T230000Z-abcdef0")).text).toContain("did not finish: quota_shuffled");
  });
});

describe("the last run that passed (R-031)", () => {
  it("r031_only_the_run_named_by_last_passed_is_marked", async () => {
    const marked = rows((await page("/projects/ask-boris/evals")).html).filter((r) => r.tag.includes("data-last-passed"));
    expect(marked.map((r) => r.id)).toEqual(["20261210T101500Z-0123456"]);
    expect(marked[0].text).toContain("last run that passed");
  });

  it("r031_with_none_the_page_says_no_run_has_passed_yet", async () => {
    const { html, text } = await page("/projects/odoo-copilot/evals");
    expect(text).toContain("No run has passed yet.");
    expect(html).not.toContain("data-last-passed");
  });

  it("r031_the_evals_page_says_nothing_about_a_last_run_that_passed", async () => {
    const { text } = await page("/projects/evals/evals");
    expect(text).not.toMatch(/last run that passed|no run has passed/i);
  });

  it.each(["ask-boris", "evals", "odoo-copilot", "platform", "doc-intake"])("r031_no_run_is_called_live_or_deployed %s", async (project) => {
    expect((await page(`/projects/${project}/evals`)).text).not.toMatch(/\b(live|deployed)\b/i);
  });
});

describe("files that cannot be read (R-038 to R-040)", () => {
  it("r038_a_result_in_a_newer_format_is_listed_as_such_with_its_file", async () => {
    const r = await row("ask-boris", "20261210T140000Z-0000002");
    expect(r.text).toContain("published in a newer format");
    expect(r.html).toContain("/blob/eval-results/ask-boris/runs/20261210T140000Z-0000002.json");
  });

  it("r039_a_missing_result_is_listed_with_its_verdict_from_the_list", async () => {
    const r = await row("ask-boris", "20261210T150000Z-0000001");
    expect(r.text).toContain("result could not be read");
    expect(r.text).toMatch(/\bfailed\b/i);
    expect(r.html).toContain("/blob/eval-results/ask-boris/runs/20261210T150000Z-0000001.json");
  });

  it("r039_a_result_that_breaks_the_schema_is_listed_as_such", async () => {
    expect((await row("ask-boris", "20261210T130000Z-0000003")).text).toContain("result could not be read");
  });

  it.each(["platform", "doc-intake"])("r040_a_list_that_cannot_be_read %s", async (project) => {
    const { status, html, text } = await page(`/projects/${project}/evals`);
    expect(status).toBe(200);
    expect(text).toContain("The list of results could not be read.");
    expect(html).toContain(`/blob/eval-results/${project}/index.json`);
    expect(rows(html)).toEqual([]);
  });
});
