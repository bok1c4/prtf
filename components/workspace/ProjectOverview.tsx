import Pane from "@/components/ui/Pane";
import SmartLink from "@/components/ui/SmartLink";
import Diagrams from "@/components/workspace/Diagrams";
import type { Document } from "@/lib/workspace/documents";
import { decisions, diagrams, section } from "@/lib/workspace/overview";
import type { Project } from "@/lib/workspace/projects";
import { documentFile, documentText, documentTitle, documentsOf, renderPart, siteData } from "@/lib/workspace/site-data";

function Part({ html }: { html: string }) {
  return <div className="doc" dangerouslySetInnerHTML={{ __html: html }} />;
}

function From({ doc, what }: { doc: Document; what: string }) {
  return (
    <p className="mt-3 text-[13px] text-muted" data-source={doc.file}>
      {what} <SmartLink href={doc.address} className="underline underline-offset-2">{documentTitle(doc)}</SmartLink>.
    </p>
  );
}

const fence = (title: string, source: string) => `### ${title}\n\n\`\`\`mermaid\n${source}\`\`\``;

/**
 * R-077: a project page leads with the idea and the architecture. Each part
 * is taken whole from the project's own documents and says which; the full
 * list of documents is folded at the end.
 */
export default function ProjectOverview({ project }: { project: Project }) {
  const brief = documentFile(`${project}/BRIEF.md`);
  const design = documentFile(`${project}/docs/design.md`);
  const purpose = brief ? section(documentText(brief.file), /^Purpose$/) : null;
  const designText = design ? documentText(design.file) : "";
  const summary = section(designText, /^Summary$/);
  const [main, ...more] = diagrams(designText);
  const { root, documents } = siteData();
  const keyDecisions = decisions(root, documents, project);
  const all = documentsOf(project);

  return (
    <>
      {purpose && brief && (
        <Pane title="what it is" labelledBy="what-title" part="what">
          <h2 id="what-title" className="text-lg font-bold text-gb-yellow">What it is</h2>
          <Part html={renderPart(purpose, brief.file)} />
          <From doc={brief} what="From" />
        </Pane>
      )}
      {main && design && (
        <Pane title="architecture" labelledBy="arch-title" part="architecture">
          <h2 id="arch-title" className="text-lg font-bold text-gb-yellow">Architecture</h2>
          <Part html={renderPart(fence(main.title, main.source), design.file)} />
          {more.length > 0 && (
            <details className="mt-4" data-more-diagrams={more.length}>
              <summary className="cursor-pointer text-[14px] text-gb-aqua">How it works, step by step: {more.length} more {more.length === 1 ? "diagram" : "diagrams"}</summary>
              <Part html={renderPart(more.map((d) => fence(d.title, d.source)).join("\n\n"), design.file)} />
            </details>
          )}
          <From doc={design} what="Diagrams from" />
        </Pane>
      )}
      {summary && design && (
        <Pane title="how it was built" labelledBy="how-title" part="how">
          <h2 id="how-title" className="text-lg font-bold text-gb-yellow">How it was built</h2>
          <Part html={renderPart(summary, design.file)} />
          <From doc={design} what="The summary of" />
        </Pane>
      )}
      {keyDecisions.length > 0 && (
        <Pane title="key decisions" labelledBy="dec-title" part="decisions">
          <h2 id="dec-title" className="text-lg font-bold text-gb-yellow">Key decisions</h2>
          <ul className="mt-3 space-y-3">
            {keyDecisions.map((d) => (
              <li key={d.address} className="text-[15px] leading-relaxed">
                <SmartLink href={d.address} className="font-bold text-gb-aqua underline underline-offset-2">{d.title}</SmartLink>
                {d.decision && <Part html={renderPart(d.decision, d.file)} />}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[13px] text-muted">Each from its decision record.</p>
        </Pane>
      )}
      {all.length > 0 && (
        <Pane title="documents" labelledBy="docs-title" part="documents">
          <details data-documents>
            <summary id="docs-title" className="cursor-pointer text-[15px] font-bold text-gb-yellow">All {all.length} documents: brief, spec, design, decisions, contracts</summary>
            <ul className="mt-4 space-y-1">
              {all.map((doc) => (
                <li key={doc.file}>
                  <SmartLink href={doc.address} className="text-gb-aqua underline underline-offset-2">{documentTitle(doc)}</SmartLink>
                  <span className="ml-2 break-all text-[13px] text-muted">{doc.file.slice(project.length + 1)}</span>
                </li>
              ))}
            </ul>
          </details>
        </Pane>
      )}
      {main && <Diagrams />}
    </>
  );
}
