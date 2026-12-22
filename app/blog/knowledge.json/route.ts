import { journal, journalUpdated } from "@/data/journal";
import { SITE } from "@/data";

export const dynamic = "force-static";

export function GET() {
  return Response.json({
    schemaVersion: 1,
    language: "sr-Latn",
    documents: journal.map(({ slug, category, title, description, sections, sources }) => ({
      id: `boris-blog:${slug}`,
      url: `${SITE.url}/sr/blog/${slug}`,
      title,
      category,
      description,
      updated: journalUpdated,
      sections,
      sources: sources ?? [],
    })),
  });
}
