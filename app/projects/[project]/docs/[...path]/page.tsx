import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DocumentView from "@/components/workspace/DocumentView";
import { documentAt, documentTitle, siteData } from "@/lib/workspace/site-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return siteData()
    .documents.filter((d) => d.owner !== "system")
    .map((d) => {
      const [, , project, , ...path] = d.address.split("/");
      return { project, path };
    });
}

type Props = { params: Promise<{ project: string; path: string[] }> };

const addressOf = (project: string, path: string[]) => `/projects/${project}/docs/${path.join("/")}`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { project, path } = await params;
  const doc = documentAt(addressOf(project, path));
  return doc ? { title: `${documentTitle(doc)} · ${project}`, alternates: { canonical: doc.address } } : {};
}

/** R-009 to R-014: a project's document as a page. */
export default async function ProjectDocumentPage({ params }: Props) {
  const { project, path } = await params;
  const doc = documentAt(addressOf(project, path));
  if (!doc) notFound();
  return <DocumentView doc={doc} back={{ href: `/projects/${project}`, label: project }} />;
}
