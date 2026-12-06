// A project's phase and gate table, read from its STATUS.md (R-005 to
// R-007; the form is fixed in the workspace's shared/CONVENTIONS.md).
// What cannot be read is said to be unreadable, never guessed.

export const PHASES = ["Initialized", "Brief", "Spec", "Design", "Build", "Live"] as const;
export type Phase = (typeof PHASES)[number];

export const GATES = [
  "Brief",
  "Spec",
  "Design document",
  "Code",
  "Eval set and published result",
  "Live deployment",
] as const;

export type GateRow = { gate: (typeof GATES)[number]; state: string };

export type Status = {
  /** null when the file has no `Phase:` line with one of the six words. */
  phase: Phase | null;
  /** null when the gate table is not the six rows in order. */
  gates: GateRow[] | null;
};

function cellsOf(line: string): string[] | null {
  const trimmed = line.trim();
  if (!trimmed.startsWith("|") || !trimmed.endsWith("|")) return null;
  return trimmed.slice(1, -1).split("|").map((cell) => cell.trim());
}

export function readPhase(text: string): Phase | null {
  const value = text.match(/^- Phase: (.*)$/m)?.[1]?.trim();
  return value && (PHASES as readonly string[]).includes(value) ? (value as Phase) : null;
}

export function readGates(text: string): GateRow[] | null {
  const lines = text.split("\n");
  const header = lines.findIndex((line) => {
    const cells = cellsOf(line);
    return cells?.length === 2 && cells[0] === "Gate" && cells[1] === "State";
  });
  if (header === -1) return null;
  const rows: GateRow[] = [];
  for (const line of lines.slice(header + 2)) {
    const cells = cellsOf(line);
    if (!cells) break;
    if (cells.length !== 2) return null;
    rows.push({ gate: cells[0] as GateRow["gate"], state: cells[1] });
  }
  if (rows.length !== GATES.length) return null;
  return rows.every((row, i) => row.gate === GATES[i]) ? rows : null;
}

/** A project's status; `text` is null when the project has no STATUS.md. */
export function readStatus(text: string | null): Status {
  if (text === null) return { phase: null, gates: null };
  return { phase: readPhase(text), gates: readGates(text) };
}
