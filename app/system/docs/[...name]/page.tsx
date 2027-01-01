import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DocumentView from "@/components/workspace/DocumentView";
import { pageMetadata } from "@/lib/seo";
import { documentAt, documentsOf, documentSummary, documentTitle } from "@/lib/workspace/site-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return documentsOf("system").map((d) => ({ name: d.address.split("/").slice(3) }));
}

type Props = { params: Promise<{ name: string[] }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { name } = await params;
  const doc = documentAt(`/system/docs/${name.join("/")}`);
  return doc ? pageMetadata({ title: documentTitle(doc), description: documentSummary(doc), path: doc.address, language: "en", translated: false }) : {};
}

/** R-009, R-015: a shared document, or the workspace's README, as a page. */
export default async function SystemDocumentPage({ params }: Props) {
  const { name } = await params;
  const doc = documentAt(`/system/docs/${name.join("/")}`);
  if (!doc) notFound();
  return <DocumentView doc={doc} back={{ href: "/projects", label: "all projects" }} />;
}
