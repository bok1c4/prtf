// T-23: lib/ask/client and lib/ask/turns, against the fake of the service
// (C-006 version 0.6; ask-boris R-046). R-045, R-047, R-056, R-057, and the
// check the design puts first: every response can be read by the page.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { askQuestion, checkReady, readResult, type Outcome } from "@/lib/ask/client";
import { fitTurns, type Turn } from "@/lib/ask/turns";
import { FAKE_DIR, startFake, type Fake } from "../support/fake-service";

const ORIGIN = "https://bok1c4.com";
const LISTED: [string, string, string | null][] = [
  ["fake: answered", "answered", null],
  ["fake: does_not_know", "does_not_know", null],
  ["fake: declined", "declined", null],
  ["fake: limit_reached per_visitor", "limit_reached", "per_visitor"],
  ["fake: limit_reached per_question", "limit_reached", "per_question"],
  ["fake: limit_reached daily", "limit_reached", "daily"],
  ["fake: no_capacity", "no_capacity", null],
  ["fake: unavailable", "unavailable", null],
  ["fake: invalid_request", "invalid_request", null],
];
const STATUS: Record<string, number> = { answered: 200, does_not_know: 200, declined: 200, limit_reached: 429, no_capacity: 503, unavailable: 503, invalid_request: 400 };

const json = (status: number, body: unknown) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
const kindOf = (o: Outcome) => (o.outcome === "result" ? o.result.result : o.outcome);

describe("every response can be read by the site's page (C006-2)", () => {
  let fake: Fake;
  beforeAll(async () => (fake = await startFake(["--origin", ORIGIN])));
  afterAll(() => fake.stop());

  it("c006_the_preliminary_request_is_answered_for_the_site", async () => {
    for (const path of ["/v1/ready", "/v1/questions"]) {
      const r = await fetch(fake.url + path, { method: "OPTIONS", headers: { Origin: ORIGIN, "Access-Control-Request-Method": path.endsWith("ready") ? "GET" : "POST", "Access-Control-Request-Headers": "content-type" } });
      expect(r.status, path).toBeLessThan(300);
      expect(r.headers.get("access-control-allow-origin"), path).toBe(ORIGIN);
    }
  });

  it.each(LISTED)("c006_every_status_carries_the_permission %s", async (question, kind) => {
    const r = await fetch(fake.url + "/v1/questions", { method: "POST", headers: { Origin: ORIGIN, "Content-Type": "application/json" }, body: JSON.stringify({ question, earlier_turns: [] }) });
    expect(r.status).toBe(STATUS[kind]);
    expect(r.headers.get("access-control-allow-origin")).toBe(ORIGIN);
    expect((await r.json()).result).toBe(kind);
  });

  it("c006_the_ready_check_carries_the_permission", async () => {
    const r = await fetch(fake.url + "/v1/ready", { headers: { Origin: ORIGIN } });
    expect(r.headers.get("access-control-allow-origin")).toBe(ORIGIN);
  });
});

describe("the client against the fake", () => {
  let fake: Fake;
  beforeAll(async () => (fake = await startFake()));
  afterAll(() => fake.stop());

  it("r049_ready_is_true_when_the_service_answers_ready", async () => {
    expect(await checkReady(fake.url)).toBe(true);
  });

  it.each(LISTED)("r051_each_listed_question_comes_back_as_its_kind %s", async (question, kind, limit) => {
    const outcome = await askQuestion(fake.url, question, []);
    expect(kindOf(outcome)).toBe(kind);
    if (outcome.outcome !== "result") return;
    expect(outcome.result.text.length).toBeGreaterThan(0);
    expect(outcome.result.limit).toBe(limit);
    if (kind === "answered") expect(outcome.result.citations.length).toBeGreaterThan(0);
    if (limit === "per_visitor" || limit === "daily") expect(outcome.result.resets_at).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/);
    if (limit === "per_question") expect(outcome.result.resets_at).toBeNull();
  });

  it("r047_earlier_turns_are_accepted_by_the_service", async () => {
    const turns: Turn[] = [{ role: "visitor", text: "What is ask-boris?" }, { role: "assistant", text: "An answer." }];
    expect(kindOf(await askQuestion(fake.url, "And what does it cite?", turns))).toBe("answered");
  });
});

