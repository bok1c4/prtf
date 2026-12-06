// R-005 (the phase shown is the phase recorded), R-006 (the gate table as
// written), R-007 (a status that cannot be read is said to be unreadable).
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { readGates, readPhase, readStatus } from "@/lib/workspace/status";

const fixture = (p: string) => readFileSync(join("tests/fixtures/workspace", p, "STATUS.md"), "utf8");

describe("a project's status", () => {
  it("r005_phase_is_the_phase_recorded", () => {
    expect(readPhase(fixture("evals"))).toBe("Spec");
    expect(readPhase(fixture("platform"))).toBe("Build");
    expect(readPhase(fixture("evals").replace("Phase: Spec", "Phase: Design"))).toBe("Design");
  });

  it("r006_gate_rows_are_shown_as_written", () => {
    const gates = readGates(fixture("platform"));
    expect(gates?.map((g) => g.gate)).toEqual(["Brief", "Spec", "Design document", "Code", "Eval set and published result", "Live deployment"]);
    expect(gates?.[0].state).toBe("Approved 2026-12-04");
  });

  it("r007_unknown_phase_word_is_unreadable", () => {
    expect(readPhase(fixture("ask-boris"))).toBeNull();
    expect(readStatus(fixture("ask-boris")).gates).not.toBeNull();
  });

  it("r007_gate_table_without_six_rows_in_order_is_unreadable", () => {
    expect(readGates(fixture("odoo-copilot"))).toBeNull();
    expect(readPhase(fixture("odoo-copilot"))).toBe("Brief");
    const swapped = fixture("platform").replace("| Brief |", "| X |");
    expect(readGates(swapped)).toBeNull();
  });

  it("r007_missing_status_file_is_unreadable", () => {
    expect(readStatus(null)).toEqual({ phase: null, gates: null });
  });

  it("r007_reads_the_real_workspace_form", () => {
    const text = "# Status: x\n\n- Last updated: 2026-12-06\n- Phase: Build\n\n| Gate | State |\n| --- | --- |\n| Brief | Approved 2026-12-04 |\n| Spec | Approved 2026-12-03 (G-1 to G-4 only); amended |\n| Design document | Approved |\n| Code | In progress: `platformctl` |\n| Eval set and published result | None |\n| Live deployment | None |\n\n## Now\n";
    expect(readStatus(text).phase).toBe("Build");
    expect(readStatus(text).gates?.[3].state).toBe("In progress: `platformctl`");
  });
});
