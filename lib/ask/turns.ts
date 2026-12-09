// The turns of one visit, kept in the open page's memory only (R-047,
// R-048; C-006, rules C006-5 and C006-6). Nothing here stores anything.

export type Turn = { role: "visitor" | "assistant"; text: string };

/** C006-5: at most 6 earlier turns, at most 4,000 characters of text together. */
export const MAX_TURNS = 6;
export const MAX_TURN_CHARACTERS = 4000;

/**
 * The most recent turns that fit the contract's limits, oldest first: the
 * oldest are left out until the rest fit (R-047).
 */
export function fitTurns(turns: readonly Turn[]): Turn[] {
  const kept: Turn[] = [];
  let characters = 0;
  for (let i = turns.length - 1; i >= 0 && kept.length < MAX_TURNS; i--) {
    const length = [...turns[i].text].length;
    if (characters + length > MAX_TURN_CHARACTERS) break;
    characters += length;
    kept.unshift(turns[i]);
  }
  return kept;
}
