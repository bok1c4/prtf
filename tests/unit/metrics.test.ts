// R-026: page scores are measured as the middle of three runs and kept with
// their history; a measurement that could not be taken is "not measured".
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { readMeasurements } from "@/lib/metrics";
import { median, pageResult, scoresOf } from "@/scripts/measure-pages.mjs";

describe("measuring", () => {
  it("r026_scores_come_from_the_report_as_0_to_100", () => {
    const report = JSON.parse(readFileSync("tests/fixtures/lighthouse/report.json", "utf8"));
    expect(scoresOf(report)).toEqual({ performance: 73, accessibility: 100 });
    expect(scoresOf({})).toEqual({ performance: null, accessibility: null });
  });

  it("r026_the_middle_of_three_runs_is_kept", () => {
    expect(median([90, 40, 70])).toBe(70);
    expect(pageResult("/", [{ performance: 90, accessibility: 100 }, { performance: 40, accessibility: 100 }, { performance: 70, accessibility: 98 }])).toEqual({ address: "/", performance: 70, accessibility: 100 });
  });

  it("r026_a_run_without_a_score_makes_the_page_not_measured", () => {
    expect(pageResult("/", [{ performance: 90, accessibility: 100 }, { performance: null, accessibility: 100 }, { performance: 70, accessibility: 100 }]).performance).toBeNull();
  });
});

describe("the history", () => {
  const all = readMeasurements("tests/fixtures/metrics");

  it("r026_newest_first", () => {
    const dates = all.filter((m) => "measured_at" in m).map((m) => ("measured_at" in m ? m.measured_at : ""));
    expect(dates).toEqual(["2026-12-07T10:00:00.000Z", "2026-12-06T10:00:00.000Z", "2026-12-05T10:00:00.000Z"]);
  });

  it("r026_failed_measurement_is_kept_as_not_measured", () => {
    const failed = all.find((m) => "measured_at" in m && m.measured_at.startsWith("2026-12-06"));
    expect(failed && "not_measured" in failed && failed.not_measured).toContain("failed");
  });

  it("r026_an_unreadable_file_is_listed_last", () => {
    expect(all.at(-1)).toEqual({ file: "broken.json", unreadable: true });
  });

  it("r026_no_folder_means_no_history", () => {
    expect(readMeasurements("tests/fixtures/no-such-folder")).toEqual([]);
  });
});
