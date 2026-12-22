import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import Pane from "@/components/ui/Pane";
import SectionHeader from "@/components/ui/SectionHeader";
import SmartLink from "@/components/ui/SmartLink";
import { pageAlternates } from "@/data/locale";
import Diagrams from "@/components/workspace/Diagrams";
import { documentFile, documentsOf, documentTitle, githubUrl, renderDocument, shortCommit, siteData } from "@/lib/workspace/site-data";

export const metadata: Metadata = {
  title: "System",
  description: "How the seven projects of the AI portfolio fit together.",
  alternates: pageAlternates("/system", "en"),
};

/** R-015: how the projects fit together, from shared/ARCHITECTURE.md. */
export default function SystemPage() {
  const architecture = documentFile("shared/ARCHITECTURE.md");
  const others = documentsOf("system").filter((d) => d.file !== "shared/ARCHITECTURE.md");
  const commit = siteData().manifest.workspace_commit;
  return (
    <Container width="full" className="space-y-6 py-8">
      <Pane title="system" labelledBy="system-title">
        <SectionHeader
          id="system-title"
          path="~/workspace"
          command="cat shared/ARCHITECTURE.md"
          title="System"
          lede="How the seven projects fit together, and the documents they share: decisions, contracts, conventions and open questions."
        />
        <ul className="space-y-1" data-shared-documents>
          {others.map((doc) => (
            <li key={doc.file}>
              <SmartLink href={doc.address} className="text-gb-aqua underline underline-offset-2">
                {documentTitle(doc)}
              </SmartLink>
              <span className="ml-2 break-all text-[13px] text-muted">{doc.file}</span>
            </li>
          ))}
        </ul>
      </Pane>
      {architecture && (
        <Pane title="shared/architecture.md" labelledBy="architecture-source">
          <p id="architecture-source" className="text-[13px] text-muted">
            <span className="sr-only">System architecture: </span>
            {architecture.file} at commit{" "}
            <SmartLink href={githubUrl(architecture.file)} className="text-gb-aqua underline underline-offset-2" data-commit={commit}>
              {shortCommit()}
            </SmartLink>
          </p>
          <article className="doc mt-6" dangerouslySetInnerHTML={{ __html: renderDocument(architecture) }} />
          <Diagrams />
        </Pane>
      )}
    </Container>
  );
}
