import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import Pane from "@/components/ui/Pane";
import SectionHeader from "@/components/ui/SectionHeader";
import SmartLink from "@/components/ui/SmartLink";
import { PROJECTS, siteData } from "@/lib/workspace/site-data";

export const metadata: Metadata = {
  title: "Projects",
  description: "The seven projects of the AI portfolio, each with its true phase and its documents.",
  alternates: { canonical: "/projects" },
};

/** R-003: every project, its purpose in one sentence and its phase. */
export default function ProjectsPage() {
  const { purposes, statuses } = siteData();
  return (
    <Container width="full" className="py-8">
      <Pane title="projects" labelledBy="projects-title">
        <SectionHeader
          id="projects-title"
          path="~/workspace"
          command="ls"
          title="Projects"
          lede="Seven projects, built spec-first: brief, spec, design, then code. Each page shows the phase the project is really in, its documents, and its results once it has any."
        />
        <ul className="divide-y divide-line" data-projects>
          {PROJECTS.map((project) => (
            <li key={project} className="py-4" data-project={project}>
              <SmartLink href={`/projects/${project}`} className="font-bold text-gb-aqua underline underline-offset-2">
                {project}
              </SmartLink>
              <span className="ml-3 text-[13px] text-muted" data-phase>
                {statuses[project].phase ? `phase: ${statuses[project].phase}` : "status could not be read"}
              </span>
              <p className="mt-1 max-w-[80ch] text-[15px] text-ink-2">{purposes[project] ?? "Purpose could not be read."}</p>
            </li>
          ))}
        </ul>
      </Pane>
    </Container>
  );
}
