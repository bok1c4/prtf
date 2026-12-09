// T-24: lib/ask/machine, what the "Ask" page may send and when. R-046,
// R-049, R-050 (as S-12 changes it), R-055, R-058, R-082.
import { describe, expect, it } from "vitest";
import type { Outcome } from "@/lib/ask/client";
import { initial, secondsWaited, step, type Event, type Request, type State } from "@/lib/ask/machine";

const SITE = "https://bok1c4.com";
const answered = (text: string): Outcome => ({ outcome: "result", result: { result: "answered", text, citations: [{ number: 1, title: "t", section: null, kind: "site", url: "https://bok1c4.com/" }], suggestion: null, point_to_contact: false, limit: null, resets_at: null } });

/** Runs events from a state; returns the last state and every request made, in order. */
function run(events: Event[], from: State = initial(SITE, SITE)): { state: State; requests: Request[] } {
  const requests: Request[] = [];
  let state = from;
  for (const event of events) {
    const next = step(state, event);
    state = next.state;
    if (next.request) requests.push(next.request);
  }
  return { state, requests };
}

describe("waking (R-049)", () => {
  it("r049_opening_the_page_sends_nothing", () => {
    expect(initial(SITE, SITE).phase).toBe("idle");
    expect(run([]).requests).toEqual([]);
  });

  it("r049_one_ready_check_when_the_visitor_begins_and_never_again", () => {
    const { state, requests } = run([
      { type: "begin", now: 0 },
      { type: "begin", now: 100 },
      { type: "ready", ok: true, now: 1000 },
      { type: "begin", now: 2000 },
      { type: "send", question: "What is ask-boris?", now: 3000 },
      { type: "result", outcome: answered("An answer [1].") },
      { type: "begin", now: 4000 },
    ]);
    expect(requests.filter((r) => r.type === "ready")).toHaveLength(1);
    expect(state.phase).toBe("shown");
  });
});

describe("waiting (R-050 as S-12 changes it)", () => {
  it("r050_waking_up_until_the_ready_check_answers_with_the_seconds_waited", () => {
    const waking = run([{ type: "begin", now: 10_000 }]).state;
    expect(waking.phase).toBe("waking");
    expect([10_000, 12_400, 15_000].map((now) => secondsWaited(waking, now))).toEqual([0, 2, 5]);
    const ready = step(waking, { type: "ready", ok: true, now: 15_000 }).state;
    expect(ready.phase).toBe("ready");
    expect(secondsWaited(ready, 16_000)).toBeNull();
  });

  it("r050_working_from_sending_until_the_result_with_the_seconds_waited", () => {
    const working = run([{ type: "begin", now: 0 }, { type: "ready", ok: true, now: 1000 }, { type: "send", question: "Q", now: 2000 }]).state;
    expect(working.phase).toBe("working");
    expect(secondsWaited(working, 10_000)).toBe(8);
  });

  it("r050_no_second_question_while_one_is_answered", () => {
    const { requests } = run([
      { type: "begin", now: 0 },
      { type: "ready", ok: true, now: 1 },
      { type: "send", question: "First", now: 2 },
      { type: "send", question: "Second", now: 3 },
    ]);
    expect(requests.filter((r) => r.type === "ask")).toEqual([{ type: "ask", question: "First", earlierTurns: [] }]);
  });
});

describe("a question sent while the service wakes (R-082)", () => {
  it("r082_held_then_sent_once_when_ready", () => {
    const waking = run([{ type: "begin", now: 0 }, { type: "send", question: "Held?", now: 2000 }]);
    expect(waking.requests).toEqual([{ type: "ready" }]);
    expect(waking.state).toMatchObject({ phase: "waking", held: "Held?" });
    const after = step(waking.state, { type: "ready", ok: true, now: 5000 });
    expect(after.request).toEqual({ type: "ask", question: "Held?", earlierTurns: [] });
    expect(after.state.phase).toBe("working");
  });

  it("r082_a_second_press_while_waking_holds_nothing_more", () => {
    const { state, requests } = run([
      { type: "begin", now: 0 },
      { type: "send", question: "One", now: 1 },
      { type: "send", question: "Two", now: 2 },
      { type: "ready", ok: true, now: 3 },
    ]);
    expect(requests).toEqual([{ type: "ready" }, { type: "ask", question: "One", earlierTurns: [] }]);
    expect(state.phase).toBe("working");
  });

  it("r082_a_failed_ready_check_sends_nothing_and_shows_cannot_be_reached", () => {
    const { state, requests } = run([{ type: "begin", now: 0 }, { type: "send", question: "Held", now: 1 }, { type: "ready", ok: false, now: 75_000 }]);
    expect(requests).toEqual([{ type: "ready" }]);
    expect(state.phase).toBe("unreachable");
  });

  it("r056_after_that_message_a_question_sent_anyway_is_sent_once", () => {
    const { requests } = run([
      { type: "begin", now: 0 },
      { type: "ready", ok: false, now: 75_000 },
      { type: "send", question: "Anyway", now: 80_000 },
      { type: "send", question: "Anyway", now: 80_001 },
    ]);
    expect(requests).toEqual([{ type: "ready" }, { type: "ask", question: "Anyway", earlierTurns: [] }]);
  });

  it("r082_sending_before_anything_woke_the_service_wakes_it_and_holds_the_question", () => {
    const { state, requests } = run([{ type: "send", question: "Straight away", now: 0 }]);
    expect(requests).toEqual([{ type: "ready" }]);
    expect(state).toMatchObject({ phase: "waking", held: "Straight away" });
  });
});

