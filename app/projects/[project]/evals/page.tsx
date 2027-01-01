import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/ui/Container";
import Pane from "@/components/ui/Pane";
import SectionHeader from "@/components/ui/SectionHeader";
import SmartLink from "@/components/ui/SmartLink";
import { pageMetadata } from "@/lib/seo";
import { isProject } from "@/lib/workspace/projects";
import { disclosures, githubUrl } from "@/lib/workspace/site-data";
import { commitUrl, history, projectsWithEvals, reasonWords, share, VERDICT_WORDS, when, type Row } from "@/lib/workspace/evals";

export const dynamicParams = false;

/** R-028: a page for every project with a list of results, and no other. */
export function generateStaticParams() {
  return projectsWithEvals().map((project) => ({ project }));
}

type Props = { params: Promise<{ project: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { project } = await params;
  return pageMetadata({ title: `${project}: eval results`, description: lede(project), path: `/projects/${project}/evals`, language: "en", translated: false });
}

/** What the page shows, under its heading and as its description (R-086). */
const lede = (project: string) =>
  project === "evals"
    ? "Every published measurement of a judge against the owner's labels, newest first, as measured."
    : "Every published run of this project's eval set, newest first, as measured: failed runs and runs that did not finish are listed like any other.";

const link = "text-gb-aqua underline underline-offset-2";

function Outcome({ row }: { row: Row }) {
  if (row.file === "newer")
    return (
      <>
        published in a newer format · <SmartLink href={row.fileUrl} className={link}>result file</SmartLink>
      </>
    );
  if (row.file === "unreadable")
    return (
      <>
        result could not be read · <SmartLink href={row.fileUrl} className={link}>where the file should be</SmartLink>
      </>
    );
  const left = row.file === "left" && (
    <>
      {" "}
      · <SmartLink href={row.fileUrl} className={link}>result file</SmartLink>
    </>
  );
  if (row.verdict === "did_not_finish") return <>{reasonWords(row.reason)}{left}</>;
  if (row.agreement) return <>{share(row.agreement)}</>;
  return (
    <>
      {row.counts ? `${row.counts.passed} of ${row.counts.cases} cases passed` : null}
      {left}
    </>
  );
}

/** R-029 to R-031, R-038 to R-040: every run, newest first, as measured. */
export default async function EvalHistoryPage({ params }: Props) {
  const { project } = await params;
  const found = history(project);
  if (!found) notFound();
  const judges = project === "evals";
  const notes = isProject(project) ? disclosures(project) : undefined;

  return (
    <Container width="full" className="space-y-6 py-8">
      <Pane title={`projects/${project}/evals`} labelledBy="evals-title">
        <SectionHeader
          id="evals-title"
          path={`~/workspace/${project}`}
          command="ls evals"
          title={`${project}: eval results`}
          lede={lede(project)}
        />
        <p className="text-[13px]">
          <SmartLink href={`/projects/${project}`} className={link}>
            back to {project}
          </SmartLink>
        </p>
      </Pane>

      {notes && (
        <Pane id="disclosures" title="disclosures" labelledBy="disclosures-title">
          <h2 id="disclosures-title" className="text-lg font-bold text-gb-yellow">
            Read before the numbers
          </h2>
          <p className="mt-1 text-[13px] text-muted">
            What this project changed or relaxed in its evals, in its own words:{" "}
            <SmartLink href={githubUrl(notes.file)} className={link}>
              {notes.file}
            </SmartLink>
            .
          </p>
          <div className="doc mt-4" dangerouslySetInnerHTML={{ __html: notes.html }} />
        </Pane>
      )}

      <Pane title="history" labelledBy="history-title">
        <h2 id="history-title" className="text-lg font-bold text-gb-yellow">
          History
        </h2>
        {found.state === "unreadable" ? (
          <p className="mt-3" data-list-unreadable>
            The list of results could not be read. <SmartLink href={found.fileUrl} className={link}>Read the list file</SmartLink>.
          </p>
        ) : (
          <>
            {!judges && (
              <p className="mt-3" data-passed-summary>
                {found.lastPassed ? (
                  <>Last run that passed: {when(found.rows.find((r) => r.id === found.lastPassed)?.ranAt ?? "")}.</>
                ) : (
                  "No run has passed yet."
                )}
              </p>
            )}
            <p className="mt-1 text-[13px] text-muted">
              {found.rows.length} {found.rows.length === 1 ? "run" : "runs"} published.
              {found.rows.some((r) => !r.hasPage) && " Runs older than the newest 200 are listed here and link to their result files."}
            </p>
            <ol className="mt-4 divide-y divide-line border-y border-line" data-history>
              {found.rows.map((row) => (
                <li
                  key={row.id}
                  className="py-3"
                  data-run={row.id}
                  data-verdict={row.verdict}
                  {...(row.lastPassed && !judges ? { "data-last-passed": "" } : {})}
                >
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    {row.hasPage ? (
                      <SmartLink href={`/projects/${project}/evals/${row.id}`} className="font-bold text-ink underline underline-offset-2">
                        {when(row.ranAt)}
                      </SmartLink>
                    ) : (
                      <span className="font-bold text-ink">{when(row.ranAt)}</span>
                    )}
                    <span className={row.verdict === "passed" ? "text-gb-green" : row.verdict === "failed" ? "text-gb-red" : "text-gb-orange"}>
                      {VERDICT_WORDS[row.verdict]}
                    </span>
                    {row.lastPassed && !judges && <span className="text-[13px] text-gb-yellow">last run that passed</span>}
                    <span className="text-[13px] text-muted">
                      commit{" "}
                      <SmartLink href={commitUrl(row.commit)} className={link}>
                        {row.commit.slice(0, 7)}
                      </SmartLink>
                    </span>
                  </div>
                  <p className="mt-1 text-[14px] text-ink-2">
                    <Outcome row={row} />
                  </p>
                </li>
              ))}
            </ol>
          </>
        )}
      </Pane>
    </Container>
  );
}
