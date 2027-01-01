import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseView, { type Case } from "@/components/evals/CaseView";
import Container from "@/components/ui/Container";
import Pane from "@/components/ui/Pane";
import SectionHeader from "@/components/ui/SectionHeader";
import SmartLink from "@/components/ui/SmartLink";
import { agreementFor, ciLink, commitUrl, history, measurementAddress, number, projectsWithEvals, reasonWords, requirementLinks, share, VERDICT_WORDS, when } from "@/lib/workspace/evals";
import type { Agreement, Model, Result, Usage } from "@/lib/workspace/results";
import { pageMetadata } from "@/lib/seo";
import { isProject } from "@/lib/workspace/projects";
import { disclosures } from "@/lib/workspace/site-data";

export const dynamicParams = false;

/** R-032: a page for every run of every list. */
export function generateStaticParams() {
  return projectsWithEvals().flatMap((project) => {
    const found = history(project);
    return found?.state === "ok" ? found.rows.filter((row) => row.hasPage).map((row) => ({ project, run: row.id })) : [];
  });
}

type Props = { params: Promise<{ project: string; run: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { project, run } = await params;
  const found = history(project);
  const row = found?.state === "ok" ? found.rows.find((r) => r.id === run) : undefined;
  return pageMetadata({
    title: `${project}: run ${run}`,
    // R-086: the outcome as the list of results states it, and nothing more.
    description: row ? `The ${project} eval run of ${when(row.ranAt)} ${VERDICT_WORDS[row.verdict]}. The result is shown as measured, with its evidence.` : undefined,
    path: `/projects/${project}/evals/${run}`,
    language: "en",
    translated: false,
  });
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

const modelName = (m: Model) => `${m.provider} ${m.model}${m.family ? ` (${m.family})` : ""}`;

/** R-035: beside a judged check, the judge's measured agreement with the
    owner's labels and a link to the measurement. */
function JudgeAgreement({ result, check }: { result: Result; check: { name: string; kind: string; judged_by?: Model; not_judged?: boolean } }) {
  if (check.kind !== "judged" || check.not_judged || !check.judged_by) return null;
  const agreement = agreementFor(result, check);
  if (!agreement) return <span className="text-gb-orange"> · the judge&apos;s agreement with the owner&apos;s labels is not measured in this result</span>;
  const address = measurementAddress(agreement.run_id);
  const words = `${share(agreement)} with the owner's labels (${modelName(agreement.judge)})`;
  return (
    <span className="text-ink-2" data-agreement>
      {" "}
      · judge agreement:{" "}
      {address ? (
        <SmartLink href={address} className={link}>
          {words}
        </SmartLink>
      ) : (
        words
      )}
    </span>
  );
}

/** R-036: one measurement of a judge against the owner's labels (C010-13). */
function Measurement({ result }: { result: Result }) {
  const a: Agreement | undefined = result.agreements?.[0];
  const labelled = (result.labelled_cases ?? []) as { id: string; material: string; shown: unknown; owner_label: string; judge_score: string; reason?: string; agreed: boolean }[];
  return (
    <Pane title="agreement" labelledBy="agreement-title">
      <h2 id="agreement-title" className="text-lg font-bold text-gb-yellow">
        Agreement with the owner&apos;s labels
      </h2>
      {a && (
        <div className="mt-3 space-y-1 text-[14px]" data-measurement>
          <p>
            <strong className="text-ink">{share(a)}</strong> ({Math.round(a.share * 1000) / 10}%, from those two counts) · check {a.check ?? "?"} · judge {modelName(a.judge)}
          </p>
          <p>The owner said fail and the judge said pass: {a.owner_fail_judge_pass}</p>
          <p>The owner said pass and the judge said fail: {a.owner_pass_judge_fail}</p>
          <p className="text-[13px] text-muted">
            Instructions version {a.instructions_version ?? "?"} · label set {a.label_set_digest ?? "?"} · measured {when(a.measured_at)}
          </p>
        </div>
      )}
      <h3 className="mt-4 font-bold text-ink">Labelled cases</h3>
      <ul className="mt-2 divide-y divide-line border-y border-line text-[14px]">
        {labelled.map((c) => (
          <li key={c.id} className="py-3" data-labelled={c.id}>
            <p>
              <strong className="text-ink">{c.id}</strong> · owner: {c.owner_label} · judge: {c.judge_score} ·{" "}
              <span className={c.agreed ? "text-gb-green" : "text-gb-red"}>{c.agreed ? "agreed" : "disagreed"}</span>
              <span className="text-[13px] text-muted"> · {c.material}</span>
            </p>
            {c.reason !== undefined && <p className="mt-1 text-ink-2">Judge&apos;s reason: {c.reason}</p>}
            <pre
              className="mt-1 max-h-72 overflow-auto whitespace-pre-wrap break-words rounded-[3px] border border-line bg-surface p-3 text-[13px] text-ink-2"
              tabIndex={0}
              role="region"
              aria-label={`What the judge was shown for ${c.id}`}
            >
              {JSON.stringify(c.shown, null, 2)}
            </pre>
          </li>
        ))}
      </ul>
    </Pane>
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
          {(result.cases as Case[] | undefined)?.map((c) => (
            <CaseView key={c.id} c={c} judged={(check) => <JudgeAgreement result={result} check={check} />} />
          ))}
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
  if (!row?.hasPage) notFound();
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
        {isProject(project) && disclosures(project) && (
          <p className="mt-2 text-[14px]" data-disclosures-link>
            Before the numbers, read{" "}
            <SmartLink href={`/projects/${project}/evals#disclosures`} className={link}>
              what this project changed or relaxed in its evals
            </SmartLink>
            .
          </p>
        )}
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
            {result.verdict === "did_not_finish" && result.attempted && (
              <p data-attempted>
                It had chosen check {String(result.attempted.check)} with judge {modelName(result.attempted.judge as Model)}, instructions version{" "}
                {String(result.attempted.instructions_version)}, label set {String(result.attempted.label_set_digest)}; no agreement was measured.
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
      {result && result.verdict !== "did_not_finish" && result.kind === "judge_agreement" && <Measurement result={result} />}
    </Container>
  );
}
