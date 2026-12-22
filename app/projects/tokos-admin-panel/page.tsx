import type { Metadata } from "next";
import CaseNotes from "@/components/CaseNotes";
import Container from "@/components/ui/Container";
import Pane from "@/components/ui/Pane";
import SectionHeader from "@/components/ui/SectionHeader";
import { pageAlternates } from "@/data/locale";
import SmartLink from "@/components/ui/SmartLink";
import Diagrams from "@/components/workspace/Diagrams";
import { tokos } from "@/data/tokos";
import { renderMarkdown } from "@/lib/workspace/markdown";

export const metadata: Metadata = {
  title: tokos.name,
  description: tokos.purpose,
  alternates: pageAlternates(`/projects/${tokos.slug}`, "en"),
};

const render = (text: string) =>
  renderMarkdown(text, { file: "tokos.md", commit: "", addresses: new Map(), knownIds: new Set(), exists: () => false });

function Part({ id, title, part, text }: { id: string; title: string; part: string; text: string }) {
  return (
    <Pane title={title.toLowerCase()} labelledBy={id} part={part}>
      <h2 id={id} className="text-lg font-bold text-gb-yellow">{title}</h2>
      <div className="doc" dangerouslySetInnerHTML={{ __html: render(text) }} />
    </Pane>
  );
}

/** R-073 (S-3): the owner's approved text and diagram, and nothing else. */
export default function TokosPage() {
  return (
    <Container width="full" className="space-y-6 py-8">
      <Pane title={`projects/${tokos.slug}`} labelledBy="project-title">
        <SectionHeader id="project-title" path="~/projects" command={`cd ${tokos.slug}`} title={tokos.name} lede={tokos.purpose} />
        <p className="text-[13px] text-muted">
          {tokos.context} ·{" "}
          <SmartLink href="/projects" className="underline underline-offset-2">all projects</SmartLink>
        </p>
      </Pane>
      <CaseNotes slug={tokos.slug} />
      <Part id="what-title" title="What it is" part="what" text={tokos.what} />
      <Part id="arch-title" title="Architecture" part="architecture" text={tokos.architecture} />
      <Part id="how-title" title="How it was built" part="how" text={tokos.how} />
      <Part id="dec-title" title="Key decisions" part="decisions" text={tokos.decisions} />
      <p className="text-[13px] text-muted" data-source="owner">Written by the owner about his own work; the code is private and not linked.</p>
      <Diagrams />
    </Container>
  );
}
