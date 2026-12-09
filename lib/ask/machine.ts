// What the "Ask" page may send, and when: a pure function from (state,
// event) to the next state and at most one request (docs/design.md, "The Ask
// page"). The component only draws the state, reports the visitor's events
// and the answers, and makes the request it is given. Every rule about
// sending is here: R-046, R-049, R-050 (as S-12 changes it), R-055, R-058,
// R-082.
//
// No event but the visitor's starts a request: "begin" and "send" come from
// the visitor, "ready" and "result" are answers to requests the visitor
// started. There is no timer event; a counter the page shows only reads
// `since` (R-055).

import type { Outcome } from "./client";
import { fitTurns, type Turn } from "./turns";

/** C006-5 and R-046: a question has 1 to 500 characters. */
export const MAX_QUESTION = 500;

export type Phase =
  /** Not the production site: nothing is ever sent (R-058). */
  | { phase: "off" }
  /** Opened, nothing sent yet (R-049). */
  | { phase: "idle" }
  /** The ready check is out; a question sent meanwhile is held (R-050, R-082). */
  | { phase: "waking"; since: number; held: string | null }
  | { phase: "ready" }
  /** R-056: the ready check or a question got no response in the contract's form. */
  | { phase: "unreachable" }
  | { phase: "working"; since: number; question: string }
  | { phase: "shown"; question: string; outcome: Exclude<Outcome, { outcome: "unreachable" }> };

/** Why a send did nothing that the visitor should be told. */
export type Notice = "empty" | "too_long" | "production_only" | null;

export type State = Phase & {
  /** The turns of this visit, in memory only (R-047, R-048). */
  turns: Turn[];
  notice: Notice;
};

export type Event =
  /** The visitor typed a first character or picked an example or a suggestion. */
  | { type: "begin"; now: number }
  /** The visitor sent the text in the field. */
  | { type: "send"; question: string; now: number }
  /** The ready check answered: ready, or anything else (R-056). */
  | { type: "ready"; ok: boolean; now: number }
  /** A question's outcome arrived. */
  | { type: "result"; outcome: Outcome };

export type Request = { type: "ready" } | { type: "ask"; question: string; earlierTurns: Turn[] };

export type Step = { state: State; request: Request | null };

/** The first state: off unless the page runs on the production site's origin (R-058). */
export function initial(origin: string, siteOrigin: string): State {
  return { phase: origin === siteOrigin ? "idle" : "off", turns: [], notice: null };
}

const length = (text: string) => [...text].length;

/** R-046: empty, or longer than the contract allows. */
export function checkLength(question: string): Notice {
  if (question.trim() === "") return "empty";
  if (length(question) > MAX_QUESTION) return "too_long";
  return null;
}

const ask = (state: State, question: string, now: number): Step => ({
  state: { phase: "working", since: now, question, turns: state.turns, notice: null },
  request: { type: "ask", question, earlierTurns: fitTurns(state.turns) },
});

const stay = (state: State, notice: Notice = state.notice): Step => ({ state: { ...state, notice }, request: null });

export function step(state: State, event: Event): Step {
  switch (event.type) {
    case "begin":
      // R-049: one ready check, when the visitor first begins, and never again.
      if (state.phase !== "idle") return stay(state);
      return { state: { phase: "waking", since: event.now, held: null, turns: state.turns, notice: null }, request: { type: "ready" } };

    case "send": {
      if (state.phase === "off") return stay(state, "production_only");
      const notice = checkLength(event.question);
      if (notice) return stay(state, notice);
      switch (state.phase) {
        case "idle":
          // Sent before anything woke the service: wake it, and hold the question (R-049, R-082).
          return { state: { phase: "waking", since: event.now, held: event.question, turns: state.turns, notice: null }, request: { type: "ready" } };
        case "waking":
          // R-082: held once; a second press holds nothing more (R-050).
          return state.held === null ? stay({ ...state, held: event.question }, null) : stay(state);
        case "working":
          // R-050: no second question while one is being answered.
          return stay(state);
        default:
          // ready, unreachable (sent anyway, once: R-056) or shown.
          return ask(state, event.question, event.now);
      }
    }

    case "ready":
      if (state.phase !== "waking") return stay(state);
      if (!event.ok) return { state: { phase: "unreachable", turns: state.turns, notice: null }, request: null };
      if (state.held !== null) return ask(state, state.held, event.now);
      return { state: { phase: "ready", turns: state.turns, notice: null }, request: null };

    case "result": {
      if (state.phase !== "working") return stay(state);
      if (event.outcome.outcome === "unreachable") {
        return { state: { phase: "unreachable", turns: state.turns, notice: null }, request: null };
      }
      const shown = event.outcome.outcome === "result" ? event.outcome.result.text : event.outcome.text;
      const turns: Turn[] = [...state.turns, { role: "visitor", text: state.question }, { role: "assistant", text: shown }];
      return { state: { phase: "shown", question: state.question, outcome: event.outcome, turns, notice: null }, request: null };
    }
  }
}

/** Whole seconds waited in "waking up" or "working", for display only (R-050 as S-12 changes it). */
export function secondsWaited(state: State, now: number): number | null {
  if (state.phase !== "waking" && state.phase !== "working") return null;
  return Math.max(0, Math.floor((now - state.since) / 1000));
}
