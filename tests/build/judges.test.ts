// T-21: a judge's agreement beside every score it gave (R-035), and the
// judges' own measurements (R-036). Built from tests/fixtures/results.
import { describe, expect, it } from "vitest";
import { page } from "../support/built-page";

const PASSED = "/projects/ask-boris/evals/20261210T101500Z-0123456";
const FAILED = "/projects/ask-boris/evals/20261210T200000Z-fa11ed0";
const MEASUREMENT = "/projects/evals/evals/20261209T090000Z-89abcde";
const STOPPED = "/projects/evals/evals/20261213T090000Z-3456789";

const caseText = (html: string, id: string) =>
  (html.match(new RegExp(`<details[^>]*data-case="${id}"[^>]*>([\\s\\S]*?)</details>`))?.[0] ?? "");
const text = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/&#x27;|&#39;/g, "'").replace(/\s+/g, " ");

describe("agreement beside a judged score (R-035)", () => {
  it("r035_the_judge_and_its_agreement_stand_beside_the_check_with_a_link", async () => {
    const c = caseText((await page(PASSED)).html, "answers-with-source");
    expect(text(c)).toContain("19 of 20");
    expect(text(c)).toContain("example-judge");
    expect(c).toContain(`href="${MEASUREMENT}"`);
  });

  it("r035_a_check_that_was_not_judged_says_so", async () => {
    expect(text(caseText((await page(FAILED)).html, "answers-with-source"))).toContain("supported_by_sources not judged");
  });
});

describe("the judges' measurements (R-036)", () => {
  it("r036_the_evals_page_lists_the_measurements", async () => {
    const { html } = await page("/projects/evals/evals");
    expect(html).toContain(`href="${MEASUREMENT}"`);
    expect(html).toContain(`href="${STOPPED}"`);
    expect(text(html)).toContain("19 of 20 agreed");
  });

  it("r036_a_measurement_shows_its_agreement_disagreements_and_every_labelled_case", async () => {
    const { html } = await page(MEASUREMENT);
    const t = text(html);
    expect(t).toContain("19 of 20 agreed");
    expect(t).toContain("The owner said fail and the judge said pass: 1");
    expect(t).toContain("The owner said pass and the judge said fail: 0");
    const labelled = [...html.matchAll(/data-labelled="([^"]+)"/g)].map((m) => m[1]);
    expect(labelled.length).toBe(20);
    expect(t).toContain("label-02");
  });

  it("r036_a_measurement_that_did_not_finish_names_the_pair_it_attempted_and_no_agreement", async () => {
    const t = text((await page(STOPPED)).html);
    expect(t).toContain("supported_by_sources");
    expect(t).toContain("example-judge");
    expect(t).not.toMatch(/\d+ of \d+ agreed/);
  });
});
