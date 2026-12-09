"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import ResultView from "@/components/ask/ResultView";
import SmartLink from "@/components/ui/SmartLink";
import { askQuestion, checkReady, type Outcome } from "@/lib/ask/client";
import { ASK_SERVICE, SITE_ORIGIN } from "@/lib/ask/config";
import { initial, MAX_QUESTION, secondsWaited, step, type Event, type Notice, type Request, type State } from "@/lib/ask/machine";

// The "Ask" page's one client component. It draws the state of
// lib/ask/machine, reports the visitor's events and the answers, and makes
// only the request the machine returns. The conversation lives in this
// component's memory and nowhere else: no storage, no address parameter, no
// analytics event (R-048, R-065; C-006, rule C006-6).

type Exchange = { question: string; outcome: Outcome };

const EVALS = "/projects/ask-boris/evals";

const NOTICES: Record<Exclude<Notice, null>, string> = {
  empty: "Type a question first.",
  too_long: `The question is too long: at most ${MAX_QUESTION} characters.`,
  production_only: "Asking works only on bok1c4.com.",
};

function Unreachable() {
  // R-056: a plain message and the eval results, where real answers can be read.
  return (
    <div data-unreachable className="rounded border border-line p-4">
      <h3 className="font-bold text-gb-yellow">The demo cannot be reached right now</h3>
      <p className="mt-2 text-ink-2">
        You can still read how it answers real questions in its{" "}
        <SmartLink href={EVALS} className="text-gb-aqua underline underline-offset-2">
          eval results
        </SmartLink>
        .
      </p>
    </div>
  );
}

export default function AskClient({ examples = [] }: { examples?: string[] }) {
  const [state, setState] = useState<State>(() => initial("", SITE_ORIGIN));
  const [field, setField] = useState("");
  const [exchanges, setExchanges] = useState<Exchange[]>([]);
  const [now, setNow] = useState(() => Date.now());
  const stateRef = useRef(state);
  const fieldRef = useRef<HTMLTextAreaElement>(null);

  // R-058: decided in the browser, from the page's own origin.
  useEffect(() => {
    const first = initial(window.location.origin, SITE_ORIGIN);
    stateRef.current = first;
    setState(first);
  }, []);

  const dispatch = useCallback((event: Event) => {
    const before = stateRef.current;
    const next = step(before, event);
    stateRef.current = next.state;
    setState(next.state);
    if (event.type === "result" && before.phase === "working") {
      const question = before.question;
      setExchanges((list) => [...list, { question, outcome: event.outcome }]);
      // A question that could not be reached goes back in the field, to send again (R-056).
      if (event.outcome.outcome === "unreachable") setField((f) => (f === "" ? question : f));
    }
    if (next.request) run(next.request);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const run = (request: Request) => {
    if (request.type === "ready") {
      void checkReady(ASK_SERVICE).then((ok) => dispatch({ type: "ready", ok, now: Date.now() }));
    } else {
      // The question is on its way: the field is cleared for the next one.
      setField("");
      void askQuestion(ASK_SERVICE, request.question, request.earlierTurns).then((outcome) => dispatch({ type: "result", outcome }));
    }
  };

  // A display timer only: it reads the clock and sends nothing (R-055; S-12).
  const waiting = state.phase === "waking" || state.phase === "working";
  useEffect(() => {
    if (!waiting) return;
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [waiting]);

  const begin = () => dispatch({ type: "begin", now: Date.now() });
  const pick = (text: string) => {
    // R-044, R-053: a pick fills the field and sends nothing; it does wake the service (R-049).
    setField(text);
    begin();
    fieldRef.current?.focus();
  };
  const send = () => dispatch({ type: "send", question: field, now: Date.now() });

  const seconds = secondsWaited(state, now);
  const statusWord = state.phase === "waking" ? "Waking up" : state.phase === "working" ? "Working" : "";

  return (
    <div className="space-y-6" data-ask data-phase={state.phase}>
      {exchanges.length > 0 && (
        <ol className="space-y-6" aria-label="This conversation">
          {exchanges.map((x, i) => (
            <li key={i} className="space-y-2" data-exchange={i}>
              <p className="text-[14px] text-muted">
                You asked: <span className="text-ink">{x.question}</span>
              </p>
              {x.outcome.outcome === "unreachable" ? <Unreachable /> : <ResultView outcome={x.outcome} exchange={i} onPick={pick} />}
            </li>
          ))}
        </ol>
      )}

      {state.phase === "unreachable" && exchanges.at(-1)?.outcome.outcome !== "unreachable" && <Unreachable />}

      {/* R-050 as S-12 changes it: the state is announced; the seconds are not. */}
      <div className="min-h-6 text-[14px]">
        <p role="status" aria-live="polite" className="text-gb-aqua" data-status>
          {statusWord}
          {seconds !== null && (
            <span aria-hidden="true" className="text-muted" data-seconds={seconds}>
              {" "}
              · {seconds} s
            </span>
          )}
        </p>
        {state.phase === "waking" && (
          <p className="text-muted" data-why>
            The service sleeps when nobody is asking, so the first question wakes it.
          </p>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
        className="space-y-3"
      >
        <label htmlFor="question" className="block text-[14px] font-bold text-ink">
          Your question
        </label>
        <textarea
          id="question"
          ref={fieldRef}
          value={field}
          rows={3}
          className="w-full rounded border border-line bg-canvas p-3 text-ink"
          onChange={(e) => {
            setField(e.target.value);
            if (e.target.value !== "") begin();
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send();
            }
          }}
          aria-describedby="question-help"
        />
        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" className="rounded bg-gb-yellow px-4 py-1.5 font-bold text-canvas" data-send>
            Ask
          </button>
          <span id="question-help" className="text-[13px] text-muted">
            Enter sends, Shift+Enter starts a new line. At most {MAX_QUESTION} characters.
          </span>
        </div>
        {state.notice && (
          <p className="text-[14px] text-gb-red" role="alert" data-notice={state.notice}>
            {NOTICES[state.notice]}
          </p>
        )}
        {state.phase === "off" && !state.notice && (
          <p className="text-[14px] text-muted" data-off>
            {NOTICES.production_only}
          </p>
        )}
      </form>

      {examples.length > 0 && (
        <div>
          <h2 className="text-[14px] font-bold text-ink">Example questions</h2>
          <ul className="mt-2 flex flex-wrap gap-2" data-examples>
            {examples.map((q) => (
              <li key={q}>
                <button type="button" className="rounded border border-line px-3 py-1 text-left text-[14px] text-gb-aqua" onClick={() => pick(q)} data-example>
                  {q}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
