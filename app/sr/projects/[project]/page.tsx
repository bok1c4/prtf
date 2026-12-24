import { notFound } from "next/navigation";
import SmartLink from "@/components/ui/SmartLink";
import { localizedProjects } from "@/data/projects-sr";
import { repositoryBySlug, PROJECTS } from "@/lib/workspace/site-data";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ project: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return localizedProjects.map(([project]) => ({ project })); }

function original(slug: string) {
  return slug === "tokos-admin-panel" || (PROJECTS as readonly string[]).includes(slug) || repositoryBySlug(slug)
    ? `/projects/${slug}`
    : null;
}
export async function generateMetadata({ params }: Props) {
  const { project } = await params;
  const entry = localizedProjects.find(([slug]) => slug === project);
  if (!entry) return {};
  return pageMetadata({ title: entry[1], description: entry[2], path: `/projects/${project}`, language: "sr", translated: Boolean(original(project)) });
}
export default async function ProjectPage({ params }: Props) {
  const { project } = await params;
  const entry = localizedProjects.find(([slug]) => slug === project);
  if (!entry) notFound();
  const [, name, problem, approach, outcome] = entry;
  const href = original(project);
  return (
    <article className="journal-shell journal-article">
      <SmartLink className="editorial-secondary" href="/sr/projects">Svi projekti</SmartLink>
      <header className="journal-intro"><h1>{name}</h1><p>{problem}</p></header>
      <div className="journal-body">
        <section><h2>Pristup</h2><p>{approach}</p></section>
        <section><h2>Rezultat i status</h2><p>{outcome}</p></section>
        {href && <SmartLink className="editorial-secondary" href={href} hrefLang="en">Izvorna dokumentacija projekta (engleski)</SmartLink>}
      </div>
    </article>
  );
}
