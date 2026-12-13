import SmartLink from "@/components/ui/SmartLink";
import type { Model } from "@/lib/workspace/results";
import { number } from "@/lib/workspace/evals";

// A case as C010-11 has it. Every value is text from a result file, so it is
// only ever placed as text (R-064). A block that may scroll can be focused
// and is named, so it can be scrolled from the keyboard (R-025).
type Check = { name: string; kind: string; passed: boolean; judged_by?: Model; reason?: string; not_judged?: boolean };
type Citation = { source: string; text?: string };
type Output = { outcome?: string; text?: string; citations?: Citation[]; sources?: string[] };
export type Case = {
  id: string;
  requirements: string[];
  material: string;
  must_pass?: boolean;
  entry_point: string;
  input: unknown;
  expected: unknown;
  output?: Output;
  error?: string;
  passed: boolean;
  checks: Check[];
  answered_by?: Model[];
  calls: { text_calls: number; embedding_calls: number; workers_ai_units: number; openrouter_requests: number };
  judge_calls: { calls: number; workers_ai_units: number };
};

const block = "mt-1 max-h-96 overflow-auto whitespace-pre-wrap break-words rounded-[3px] border border-line bg-surface p-3 text-[13px] text-ink-2";
const json = (v: unknown) => JSON.stringify(v, null, 2);
const model = (m: Model) => `${m.provider} ${m.model}${m.family ? ` (${m.family})` : ""}${m.fell_back ? ", fell back" : ""}`;
const plural = (n: number, one: string, many: string) => `${number(n)} ${n === 1 ? one : many}`;

/** A link when the text is a web address, else the text. */
function Source({ value }: { value: string }) {
  return /^https:\/\/[^\s"<>]+$/.test(value) ? (
    <SmartLink href={value} className="link-inline break-all">
      {value}
    </SmartLink>
  ) : (
    <span className="break-all">{value}</span>
  );
}

/** R-034: a case in full; R-035 places the judge's agreement in `judged`. */
export default function CaseView({ c, judged }: { c: Case; judged?: (check: Check) => React.ReactNode }) {
  return (
    <details
      className="border-b border-line py-3"
      data-case={c.id}
      {...(c.passed ? {} : { "data-case-failed": "", open: true })}
    >
      <summary className="cursor-pointer">
        <span className="font-bold text-ink">{c.id}</span>{" "}
        <span className={c.passed ? "text-gb-green" : "text-gb-red"}>{c.passed ? "passed" : "failed"}</span>
        <span className="text-[13px] text-muted">
          {" "}
          · {c.requirements.join(", ")} · {c.entry_point} · {c.material}
          {c.must_pass ? " · must pass" : ""}
        </span>
      </summary>
      <div className="mt-3 space-y-3 text-[14px]">
        <div>
          <h4 className="font-bold text-ink">Checks</h4>
          <ul className="mt-1 space-y-1">
            {c.checks.map((check) => (
              <li key={check.name}>
                <span className={check.passed ? "text-gb-green" : "text-gb-red"}>
                  {check.name} {check.not_judged ? "not judged" : check.passed ? "passed" : "failed"}
                </span>
                <span className="text-muted"> ({check.kind})</span>
                {check.judged_by && (
                  <span className="text-ink-2">
                    {" "}
                    · judged by {model(check.judged_by)}
                    {check.reason ? `: ${check.reason}` : ""}
                  </span>
                )}
                {judged?.(check)}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-ink">Input</h4>
          <pre className={block} tabIndex={0} role="region" aria-label={`Input of ${c.id}`}>{json(c.input)}</pre>
        </div>
        <div>
          <h4 className="font-bold text-ink">Expected</h4>
          <pre className={block} tabIndex={0} role="region" aria-label={`Expected of ${c.id}`}>{json(c.expected)}</pre>
        </div>
        {c.error !== undefined ? (
          <p data-error>
            The feature raised <code className="text-gb-orange">{c.error}</code>; there is no output.
          </p>
        ) : (
          c.output && (
            <div data-output>
              <h4 className="font-bold text-ink">Output</h4>
              {c.output.outcome !== undefined && <p className="mt-1">Outcome: {c.output.outcome}</p>}
              {c.output.text !== undefined && (
                <p className={block} tabIndex={0} role="region" aria-label={`Output text of ${c.id}`}>
                  {c.output.text}
                </p>
              )}
              {c.output.citations && (
                <>
                  <p className="mt-2">Citations: {c.output.citations.length === 0 ? "none" : ""}</p>
                  {c.output.citations.length > 0 && (
                    <ol className="mt-1 list-decimal space-y-1 pl-6">
                      {c.output.citations.map((cit, i) => (
                        <li key={i}>
                          <Source value={cit.source} />
                          {cit.text !== undefined && <p className="mt-1 text-ink-2 [overflow-wrap:anywhere]">{cit.text}</p>}
                        </li>
                      ))}
                    </ol>
                  )}
                </>
              )}
              {c.output.sources && (
                <>
                  <p className="mt-1">Sources, in the order returned:</p>
                  {c.output.sources.length > 0 && (
                    <ol className="mt-1 list-decimal space-y-1 pl-6">
                      {c.output.sources.map((s, i) => (
                        <li key={i}>
                          <Source value={s} />
                        </li>
                      ))}
                    </ol>
                  )}
                </>
              )}
            </div>
          )
        )}
        <p className="text-[13px] text-muted">
          Answered by: {c.answered_by && c.answered_by.length > 0 ? c.answered_by.map(model).join("; ") : "no model"}. Used:{" "}
          {plural(c.calls.text_calls, "text call", "text calls")}, {plural(c.calls.embedding_calls, "embedding call", "embedding calls")},{" "}
          {number(c.calls.workers_ai_units)} units, {plural(c.calls.openrouter_requests, "fallback request", "fallback requests")}; judging{" "}
          {plural(c.judge_calls.calls, "call", "calls")}, {number(c.judge_calls.workers_ai_units)} units.
        </p>
      </div>
    </details>
  );
}
