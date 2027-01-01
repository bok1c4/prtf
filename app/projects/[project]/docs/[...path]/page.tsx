import type { Metadata } from "next";
import { notFound } from "next/navigation";
import RepositoryDocumentView from "@/components/repositories/RepositoryDocumentView";
import DocumentView from "@/components/workspace/DocumentView";
import { repositoryAddress } from "@/lib/workspace/repositories";
import { pageMetadata } from "@/lib/seo";
import { documentAt, documentSummary, documentTitle, repositoryFileAt, repositoryFileSummary, repositoryFileTitle, siteData } from "@/lib/workspace/site-data";

export const dynamicParams = false;

export function generateStaticParams() {
  const addresses = [
    ...siteData().documents.filter((d) => d.owner !== "system").map((d) => d.address),
    // Each listed file of an other repository (R-071).
    ...siteData().repositories.flatMap((r) => r.files.map((f) => repositoryAddress(r.slug, f))),
  ];
  return addresses.map((address) => {
    const [, , project, , ...path] = address.split("/");
    return { project, path };
  });
}

type Props = { params: Promise<{ project: string; path: string[] }> };

const addressOf = (project: string, path: string[]) => `/projects/${project}/docs/${path.join("/")}`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { project, path } = await params;
  const address = addressOf(project, path);
  const doc = documentAt(address);
  // R-086: English only, so the page names no other language.
  const own = { path: address, language: "en", translated: false } as const;
  if (doc) return pageMetadata({ ...own, title: `${documentTitle(doc)} · ${project}`, description: documentSummary(doc) });
  const found = repositoryFileAt(address);
  return found
    ? pageMetadata({ ...own, title: `${repositoryFileTitle(found.repo, found.file)} · ${found.repo.name}`, description: repositoryFileSummary(found.repo, found.file) })
    : {};
}

/** R-009 to R-014: a project's document as a page; R-071: an other repository's file. */
export default async function ProjectDocumentPage({ params }: Props) {
  const { project, path } = await params;
  const address = addressOf(project, path);
  const doc = documentAt(address);
  if (!doc) {
    const found = repositoryFileAt(address);
    if (!found) notFound();
    return <RepositoryDocumentView repo={found.repo} file={found.file} />;
  }
  return <DocumentView doc={doc} back={{ href: `/projects/${project}`, label: project }} />;
}
