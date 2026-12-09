import SmartLink from "@/components/ui/SmartLink";
import type { Outcome, Result } from "@/lib/ask/client";

// One view per kind of result (R-051), each with a marker tests read. The
// service's text is placed as text, never as markup (R-064; C006-9); the
// only thing made of it is a link from each mark [n] to citation n (R-052).

const HEADINGS: Record<Result["result"], string> = {
  answered: "Answer",
  does_not_know: "Not in the sources",
  declined: "Not a question this demo answers",
  limit_reached: "Limit reached",
  no_capacity: "No capacity right now",
  unavailable: "Unavailable right now",
  invalid_request: "Not sent as asked",
};

/** The answer's text with each [n] that has a citation made a link to it. */
function withMarks(text: string, numbers: Set<number>, exchange: number) {
  return text.split(/(\[\d+\])/).map((part, i) => {
    const n = Number(part.match(/^\[(\d+)\]$/)?.[1]);
    return numbers.has(n) ? (
      <a key={i} href={`#citation-${exchange}-${n}`} className="text-gb-aqua underline underline-offset-2" data-mark={n}>
        {part}
      </a>
    ) : (
      <span key={i}>{part}</span>
    );
  });
}

/** R-054: the time a limit starts again, in the visitor's own time zone and in UTC. */
function resetTimes(resetsAt: string) {
  const at = new Date(resetsAt);
  const local = at.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
  const utc = at.toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" });
  return { local, utc };
}

export default function ResultView({
  outcome,
  exchange,
  onPick,
}: {
  outcome: Exclude<Outcome, { outcome: "unreachable" }>;
  /** Which exchange of the visit, so citation anchors stay unique. */
  exchange: number;
  /** R-053: a suggestion picked is placed in the field, never sent. */
  onPick: (text: string) => void;
}) {
  if (outcome.outcome === "unknown") {
    // R-057: a kind the page does not know is never shown as an answer.
    return (
      <div data-result="unknown" className="rounded border border-line p-4">
        <h3 className="font-bold text-gb-yellow">No answer</h3>
        <p className="mt-2 whitespace-pre-wrap text-ink-2" data-result-text>
          {outcome.text}
        </p>
      </div>
    );
  }
  const r = outcome.result;
  const numbers = new Set(r.citations.map((c) => c.number));
  return (
    <div data-result={r.result} className="rounded border border-line p-4">
      <h3 className={`font-bold ${r.result === "answered" ? "text-gb-green" : "text-gb-yellow"}`}>{HEADINGS[r.result]}</h3>
      <p className="mt-2 whitespace-pre-wrap text-ink-2" data-result-text>
        {r.result === "answered" ? withMarks(r.text, numbers, exchange) : r.text}
      </p>

      {r.result === "answered" && r.citations.length > 0 && (
        <ol className="mt-3 space-y-1 text-[14px]" data-citations aria-label="Sources">
          {r.citations.map((c) => (
            <li key={c.number} id={`citation-${exchange}-${c.number}`} data-citation={c.number}>
              <span className="text-muted">[{c.number}]</span>{" "}
              <a href={c.url} className="text-gb-aqua underline underline-offset-2" {...(c.kind === "site" ? {} : { target: "_blank", rel: "noreferrer" })}>
                {c.title}
                {c.section ? `, ${c.section}` : ""}
              </a>
            </li>
          ))}
        </ol>
      )}

      {r.result === "declined" && r.suggestion && (
        <p className="mt-3 text-[14px]">
          You could ask instead:{" "}
          <button type="button" className="text-gb-aqua underline underline-offset-2" onClick={() => onPick(r.suggestion!)} data-suggestion>
            {r.suggestion}
          </button>
        </p>
      )}

      {r.point_to_contact && (
        <p className="mt-3 text-[14px]">
          <SmartLink href="/#contact" className="text-gb-aqua underline underline-offset-2" data-contact>
            Ask Boris directly
          </SmartLink>
        </p>
      )}

      {r.result === "limit_reached" && r.resets_at && (
        <p className="mt-3 text-[14px] text-muted" data-resets-at={r.resets_at}>
          It starts again at {resetTimes(r.resets_at).local} your time ({resetTimes(r.resets_at).utc} UTC).
        </p>
      )}
    </div>
  );
}
