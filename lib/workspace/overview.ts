// The parts of a project's page (R-077), each taken whole from one of the
// project's own documents. Nothing is written here: a part whose source
// does not exist is left out.
import type { Document } from "./documents";
import { readDocument } from "./documents";

/** The body of a level-two section, without its heading, or null. */
export function section(text: string, heading: RegExp): string | null {
  const lines = text.split("\n");
  const start = lines.findIndex((l) => /^## /.test(l) && heading.test(l.slice(3)));
  if (start === -1) return null;
  const end = lines.findIndex((l, i) => i > start && /^## /.test(l));
  return lines.slice(start + 1, end === -1 ? undefined : end).join("\n").trim();
}

/** Every Mermaid block of a text with the heading it sits under. */
export function diagrams(text: string): { title: string; source: string }[] {
  const out: { title: string; source: string }[] = [];
  let heading = "";
  const re = /^(#{2,3}) (.+)$|^```mermaid\n([\s\S]*?)^```/gm;
  for (const m of text.matchAll(re)) {
    if (m[2]) heading = m[2].replace(/\s*\(R-.*\)\s*$/, "");
    else if (m[3]) out.push({ title: heading, source: m[3] });
  }
  return out;
}

export type Decision = { title: string; decision: string; address: string; file: string };

export function decisions(root: string, documents: Document[], project: string): Decision[] {
  return documents
    .filter((d) => d.file.startsWith(`${project}/docs/adr/`))
    .map((d) => {
      const text = readDocument(root, documents, d.file);
      const title = (text.match(/^# (.+)$/m)?.[1] ?? d.file).replace(/^ADR-\d+:\s*/, "").replace(/`/g, "");
      const body = section(text, /^Decision$/) ?? "";
      const first = body.split(/\n\n/)[0].replace(/\s+/g, " ").trim();
      // A decision that opens with a list, a table, a quote, a heading or a
      // code block has no first sentence: "1." alone would be shown as an
      // empty list. It is left to its page.
      const block = /^((\d+[.)]|[-*+]|#{1,6})(\s|$)|>|\||```|~~~)/.test(first);
      const sentence = block ? "" : first.match(/^.*?\.(\s|$)/)?.[0]?.trim() ?? "";
      // So is a decision whose first sentence leads into a list or a block.
      return { title, decision: sentence.endsWith(":") ? "" : sentence, address: d.address, file: d.file };
    });
}
