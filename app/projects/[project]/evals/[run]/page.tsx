import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseView, { type Case } from "@/components/evals/CaseView";
import Container from "@/components/ui/Container";
import Pane from "@/components/ui/Pane";
import SectionHeader from "@/components/ui/SectionHeader";
import SmartLink from "@/components/ui/SmartLink";
import { ciLink, commitUrl, history, number, projectsWithEvals, reasonWords, requirementLinks, VERDICT_WORDS, when } from "@/lib/workspace/evals";
import type { Result, Usage } from "@/lib/workspace/results";

export const dynamicParams = false;

/** R-032: a page for every run of every list. */
export function generateStaticParams() {
  return projectsWithEvals().flatMap((project) => {
    const found = history(project);
    return found?.state === "ok" ? found.rows.map((row) => ({ project, run: row.id })) : [];
  });
}

type Props = { params: Promise<{ project: string; run: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { project, run } = await params;
  return { title: `${project}: run ${run}`, alternates: { canonical: `/projects/${project}/evals/${run}` } };
}

const link = "text-gb-aqua underline underline-offset-2";

/** R-037: what the run used, an estimate marked as one and a lower bound as
    "at least" (C010-8, C010-17). */
function UsageLine({ usage }: { usage: Usage }) {
  const units = usage.lower_bound
    ? `at least ${number(usage.workers_ai_units)} units of Workers AI (limit ${number(usage.limit_workers_ai_units)} units)`
    : `${number(usage.workers_ai_units)} of ${number(usage.limit_workers_ai_units)} units of Workers AI`;
  const requests = usage.lower_bound
    ? `at least ${number(usage.openrouter_requests)} fallback requests (limit ${number(usage.limit_openrouter_requests)})`
    : `${number(usage.openrouter_requests)} of ${number(usage.limit_openrouter_requests)} fallback requests`;
  return (
    <div data-usage>
      <p>
        Used: {units}; {requests}.
      </p>
      {usage.estimated && <p className="text-gb-orange">Estimated: at least one call did not report its usage and was counted high.</p>}
      {usage.preparation_workers_ai_units !== undefined && (
        <p className="text-[13px] text-muted">Preparation before the cases: {number(usage.preparation_workers_ai_units)} units, measured apart and not counted against the limit.</p>
      )}
    </div>
  );
}

function Finished({ project, result }: { project: string; result: Result }) {
  const specs = requirementLinks(project);
  return (
    <>
      <Pane title="requirements" labelledBy="requirements-title">
        <h2 id="requirements-title" className="text-lg font-bold text-gb-yellow">
          Requirements
        </h2>
        <p className="mt-1 text-[13px] text-muted">The run passes only when every requirement meets its threshold.</p>
        <ul className="mt-3 space-y-1 text-[14px]" data-requirements>
          {(result.requirements ?? []).map((r) => (
            <li key={r.id} data-requirement={r.id}>
              {specs.get(r.id) ? (
                <SmartLink href={specs.get(r.id)!} className={link}>
                  {r.id}
                </SmartLink>
              ) : (
                <span>{r.id}</span>
              )}{" "}
              <span className={r.met ? "text-gb-green" : "text-gb-red"}>
                {`${r.passed} of ${r.cases}, at least ${r.min_passed} needed, ${r.met ? "met" : "not met"}`}
              </span>
              {r.must_pass_failed > 0 && <span className="text-gb-red">{`, ${r.must_pass_failed} must-pass ${r.must_pass_failed === 1 ? "case" : "cases"} failed`}</span>}
            </li>
          ))}
        </ul>
        {result.requirements_without_case && result.requirements_without_case.length > 0 && (
          <p className="mt-3 text-[14px] [overflow-wrap:anywhere]" data-without-case>
            Requirements no case names: {result.requirements_without_case.join(", ")}.
          </p>
        )}
        {result.checks && result.checks.length > 0 && (
          <>
            <h3 className="mt-4 font-bold text-ink">Checks</h3>
            <ul className="mt-1 space-y-1 text-[14px]" data-checks>
              {result.checks.map((check) => (
                <li key={check.name}>
                  {check.name} <span className="text-muted">({check.kind})</span>: {`${check.passed} of ${check.cases} cases passed`}
                  {check.not_judged ? `, ${check.not_judged} not judged` : ""}
                </li>
              ))}
            </ul>
          </>
        )}
      </Pane>

      <Pane title="cases" labelledBy="cases-title">
        <h2 id="cases-title" className="text-lg font-bold text-gb-yellow">
          Cases
        </h2>
        <p className="mt-1 text-[13px] text-muted">Every case, in full. Failed cases are open.</p>
        <div className="mt-2">
          {(result.cases as Case[] | undefined)?.map((c) => <CaseView key={c.id} c={c} />)}
        </div>
      </Pane>
    </>
  );
}

/** R-032 to R-034, R-037, R-041: one result, as measured, with its evidence. */
export default async function RunPage({ params }: Props) {
  const { project, run } = await params;
  const found = history(project);
  if (found?.state !== "ok") notFound();
  const row = found.rows.find((r) => r.id === run);
  if (!row) notFound();
  const read = found.results.get(run);
  const result = read?.state === "ok" ? read.result : undefined;
  const ci = ciLink(result?.ci_run_url);

  return (
    <Container width="full" className="space-y-6 py-8">
      <Pane title={`run ${run}`} labelledBy="run-title">
        <SectionHeader id="run-title" path={`~/workspace/${project}/evals`} command={`cat ${run}.json`} title={`${project}: run of ${when(row.ranAt)}`} />
        <p className="text-[13px]">
          <SmartLink href={`/projects/${project}/evals`} className={link}>
            all runs of {project}
          </SmartLink>
        </p>
      </Pane>

      <Pane title="result" labelledBy="result-title">
        <h2 id="result-title" className="text-lg font-bold text-gb-yellow">
          Result
        </h2>
        {read?.state === "newer" ? (
          <p className="mt-3" data-newer>
            This result is published in a newer format. <SmartLink href={row.fileUrl} className={link}>Read the result file</SmartLink>.
          </p>
        ) : !result ? (
          <p className="mt-3" data-unreadable>
            The result could not be read; the list says {VERDICT_WORDS[row.verdict]}.{" "}
            <SmartLink href={row.fileUrl} className={link}>Where the result file should be</SmartLink>.
          </p>
        ) : (
          <div className="mt-3 space-y-2 text-[14px] [overflow-wrap:anywhere]">
            <p>
              <span className={result.verdict === "passed" ? "text-gb-green" : result.verdict === "failed" ? "text-gb-red" : "text-gb-orange"}>
                <strong>{VERDICT_WORDS[result.verdict]}</strong>
              </span>
              {row.lastPassed && project !== "evals" && <span className="text-gb-yellow"> · last run that passed</span>}
            </p>
            {result.verdict === "did_not_finish" && (
              <p data-reason>
                {reasonWords(result.reason)}.{result.reason_detail ? ` ${result.reason_detail}` : ""}
              </p>
            )}
            <p className="text-[13px] text-muted">
              {when(result.ran_at)} · commit{" "}
              <SmartLink href={commitUrl(result.commit)} className={link}>
                {result.commit.slice(0, 7)}
              </SmartLink>{" "}
              · harness {result.harness_version} ·{" "}
              <SmartLink href={row.fileUrl} className={link}>
                result file
              </SmartLink>
              {ci.href && (
                <>
                  {" "}
                  ·{" "}
                  <SmartLink href={ci.href} className={link}>
                    CI run
                  </SmartLink>
                </>
              )}
              {ci.text && <> · CI run given as {ci.text}</>}
            </p>
            {result.eval_set && (
              <p className="text-[13px] text-muted">
                Eval set: {String(result.eval_set.cases)} cases, schema version {String(result.eval_set.schema_version)}, digest {String(result.eval_set.digest)}.
              </p>
            )}
            <UsageLine usage={result.usage} />
            {result.sampling && typeof result.sampling.note === "string" && <p className="text-[13px] text-muted">{result.sampling.note}</p>}
            {result.not_measured && result.not_measured.length > 0 && (
              <div data-not-measured>
                <p>What this result does not show:</p>
                <ul className="list-disc pl-6">
                  {result.not_measured.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </Pane>

      {result && result.verdict !== "did_not_finish" && result.kind === "eval" && <Finished project={project} result={result} />}
    </Container>
  );
}
