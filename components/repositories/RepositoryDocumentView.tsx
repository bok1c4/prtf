import Container from "@/components/ui/Container";
import Pane from "@/components/ui/Pane";
import Prompt from "@/components/ui/Prompt";
import SmartLink from "@/components/ui/SmartLink";
import Diagrams from "@/components/workspace/Diagrams";
import { renderRepositoryPart, repositoryFileTitle, repositoryFileUrl, repositoryText, repositoryUrl, type Repository } from "@/lib/workspace/site-data";

/**
 * A listed file of an other repository as a page: whole, as written, with
 * the repository and the pinned commit it comes from (R-071, R-072).
 */
export default function RepositoryDocumentView({ repo, file }: { repo: Repository; file: string }) {
  const title = repositoryFileTitle(repo, file);
  const html = renderRepositoryPart(repo, repositoryText(repo, file), file);
  return (
    <Container width="full" className="py-8">
      <Pane title={`${repo.name}/${file}`.toLowerCase()} labelledBy="doc-source">
        <Prompt path={`~/${repo.name}`} command={`cat ${file}`} />
        <p id="doc-source" className="mt-3 text-[13px] text-muted">
          <SmartLink href={`/projects/${repo.slug}`} className="text-gb-aqua underline underline-offset-2">
            {repo.name}
          </SmartLink>
          {" · "}
          <span className="sr-only">{title}: </span>
          {file} of{" "}
          <SmartLink href={repositoryUrl(repo)} external className="text-gb-aqua underline underline-offset-2" data-repository={repo.repository}>
            {repo.repository}
          </SmartLink>{" "}
          at commit{" "}
          <SmartLink href={repositoryFileUrl(repo, file)} external className="text-gb-aqua underline underline-offset-2" data-commit={repo.commit}>
            {repo.commit.slice(0, 7)}
          </SmartLink>
        </p>
        <article className="doc mt-6" dangerouslySetInnerHTML={{ __html: html }} />
        {html.includes("language-mermaid") && <Diagrams />}
      </Pane>
    </Container>
  );
}
