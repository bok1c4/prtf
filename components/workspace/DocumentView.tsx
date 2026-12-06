import SmartLink from "@/components/ui/SmartLink";
import Container from "@/components/ui/Container";
import Pane from "@/components/ui/Pane";
import Prompt from "@/components/ui/Prompt";
import Diagrams from "@/components/workspace/Diagrams";
import type { Document } from "@/lib/workspace/documents";
import { documentTitle, githubUrl, renderDocument, shortCommit, siteData } from "@/lib/workspace/site-data";

/** A workspace document as a page: whole, as written, with its source (R-010, R-011). */
export default function DocumentView({ doc, back }: { doc: Document; back: { href: string; label: string } }) {
  const title = documentTitle(doc);
  const commit = siteData().manifest.workspace_commit;
  const html = renderDocument(doc);
  return (
    <Container width="full" className="py-8">
      <Pane title={doc.file.toLowerCase()} labelledBy="doc-source">
        <Prompt path="~/workspace" command={`cat ${doc.file}`} />
        <p id="doc-source" className="mt-3 text-[13px] text-muted">
          <SmartLink href={back.href} className="text-gb-aqua underline underline-offset-2">
            {back.label}
          </SmartLink>
          {" · "}
          <span className="sr-only">{title}: </span>
          {doc.file} at commit{" "}
          <SmartLink href={githubUrl(doc.file)} className="text-gb-aqua underline underline-offset-2" data-commit={commit}>
            {shortCommit()}
          </SmartLink>
        </p>
        <article className="doc mt-6" dangerouslySetInnerHTML={{ __html: html }} />
        {html.includes("language-mermaid") && <Diagrams />}
      </Pane>
    </Container>
  );
}