describe("length (R-046)", () => {
  it("r046_too_long_or_empty_is_not_sent_and_says_why", () => {
    const ready = run([{ type: "begin", now: 0 }, { type: "ready", ok: true, now: 1 }]).state;
    const long = step(ready, { type: "send", question: "x".repeat(501), now: 2 });
    expect(long.request).toBeNull();
    expect(long.state.notice).toBe("too_long");
    const empty = step(ready, { type: "send", question: "   ", now: 2 });
    expect(empty.request).toBeNull();
    expect(empty.state.notice).toBe("empty");
    expect(step(ready, { type: "send", question: "x".repeat(500), now: 2 }).request?.type).toBe("ask");
  });

  it("r046_counts_characters_not_bytes", () => {
    const ready = run([{ type: "begin", now: 0 }, { type: "ready", ok: true, now: 1 }]).state;
    expect(step(ready, { type: "send", question: "ć".repeat(500), now: 2 }).request?.type).toBe("ask");
  });
});

describe("nothing on the page's own initiative (R-055)", () => {
  it.each([
    ["no_capacity", { outcome: "result", result: { result: "no_capacity", text: "Busy.", citations: [], suggestion: null, point_to_contact: false, limit: null, resets_at: null } }],
    ["limit_reached", { outcome: "result", result: { result: "limit_reached", text: "Limit.", citations: [], suggestion: null, point_to_contact: false, limit: "daily", resets_at: "2026-12-10T00:00:00Z" } }],
    ["unreachable", { outcome: "unreachable" }],
  ] as [string, Outcome][])("r055_after_%s_only_the_visitor_sends_again", (_, outcome) => {
    const after = run([{ type: "begin", now: 0 }, { type: "ready", ok: true, now: 1 }, { type: "send", question: "Q", now: 2 }, { type: "result", outcome }]);
    // Late or repeated answers start nothing.
    const late = run([{ type: "ready", ok: true, now: 600_000 }, { type: "result", outcome }, { type: "begin", now: 600_000 }], after.state);
    expect(late.requests).toEqual([]);
  });
});

describe("production only (R-058)", () => {
  it("r058_another_origin_sends_nothing_and_says_so", () => {
    const off = initial("https://prtf-preview.vercel.app", SITE);
    const { state, requests } = run([{ type: "begin", now: 0 }, { type: "send", question: "Hello", now: 1 }], off);
    expect(requests).toEqual([]);
    expect(state).toMatchObject({ phase: "off", notice: "production_only" });
  });
});

describe("turns (R-047)", () => {
  it("r047_a_third_question_carries_the_four_earlier_turns_in_order", () => {
    const { requests } = run([
      { type: "begin", now: 0 },
      { type: "ready", ok: true, now: 1 },
      { type: "send", question: "Q1", now: 2 },
      { type: "result", outcome: answered("A1 [1].") },
      { type: "send", question: "Q2", now: 3 },
      { type: "result", outcome: { outcome: "unknown", result: "new", text: "A2" } },
      { type: "send", question: "Q3", now: 4 },
    ]);
    expect(requests.at(-1)).toEqual({
      type: "ask",
      question: "Q3",
      earlierTurns: [
        { role: "visitor", text: "Q1" },
        { role: "assistant", text: "A1 [1]." },
        { role: "visitor", text: "Q2" },
        { role: "assistant", text: "A2" },
      ],
    });
  });

  it("r047_a_question_that_could_not_be_reached_is_not_a_turn", () => {
    const { requests } = run([
      { type: "begin", now: 0 },
      { type: "ready", ok: true, now: 1 },
      { type: "send", question: "Lost", now: 2 },
      { type: "result", outcome: { outcome: "unreachable" } },
      { type: "send", question: "Again", now: 3 },
    ]);
    expect(requests.at(-1)).toEqual({ type: "ask", question: "Again", earlierTurns: [] });
  });
});
