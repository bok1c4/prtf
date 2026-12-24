import type { Metadata } from "next";
import RetiredProject from "@/components/RetiredProject";
import SmartLink from "@/components/ui/SmartLink";
import { systemArticle } from "@/data/journal";
import { projectGroups } from "@/data/projects-sr";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Projekti",
  description: "Projekti po problemima koje rešavaju: od obrade dokumenata i pouzdanog AI-ja do privatnosti i digitalnih proizvoda.",
  path: "/projects",
  language: "sr",
});

export default function ProjectsPage() {
  return (
    <div className="journal-shell">
      <header className="journal-intro"><h1>Projekti</h1><p>Problemi koje sam istraživao i softver koji sam pravio.</p>
        <SmartLink className="link-inline" href={`/sr/blog/${systemArticle}`}>Kako nekoliko njih radi zajedno, na jednom računu</SmartLink></header>
      {projectGroups.map(({ title, entries }) => (
        <section className="editorial-section" key={title}>
          <div className="editorial-section-head"><h2>{title}</h2></div>
          <div className="editorial-grid">
            {entries.map(([slug, name, problem]) => (
              <SmartLink className="editorial-card" href={`/sr/projects/${slug}`} key={slug}>
                <h3>{name}</h3><p>{problem}</p>
              </SmartLink>
            ))}
          </div>
        </section>
      ))}
      <RetiredProject language="sr" />
    </div>
  );
}
