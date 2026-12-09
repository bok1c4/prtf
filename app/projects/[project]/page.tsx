import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import Pane from "@/components/ui/Pane";
import SectionHeader from "@/components/ui/SectionHeader";
import SmartLink from "@/components/ui/SmartLink";
import RepositoryPage from "@/components/repositories/RepositoryPage";
import PageScores from "@/components/workspace/PageScores";
import ProjectOverview from "@/components/workspace/ProjectOverview";
import { readMeasurements } from "@/lib/metrics";
import { history } from "@/lib/workspace/evals";
import { isProject } from "@/lib/workspace/projects";
import { documentFile, githubUrl, PROJECTS, repositoryBySlug, siteData } from "@/lib/workspace/site-data";

export const dynamicParams = false;

/** R-008: the projects with a demo on the site, and where it is (docs/design.md: only ask-boris, from slice 3). */
const DEMOS: Partial<Record<string, string>> = { "ask-boris": "/ask" };

export function generateStaticParams() {
  // The workspace projects, then the other repositories (R-071, R-074).
  return [...PROJECTS, ...siteData().repositories.map((r) => r.slug)].map((project) => ({ project }));
}

type Props = { params: Promise<{ project: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { project } = await params;
  return { title: repositoryBySlug(project)?.name ?? project, alternates: { canonical: `/projects/${project}` } };
}

/** R-004 to R-008: a project's purpose, true status and documents. */
export default async function ProjectPage({ params }: Props) {
  const { project } = await params;
  if (!isProject(project)) {
    const repo = repositoryBySlug(project);
    if (!repo) notFound();
    return <RepositoryPage repo={repo} />;
  }
  const { purposes, statuses } = siteData();
  const status = statuses[project];
  const statusDoc = documentFile(`${project}/STATUS.md`);
  const statusLink = statusDoc ? statusDoc.address : githubUrl(`${project}/STATUS.md`);
  const measurements = project === "site" ? readMeasurements() : [];
  // R-008, R-028: a link to the eval page only when a list exists. It sits
  // in the status part, since R-077 allows a project page no part of its own
  // for it.
  const evals = history(project);

  return (
    <Container width="full" className="space-y-6 py-8">
      <Pane title={`projects/${project}`} labelledBy="project-title">
        <SectionHeader
          id="project-title"
          path="~/workspace"
          command={`cd ${project}`}
          title={project}
          lede={purposes[project] ?? "Purpose could not be read."}
        />
        <p className="text-[13px]">
          <SmartLink href="/projects" className="text-gb-aqua underline underline-offset-2">
            all projects
          </SmartLink>
        </p>
      </Pane>

      <Pane title="status" labelledBy="status-title">
        <h2 id="status-title" className="text-lg font-bold text-gb-yellow">
          Status
        </h2>
        {status.phase ? (
          <p className="mt-3" data-phase>
            Phase: <strong className="text-ink">{status.phase}</strong>
          </p>
        ) : (
          <p className="mt-3" data-status-unreadable>
            The status could not be read. <SmartLink href={statusLink} className="text-gb-aqua underline underline-offset-2">Read the status file</SmartLink>.
          </p>
        )}
        {evals && (
          <p className="mt-3">
            <SmartLink href={`/projects/${project}/evals`} className="text-gb-aqua underline underline-offset-2" data-eval-link>
              Eval results
            </SmartLink>
            {evals.state === "ok" && (
              <span className="text-[13px] text-muted">
                {" "}
                · {evals.rows.length} {evals.rows.length === 1 ? "run" : "runs"} published
                {project !== "evals" && (evals.lastPassed ? "" : ", none passed yet")}
              </span>
            )}
          </p>
        )}
        {DEMOS[project] && (
          // R-008, in R-077's first part as amendment S-13 places it.
          <p className="mt-3">
            <SmartLink href={DEMOS[project]!} className="text-gb-aqua underline underline-offset-2" data-demo-link>
              Try it: ask a question
            </SmartLink>
          </p>
        )}
        {status.gates ? (
          <details className="mt-3"><summary className="cursor-pointer text-[14px] text-gb-aqua">Gates: brief, spec, design, code, evals, live</summary><div className="mt-4 overflow-x-auto">
            <table className="gate-table" data-gates>
              <thead>
                <tr>
                  <th scope="col">Gate</th>
                  <th scope="col">State</th>
                </tr>
              </thead>
              <tbody>
                {status.gates.map((row) => (
                  <tr key={row.gate}>
                    <th scope="row">{row.gate}</th>
                    <td>{row.state}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div></details>
        ) : (
          status.phase && (
            <p className="mt-3" data-gates-unreadable>
              The gate table could not be read. <SmartLink href={statusLink} className="text-gb-aqua underline underline-offset-2">Read the status file</SmartLink>.
            </p>
          )
        )}
      </Pane>

      <ProjectOverview project={project} />
      {measurements.length > 0 && <PageScores measurements={measurements} />}
    </Container>
  );
}
