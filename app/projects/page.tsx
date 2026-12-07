import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import Pane from "@/components/ui/Pane";
import SectionHeader from "@/components/ui/SectionHeader";
import WorkList from "@/components/WorkList";

export const metadata: Metadata = {
  title: "Projects",
  description: "The seven projects of the AI portfolio, each with its true phase and its documents.",
  alternates: { canonical: "/projects" },
};

/** R-003: every project, its purpose in one sentence and its phase. */
export default function ProjectsPage() {
  return (
    <Container width="full" className="py-8">
      <Pane title="projects" labelledBy="projects-title">
        <SectionHeader
          id="projects-title"
          path="~/workspace"
          command="ls"
          title="Projects"
          lede="Every project, grouped by kind. The seven workspace projects are built spec-first, brief, spec, design, then code, and their pages show the phase each is really in."
        />
        <WorkList headingLevel={2} />
      </Pane>
    </Container>
  );
}
