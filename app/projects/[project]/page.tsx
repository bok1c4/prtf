import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import Pane from "@/components/ui/Pane";
import SectionHeader from "@/components/ui/SectionHeader";
import SmartLink from "@/components/ui/SmartLink";
import PageScores from "@/components/workspace/PageScores";
import { readMeasurements } from "@/lib/metrics";
import { isProject } from "@/lib/workspace/projects";
import { documentFile, documentTitle, documentsOf, githubUrl, PROJECTS, siteData } from "@/lib/workspace/site-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ project }));
}

type Props = { params: Promise<{ project: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { project } = await params;
  return { title: project, alternates: { canonical: `/projects/${project}` } };
}

/** R-004 to R-008: a project's purpose, true status and documents. */
export default async function ProjectPage({ params }: Props) {
  const { project } = await params;
  if (!isProject(project)) notFound();
  const { purposes, statuses } = siteData();
  const status = statuses[project];
  const statusDoc = documentFile(`${project}/STATUS.md`);
  const statusLink = statusDoc ? statusDoc.address : githubUrl(`${project}/STATUS.md`);
  const documents = documentsOf(project);
  const measurements = project === "site" ? readMeasurements() : [];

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
        {status.gates ? (
          <div className="mt-4 overflow-x-auto">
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
          </div>
        ) : (
          status.phase && (
            <p className="mt-3" data-gates-unreadable>
              The gate table could not be read. <SmartLink href={statusLink} className="text-gb-aqua underline underline-offset-2">Read the status file</SmartLink>.
            </p>
          )
        )}
      </Pane>

      <Pane title="docs" labelledBy="docs-title">
        <h2 id="docs-title" className="text-lg font-bold text-gb-yellow">
          Architecture and decisions
        </h2>
        <p className="mt-2 text-[14px] text-muted">The project&apos;s own documents, as they are in the repository.</p>
        <ul className="mt-4 space-y-1" data-documents>
          {documents.map((doc) => (
            <li key={doc.file}>
              <SmartLink href={doc.address} className="text-gb-aqua underline underline-offset-2">
                {documentTitle(doc)}
              </SmartLink>
              <span className="ml-2 break-all text-[13px] text-muted">{doc.file.slice(project.length + 1)}</span>
            </li>
          ))}
        </ul>
      </Pane>
      {measurements.length > 0 && <PageScores measurements={measurements} />}
    </Container>
  );
}
