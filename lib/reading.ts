// Proves no requirement on its own: helpers of the blog's pages (R-084).
import type { Article } from "@/data/journal";

type Section = Article["sections"][number];

const LATIN: Record<string, string> = { č: "c", ć: "c", š: "s", ž: "z", đ: "dj" };

/** A heading's address inside its page. The examples keep the ids their links already use. */
export function sectionId(section: Section) {
  if (section.architectureComparison) return "architecture-comparison";
  if (section.architecture) return `architecture-${section.architecture}`;
  return section.title
    .toLowerCase()
    .replace(/[čćšžđ]/g, (letter) => LATIN[letter])
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Whole minutes to read an article's text at 200 words a minute, counted from the text itself. */
export function readingMinutes(article: Article) {
  const text = [
    article.title,
    article.description,
    ...article.sections.flatMap((section) => [
      section.title,
      ...section.paragraphs,
      ...(section.flow ?? []),
      ...(section.solutions ?? []).flatMap(({ title, detail }) => [title, detail]),
    ]),
  ].join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 200));
}
