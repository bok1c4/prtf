// The only code that speaks contract C-006 (Question answering, version
// 0.6). It sends the two requests and turns whatever comes back into exactly
// one outcome: a result of one of the seven kinds, a kind the page does not
// know, or "cannot be reached" (R-045, R-056, R-057; docs/design.md, "The
// Ask page"). It keeps nothing and sends no text anywhere else.

import type { Turn } from "./turns";

/** R-056: a ready check or a question gets no response within 75 seconds. */
export const GIVE_UP_MS = 75_000;

export const KINDS = ["answered", "does_not_know", "declined", "limit_reached", "no_capacity", "unavailable", "invalid_request"] as const;
export type Kind = (typeof KINDS)[number];

export type Citation = {
  number: number;
  title: string;
  section: string | null;
  kind: "repository" | "site" | "profile" | "other_repository";
  url: string;
};

/** A result in the form of C006-9. Unknown fields are left out. */
export type Result = {
  result: Kind;
  text: string;
  citations: Citation[];
  suggestion: string | null;
  point_to_contact: boolean;
  limit: "per_visitor" | "per_question" | "daily" | null;
  resets_at: string | null;
};

export type Outcome =
  | { outcome: "result"; result: Result }
  | { outcome: "unknown"; result: string; text: string }
  | { outcome: "unreachable" };

const UNREACHABLE: Outcome = { outcome: "unreachable" };
const CITATION_KINDS = ["repository", "site", "profile", "other_repository"];
const LIMITS = ["per_visitor", "per_question", "daily"];
const RESETS_AT = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/;

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

function readCitation(v: unknown): Citation | null {
  if (!isObject(v)) return null;
  const { number, title, section, kind, url } = v;
  if (!Number.isInteger(number) || (number as number) < 1) return null;
  if (typeof title !== "string" || !(section === null || typeof section === "string")) return null;
  if (typeof kind !== "string" || !CITATION_KINDS.includes(kind)) return null;
  if (typeof url !== "string" || !url.startsWith("https://")) return null;
  return { number: number as number, title, section, kind: kind as Citation["kind"], url };
}

/**
 * A response body as the page reads it. `null` when it is not in the
 * contract's form (C006-8: no `result` and `text`), which the page shows as
 * "cannot be reached".
 */
export function readResult(body: unknown): Outcome | null {
  if (!isObject(body) || typeof body.result !== "string" || typeof body.text !== "string") return null;
  if (!(KINDS as readonly string[]).includes(body.result)) {
    // R-057: a kind the page does not know is never shown as an answer.
    return { outcome: "unknown", result: body.result, text: body.text };
  }
  const kind = body.result as Kind;
  const citations: Citation[] = [];
  if (kind === "answered") {
    if (!Array.isArray(body.citations) || body.citations.length === 0) return null;
    for (const c of body.citations) {
      const citation = readCitation(c);
      if (!citation) return null;
      citations.push(citation);
    }
  }
  const suggestion = typeof body.suggestion === "string" ? body.suggestion : null;
  const limit = typeof body.limit === "string" && LIMITS.includes(body.limit) ? (body.limit as Result["limit"]) : null;
  const resets_at = typeof body.resets_at === "string" && RESETS_AT.test(body.resets_at) ? body.resets_at : null;
  return {
    outcome: "result",
    result: { result: kind, text: body.text, citations, suggestion, point_to_contact: body.point_to_contact === true, limit, resets_at },
  };
}

type Fetch = typeof fetch;

/**
 * One request and its body, under one limit of `giveUpMs` for both (R-056).
 * `null` when the network fails or the time runs out; `body` is undefined
 * when the body is not JSON.
 */
async function exchange(fetchImpl: Fetch, url: string, init: RequestInit, giveUpMs: number): Promise<{ status: number; body: unknown } | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), giveUpMs);
  try {
    const response = await fetchImpl(url, { ...init, signal: controller.signal });
    let body: unknown;
    try {
      body = await response.json();
    } catch {
      if (controller.signal.aborted) return null;
      body = undefined;
    }
    return { status: response.status, body };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * C006-4: the ready check. True only for `200` with `{"ready": true}`;
 * anything else, or nothing within the time given, is false (R-056).
 */
export async function checkReady(base: string, fetchImpl: Fetch = fetch, giveUpMs = GIVE_UP_MS): Promise<boolean> {
  const response = await exchange(fetchImpl, `${base}/v1/ready`, { method: "GET", credentials: "omit", cache: "no-store" }, giveUpMs);
  return response !== null && response.status === 200 && isObject(response.body) && response.body.ready === true;
}

/**
 * C006-5: one question, with the earlier turns the page passes, as
 * `application/json`, without credentials and without anything that
 * identifies the visitor (R-045). The turns are sent as given; the caller
 * fits them first (lib/ask/turns).
 */
export async function askQuestion(base: string, question: string, earlierTurns: readonly Turn[], fetchImpl: Fetch = fetch, giveUpMs = GIVE_UP_MS): Promise<Outcome> {
  const response = await exchange(
    fetchImpl,
    `${base}/v1/questions`,
    {
      method: "POST",
      credentials: "omit",
      cache: "no-store",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, earlier_turns: earlierTurns.map(({ role, text }) => ({ role, text })) }),
    },
    giveUpMs,
  );
  if (!response) return UNREACHABLE;
  return readResult(response.body) ?? UNREACHABLE;
}
