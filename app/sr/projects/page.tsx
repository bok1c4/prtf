import type { Metadata } from "next";
import RetiredProject from "@/components/RetiredProject";
import SmartLink from "@/components/ui/SmartLink";
import { pageAlternates } from "@/data/locale";
import { projectGroups } from "@/data/projects-sr";

export const metadata: Metadata = { title: "Projekti", alternates: pageAlternates("/projects", "sr") };

export default function ProjectsPage() {
  return (
    <div className="journal-shell">
      <header className="journal-intro"><h1>Projekti</h1><p>Problemi koje sam istraživao i softver koji sam pravio.</p></header>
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
