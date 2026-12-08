// T-20: a page for every result (R-032 to R-034, R-037, R-041, R-064;
// R-030 as changed by S-9, R-038 and R-039 on the run's own page). Built from
// tests/fixtures/results.
import { describe, expect, it } from "vitest";
import { page } from "../support/built-page";

const PASSED = "/projects/ask-boris/evals/20261210T101500Z-0123456";
const FAILED = "/projects/ask-boris/evals/20261210T200000Z-fa11ed0";
const LIMIT = "/projects/ask-boris/evals/20261211T080000Z-1234567";
const NO_RESULT = "/projects/ask-boris/evals/20261209T070000Z-2345678";
const NEWER = "/projects/ask-boris/evals/20261210T140000Z-0000002";
const MISSING = "/projects/ask-boris/evals/20261210T150000Z-0000001";

const caseOf = (html: string, id: string) => {
  const m = html.match(new RegExp(`<(?:section|details)[^>]*data-case="${id}"[^>]*>([\\s\\S]*?)</(?:section|details)>`));
  if (!m) throw new Error(`no case ${id}`);
  return { html: m[0], text: m[1].replace(/<[^>]+>/g, " ").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/\s+/g, " ") };
};

describe("a page for every result (R-032)", () => {
  it("r032_every_run_of_the_list_has_a_page_its_entry_links", async () => {
    const history = (await page("/projects/ask-boris/evals")).html;
    for (const run of [PASSED, FAILED, LIMIT, NO_RESULT, NEWER, MISSING]) {
      expect((await page(run)).status, run).toBe(200);
      expect(history).toContain(`href="${run}"`);
    }
  });

  it("r032_the_page_shows_verdict_date_commit_and_harness_version", async () => {
    const { text } = await page(FAILED);
    expect(text).toMatch(/\bfailed\b/i);
    expect(text).toContain("2026-12-10 20:00 UTC");
    expect(text).toContain("fa11ed0");
    expect(text).toContain("harness 0.1.0");
  });
});

describe("scores beside their thresholds (R-033)", () => {
  it("r033_each_requirement_with_its_counts_threshold_and_whether_met", async () => {
    const { text } = await page(FAILED);
    expect(text).toContain("R-001 0 of 1, at least 1 needed, not met");
    expect((await page(PASSED)).text).toContain("R-001 1 of 1, at least 1 needed, met");
  });

  it("r033_requirements_without_case_and_not_measured_are_shown", async () => {
    const { text } = await page(PASSED);
    expect(text).toContain("R-003");
    expect(text).toContain("How much scores vary between two runs on the same commit.");
  });
});

describe("cases in full (R-034, R-064)", () => {
  it("r034_a_failed_case_names_its_failed_check_and_shows_input_and_output", async () => {
    const c = caseOf((await page(FAILED)).html, "answers-with-source");
    expect(c.html).toContain("data-case-failed");
    expect(c.text).toContain("cites_required failed");
    expect(c.text).toContain("Which language is the example service written in?");
    expect(c.text).toContain("Rust.");
  });

  it("r034_a_case_whose_feature_raised_an_error_shows_the_error_and_no_output", async () => {
    const c = caseOf((await page(FAILED)).html, "raises-an-error");
    expect(c.text).toContain("TimeoutError");
    expect(c.html).not.toContain("data-output");
  });

  it("r034_the_models_that_answered_are_shown", async () => {
    expect(caseOf((await page(PASSED)).html, "answers-with-source").text).toContain("example-model");
  });

  it("r064_markup_in_an_output_is_shown_as_characters", async () => {
    const { html } = await page(FAILED);
    expect(html).toContain("&lt;script&gt;alert(1)&lt;/script&gt;");
    expect(html).not.toContain("<script>alert(1)</script>");
  });
});

describe("usage (R-037)", () => {
  it("r037_an_estimated_usage_is_marked_estimated", async () => {
    expect((await page(FAILED)).text).toMatch(/estimated/i);
  });

  it("r037_a_lower_bound_is_shown_as_at_least", async () => {
    const { text } = await page(NO_RESULT);
    expect(text).toContain("at least 214 units");
  });

  it("r037_the_limits_are_shown", async () => {
    expect((await page(PASSED)).text).toContain("of 1,000 units");
  });
});

describe("from a result to its evidence (R-041)", () => {
  it("r041_commit_file_ci_run_and_requirement_links", async () => {
    const { html } = await page(PASSED);
    expect(html).toContain('href="https://github.com/bok1c4/portfolio-workspace/commit/0123456789abcdef0123456789abcdef01234567"');
    expect(html).toContain("/blob/eval-results/ask-boris/runs/20261210T101500Z-0123456.json");
    expect(html).toContain('href="https://github.com/bok1c4/portfolio-workspace/actions/runs/1"');
    expect(html).toContain('href="/projects/ask-boris/docs/spec#r-001-answers-come-from-the-source-material"');
  });

  it("r041_a_ci_run_url_elsewhere_is_text_not_a_link", async () => {
    const { html, text } = await page(FAILED);
    expect(text).toContain("https://ci.example.invalid/actions/runs/1");
    expect(html).not.toContain('href="https://ci.example.invalid');
  });

  it("r041_no_ci_link_without_ci_run_url", async () => {
    expect((await page(LIMIT)).html).not.toContain("/actions/runs/");
  });
});

describe("runs that did not finish or cannot be read (R-030, R-038, R-039)", () => {
  it("r030_its_page_says_why_and_shows_no_count", async () => {
    const { text } = await page(LIMIT);
    expect(text).toContain("The day's free allowance ran out during the run");
    // No score: the result's own reason_detail may say how far the run got
    // ("after 6 of 20 cases", C010-10), which is not a count of cases passed.
    expect(text).not.toMatch(/\d+ of \d+ cases passed/);
    expect(text).not.toMatch(/\d+ of \d+, at least/);
  });

  it("r030_the_results_own_reason_detail_is_shown_as_written_and_no_score_is", async () => {
    // R-030 as changed by S-9 (workspace site/docs/spec-amendments.md).
    const { text } = await page(LIMIT);
    expect(text).toContain("The development share of the daily allowance was spent after 6 of 20 cases.");
    expect(text).not.toMatch(/\d+ of \d+ cases passed/);
    expect(text).not.toMatch(/\d+ of \d+, at least/);
  });

  it("r038_a_newer_format_page_holds_only_that_sentence_and_the_link", async () => {
    const { html, text } = await page(NEWER);
    expect(text).toContain("published in a newer format");
    expect(html).toContain("/blob/eval-results/ask-boris/runs/20261210T140000Z-0000002.json");
    expect(html).not.toContain("data-requirements");
  });

  it("r039_an_unreadable_result_page_says_so_with_the_link", async () => {
    const { html, text } = await page(MISSING);
    expect(text).toContain("result could not be read");
    expect(html).toContain("/blob/eval-results/ask-boris/runs/20261210T150000Z-0000001.json");
  });
});

describe("a block that can scroll can be reached by keyboard (R-025)", () => {
  // Found on the real site: a case's expected values scroll inside their
  // block, and a scrollable block must take focus.
  it("r025_every_scrollable_block_of_a_case_takes_focus_and_has_a_name", async () => {
    const { html } = await page(FAILED);
    const blocks = [...html.matchAll(/<(pre|p)[^>]*class="[^"]*max-h-96[^"]*"[^>]*>/g)].map((m) => m[0]);
    expect(blocks.length).toBeGreaterThan(0);
    for (const b of blocks) {
      expect(b).toContain('tabindex="0"');
      expect(b).toMatch(/aria-label="[^"]+"/);
    }
  });
});
