// The example questions the "Ask" page offers, read from the file ask-boris
// keeps when the site builds (R-044; C-006, rule C006-14). Showing them
// wakes nothing. A file that is missing or not in the contract's form gives
// no examples: the page is then built with none, as the design says.

import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";

export const EXAMPLES_FILE = "ask-boris/sources/example-questions.yaml";

/** C006-14: one key `questions`, 3 to 6 strings of at most 500 characters, in order. */
export function readExamples(workspace: string): string[] {
  const file = join(workspace, EXAMPLES_FILE);
  if (!existsSync(file)) return [];
  let doc: unknown;
  try {
    doc = parse(readFileSync(file, "utf8"));
  } catch {
    return [];
  }
  const questions = (doc as { questions?: unknown })?.questions;
  if (!Array.isArray(questions) || questions.length < 3 || questions.length > 6) return [];
  if (!questions.every((q) => typeof q === "string" && q.trim() !== "" && [...q].length <= 500)) return [];
  return questions as string[];
}
