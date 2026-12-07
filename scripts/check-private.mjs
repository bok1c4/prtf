// Fails when a built page holds a name the owner keeps private (R-076).
// The names are kept here only as SHA-256 hashes of the lower-cased word,
// so this public repository never spells them out. Every word of every
// page, links included, is hashed and compared.
//
//   node scripts/check-private.mjs [out]

import { createHash } from "node:crypto";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

/** Hashes of private names; what each is, is recorded in CONTENT_REVIEW.md without the name. */
export const PRIVATE = new Set([
  "7587243c1d9bc046a656b9a1f0b88ee6d279c85b4df389d506811ddd0d4f6de1", // the account holding the Tokos repositories
]);

const hash = (word) => createHash("sha256").update(word).digest("hex");

/** The words of a text: runs of letters, digits, dots, underscores and hyphens. */
export function words(text) {
  return text.toLowerCase().match(/[a-z0-9._-]+/g) ?? [];
}

/** The private names a text holds, as their hashes. */
export function privateIn(text) {
  const found = new Set();
  for (const w of words(text)) {
    for (const candidate of [w, w.replace(/^[._-]+|[._-]+$/g, "")]) {
      if (PRIVATE.has(hash(candidate))) found.add(hash(candidate));
    }
  }
  return [...found];
}

function files(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? files(p) : /\.(html|txt|json|xml)$/.test(n) ? [p] : [];
  });
}

export function check(out = "out") {
  return files(out).flatMap((f) => (privateIn(readFileSync(f, "utf8")).length ? [f] : []));
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const bad = check(process.argv[2]);
  if (bad.length) {
    console.error("A private name is on these pages:\n" + bad.join("\n"));
    process.exit(1);
  }
  console.log("no private name on any page");
}
