// R-026 on the built page of the project `site` (built with
// METRICS_DIR=tests/fixtures/metrics), and R-008: other projects have no
// such part.
import { describe, expect, it } from "vitest";
import { page } from "../support/built-page";

describe("page scores on the site's project page", () => {
  it("r026_three_deploys_listed_newest_first_with_commit_and_scores", async () => {
    const { html, text } = await page("/projects/site");
    expect(html).toContain("data-page-scores");
    const order = ["2026-12-07", "2026-12-06", "2026-12-05"].map((d) => text.indexOf(d));
    expect(order.every((i) => i > 0)).toBe(true);
    expect(order).toEqual([...order].sort((a, b) => a - b));
    expect(text).toContain("ccccccc");
    expect(text).toContain("/ 64 98");
  });

  it("r026_a_low_page_speed_is_shown_as_measured", async () => {
    expect((await page("/projects/site")).text).toContain("/ 71 100");
  });

  it("r026_a_failed_measurement_says_not_measured_without_scores", async () => {
    const { html } = await page("/projects/site");
    const row = html.match(/<tr data-measurement="not-measured">[\s\S]*?<\/tr>/)?.[0] ?? "";
    expect(row).toContain("not measured");
    expect(row).toContain("bbbbbbb");
    expect(row).not.toMatch(/>\d{1,3}</);
  });

  it("r008_no_page_scores_on_other_projects", async () => {
    expect((await page("/projects/platform")).html).not.toContain("data-page-scores");
  });
});