describe("cannot be reached (R-056)", () => {
  it("r056_no_service_at_the_address", async () => {
    const closed = "http://127.0.0.1:9";
    expect(await checkReady(closed, fetch, 2_000)).toBe(false);
    expect(await askQuestion(closed, "fake: answered", [], fetch, 2_000)).toEqual({ outcome: "unreachable" });
  });

  it("r056_no_answer_within_the_time_given", async () => {
    const slow = await startFake(["--ready-delay", "3", "--question-delay", "3"]);
    try {
      expect(await checkReady(slow.url, fetch, 500)).toBe(false);
      expect(await askQuestion(slow.url, "fake: answered", [], fetch, 500)).toEqual({ outcome: "unreachable" });
    } finally {
      await slow.stop();
    }
  });

  it("r056_a_ready_check_answered_with_anything_but_ready", async () => {
    expect(await checkReady("https://x", async () => json(200, { ready: false }))).toBe(false);
    expect(await checkReady("https://x", async () => json(503, { ready: true }))).toBe(false);
    expect(await checkReady("https://x", async () => new Response("<html>waking</html>", { status: 200 }))).toBe(false);
  });

  it("r056_a_response_not_in_the_contracts_form", async () => {
    const page = async () => new Response("<html>Application error</html>", { status: 502 });
    expect(await askQuestion("https://x", "q", [], page)).toEqual({ outcome: "unreachable" });
    expect(readResult({ result: "answered" })).toBeNull();
    expect(readResult({ result: "answered", text: "no citations", citations: [] })).toBeNull();
    expect(readResult({ result: "answered", text: "bad link [1]", citations: [{ number: 1, title: "t", section: null, kind: "repository", url: "javascript:alert(1)" }] })).toBeNull();
  });
});

describe("the request and the result (R-045, R-057)", () => {
  it("r045_the_contracts_form_and_nothing_else", async () => {
    let seen: { url: string; init: RequestInit } | undefined;
    const capture = async (url: string | URL | Request, init?: RequestInit) => {
      seen = { url: String(url), init: init ?? {} };
      return json(200, { result: "declined", text: "Not about Boris.", citations: [], suggestion: "What is ask-boris?", point_to_contact: false, limit: null, resets_at: null });
    };
    await askQuestion("https://service", "Hello?", [{ role: "visitor", text: "Hi" }], capture as typeof fetch);
    expect(seen!.url).toBe("https://service/v1/questions");
    expect(seen!.init.method).toBe("POST");
    expect(seen!.init.credentials).toBe("omit");
    expect(seen!.init.headers).toEqual({ "Content-Type": "application/json" });
    expect(Object.keys(JSON.parse(String(seen!.init.body))).sort()).toEqual(["earlier_turns", "question"]);
    expect(JSON.parse(String(seen!.init.body)).earlier_turns).toEqual([{ role: "visitor", text: "Hi" }]);
  });

  it("r057_a_kind_the_page_does_not_know", () => {
    expect(readResult({ result: "something_new", text: "A new kind." })).toEqual({ outcome: "unknown", result: "something_new", text: "A new kind." });
  });

  it("r057_an_answer_with_an_extra_field_is_still_an_answer", () => {
    const o = readResult({ result: "answered", text: "Yes [1].", citations: [{ number: 1, title: "Brief", section: "Purpose", kind: "repository", url: "https://github.com/x" }], suggestion: null, point_to_contact: false, limit: null, resets_at: null, confidence: 0.9 });
    expect(kindOf(o!)).toBe("answered");
    expect(o).not.toHaveProperty("result.confidence");
  });
});

describe("earlier turns (R-047)", () => {
  const turn = (i: number, length = 10): Turn => ({ role: i % 2 ? "assistant" : "visitor", text: String(i).padEnd(length, "x") });

  it("r047_four_earlier_turns_in_order", () => {
    const four = [0, 1, 2, 3].map((i) => turn(i));
    expect(fitTurns(four)).toEqual(four);
  });

  it("r047_at_most_six_the_oldest_left_out", () => {
    const eight = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => turn(i));
    expect(fitTurns(eight)).toEqual(eight.slice(2));
  });

  it("r047_at_most_4000_characters_the_oldest_left_out", () => {
    const turns = [turn(0, 1500), turn(1, 1500), turn(2, 1500), turn(3, 900)];
    expect(fitTurns(turns)).toEqual(turns.slice(1));
    expect(fitTurns([turn(0, 4001)])).toEqual([]);
  });
});

describe("the fixture's copy of the fake", () => {
  it("c006_the_copy_matches_the_workspace_when_one_is_fetched", () => {
    const real = join(process.cwd(), ".workspace/main/ask-boris/ask_boris");
    if (!existsSync(real)) return; // only after a build of the real workspace
    for (const file of ["__init__.py", "fake_service.py", "request.py", "results.py"]) {
      expect(readFileSync(join(FAKE_DIR, "ask_boris", file), "utf8"), file).toBe(readFileSync(join(real, file), "utf8"));
    }
  });
});
