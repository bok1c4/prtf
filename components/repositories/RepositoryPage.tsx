import Container from "@/components/ui/Container";
import Pane from "@/components/ui/Pane";
import SectionHeader from "@/components/ui/SectionHeader";
import SmartLink from "@/components/ui/SmartLink";
import Diagrams from "@/components/workspace/Diagrams";
import { projectEvidence } from "@/data/project-evidence";
import { repositoryProjectContext } from "@/data/work";
import { repositoryAddress } from "@/lib/workspace/repositories";
import { repositoryParts } from "@/lib/workspace/repository-page";
import { renderRepositoryPart, repositoryByName, repositoryFileTitle, repositoryFileUrl, repositoryText, repositoryUrl, type Repository } from "@/lib/workspace/site-data";

const README = "README.md";

function Part({ html }: { html: string }) {
  return <div className="doc" dangerouslySetInnerHTML={{ __html: html }} />;
}

function From({ repo, what }: { repo: Repository; what: string }) {
  return (
    <p className="mt-3 text-[13px] text-muted" data-source={README}>
      {what}{" "}
      <SmartLink href={repositoryAddress(repo.slug, README)} className="underline underline-offset-2">
        the README
      </SmartLink>
      .
    </p>
  );
}

const fence = (title: string, source: string) => `### ${title}\n\n\`\`\`mermaid\n${source}\`\`\``;

/**
 * An other repository's page (R-071 and R-077 as changed by S-10): its
 * parts taken from the README at the pinned commit, each saying so, and
 * every listed file, the README first, folded at the end.
 */
export default function RepositoryPage({ repo }: { repo: Repository }) {
  const readme = repositoryText(repo, README);
  const parts = repositoryParts(readme);
  const render = (text: string) => renderRepositoryPart(repo, text, README);
  const [main, ...more] = parts.diagrams;
  // S-11: a repository that is part of a project of several says so, and
  // links the project's other pinned repositories.
  const context = repositoryProjectContext(repo.name);
  const project = context?.kind === "project" ? context : undefined;
  const evidence = context ? projectEvidence[context.name] : undefined;
  const siblings = project ? project.repositories.filter((name) => name !== repo.name).map((name) => repositoryByName(name)).filter((r) => r !== undefined) : [];

  return (
    <Container width="full" className="space-y-6 py-8">
      <Pane title={`projects/${repo.slug}`} labelledBy="project-title">
        <SectionHeader id="project-title" path="~/projects" command={`cd ${repo.slug}`} title={repo.name} lede={parts.purpose ?? undefined} />
        {context && evidence && (
          <dl className="mb-4 grid max-w-[92ch] gap-4 text-sm text-ink-2 sm:grid-cols-3">
            <div><dt className="font-bold text-ink">Why it exists</dt><dd>{context.why}</dd></div>
            <div><dt className="font-bold text-ink">Approach</dt><dd>{evidence.approach}</dd></div>
            <div><dt className="font-bold text-ink">What it showed</dt><dd>{evidence.outcome}</dd></div>
          </dl>
        )}
        <p className="text-[13px] text-muted" data-pin>
          <SmartLink href={repositoryUrl(repo)} external className="text-gb-aqua underline underline-offset-2" data-repository={repo.repository}>
            {repo.repository}
          </SmartLink>{" "}
          at commit{" "}
          <SmartLink href={repositoryFileUrl(repo, README)} external className="text-gb-aqua underline underline-offset-2" data-commit={repo.commit}>
            {repo.commit.slice(0, 7)}
          </SmartLink>
          {" · "}
          <SmartLink href="/projects" className="text-gb-aqua underline underline-offset-2">
            all projects
          </SmartLink>
        </p>
        {project && (
          <p className="mt-2 text-[13px] text-muted" data-part-of={project.name}>
            Part of {project.name}
            {siblings.length > 0 && (
              <>
                , with{" "}
                {siblings.map((s, i) => (
                  <span key={s.slug}>
                    {i > 0 && (i === siblings.length - 1 ? " and " : ", ")}
                    <SmartLink href={`/projects/${s.slug}`} className="text-gb-aqua underline underline-offset-2">
                      {s.name}
                    </SmartLink>
                  </span>
                ))}
              </>
            )}
            .
          </p>
        )}
      </Pane>

      {parts.whatItIs && (
        <Pane title="what it is" labelledBy="what-title" part="what">
          <h2 id="what-title" className="text-lg font-bold text-gb-yellow">What it is</h2>
          <Part html={render(parts.whatItIs)} />
          <From repo={repo} what="From" />
        </Pane>
      )}
      {main && (
        <Pane title="architecture" labelledBy="arch-title" part="architecture">
          <h2 id="arch-title" className="text-lg font-bold text-gb-yellow">Architecture</h2>
          <Part html={render(fence(main.title, main.source))} />
          {more.length > 0 && (
            <details className="mt-4" data-more-diagrams={more.length}>
              <summary className="cursor-pointer text-[14px] text-gb-aqua">How it works, step by step: {more.length} more {more.length === 1 ? "diagram" : "diagrams"}</summary>
              <Part html={render(more.map((d) => fence(d.title, d.source)).join("\n\n"))} />
            </details>
          )}
          <From repo={repo} what="Diagrams from" />
        </Pane>
      )}
      {parts.howItWorks && (
        <Pane title="how it was built" labelledBy="how-title" part="how">
          <h2 id="how-title" className="text-lg font-bold text-gb-yellow">How it was built</h2>
          <Part html={render(parts.howItWorks)} />
          <From repo={repo} what={`"How it works" from`} />
        </Pane>
      )}
      {parts.decisions && (
        <Pane title="key decisions" labelledBy="dec-title" part="decisions">
          <h2 id="dec-title" className="text-lg font-bold text-gb-yellow">Key decisions</h2>
          <Part html={render(parts.decisions)} />
          <From repo={repo} what={`"Design decisions" from`} />
        </Pane>
      )}
      <Pane title="documents" labelledBy="docs-title" part="documents">
        <details data-documents>
          <summary id="docs-title" className="cursor-pointer text-[15px] font-bold text-gb-yellow">
            {repo.files.length === 1 ? "The README, whole" : `All ${repo.files.length} documents: the README, whole, and the rest`}
          </summary>
          <ul className="mt-4 space-y-1">
            {repo.files.map((file) => (
              <li key={file}>
                <SmartLink href={repositoryAddress(repo.slug, file)} className="text-gb-aqua underline underline-offset-2" data-file={file}>
                  {repositoryFileTitle(repo, file)}
                </SmartLink>
                <span className="ml-2 break-all text-[13px] text-muted">{file}</span>
              </li>
            ))}
          </ul>
        </details>
      </Pane>
      {main && <Diagrams />}
    </Container>
  );
}
