// T-25: the "Ask" page against the fake of the service (C-006; ask-boris
// R-046), started by playwright.config.ts on 127.0.0.1:8787. The fixture
// build points the page there and treats the test server as the site's
// origin. R-048, R-050 (S-12), R-051 to R-054, R-056, R-057, R-082.
import { expect, test, type Page } from "@playwright/test";

const SERVICE = "http://127.0.0.1:8787";

/** Every request the page makes to the service, as method and path. */
function record(page: Page): string[] {
  const seen: string[] = [];
  page.on("request", (r) => {
    if (r.url().startsWith(SERVICE) && r.method() !== "OPTIONS") seen.push(`${r.method()} ${new URL(r.url()).pathname}`);
  });
  return seen;
}

async function ask(page: Page, question: string) {
  await page.locator("#question").fill(question);
  await page.locator("[data-send]").click();
}

test.beforeEach(async ({ page }) => {
  await page.goto("/ask");
  await expect(page.locator("[data-ask]")).toHaveAttribute("data-phase", "idle");
});

const KINDS: [string, string][] = [
  ["fake: answered", "answered"],
  ["fake: does_not_know", "does_not_know"],
  ["fake: declined", "declined"],
  ["fake: limit_reached per_visitor", "limit_reached"],
  ["fake: no_capacity", "no_capacity"],
  ["fake: unavailable", "unavailable"],
  ["fake: invalid_request", "invalid_request"],
];

for (const [question, kind] of KINDS) {
  test(`r051_each_result_shown_as_what_it_is ${kind}`, async ({ page }) => {
    await ask(page, question);
    const result = page.locator("[data-exchange] [data-result]").last();
    await expect(result).toHaveAttribute("data-result", kind);
    await expect(result.locator("[data-result-text]")).not.toBeEmpty();
    if (kind !== "answered") await expect(result.getByRole("heading", { name: "Answer", exact: true })).toHaveCount(0);
  });
}

test("r052_citations_listed_and_marks_lead_to_them", async ({ page }) => {
  await ask(page, "fake: answered");
  const result = page.locator('[data-result="answered"]');
  await expect(result.locator("[data-citation]")).toHaveCount(1);
  const link = result.locator("[data-citation] a");
  await expect(link).toHaveAttribute("href", /^https:\/\/github\.com\/bok1c4\/portfolio-workspace\/blob\//);
  await expect(link).toContainText("Brief: ask-boris");
  await expect(result.locator('[data-mark="1"]')).toHaveAttribute("href", "#citation-0-1");
});

test("r053_a_suggestion_picked_fills_the_field_and_sends_nothing", async ({ page }) => {
  const seen = record(page);
  await ask(page, "fake: declined");
  await page.locator("[data-suggestion]").click();
  await expect(page.locator("#question")).toHaveValue("What is ask-boris?");
  await page.waitForTimeout(300);
  expect(seen.filter((r) => r === "POST /v1/questions")).toHaveLength(1);
});

test("r053_does_not_know_offers_the_contact_section", async ({ page }) => {
  await ask(page, "fake: does_not_know");
  await expect(page.locator('[data-result="does_not_know"] [data-contact]')).toHaveAttribute("href", "/#contact");
});

test("r054_a_reached_limit_says_until_when_in_local_time_and_utc", async ({ page }) => {
  await ask(page, "fake: limit_reached per_visitor");
  const when = page.locator("[data-resets-at]");
  await expect(when).toContainText("your time");
  await expect(when).toContainText("UTC");
});

test("r054_a_per_question_limit_gives_no_time_and_another_can_be_asked", async ({ page }) => {
  await ask(page, "fake: limit_reached per_question");
  await expect(page.locator('[data-result="limit_reached"]')).toBeVisible();
  await expect(page.locator("[data-resets-at]")).toHaveCount(0);
  await ask(page, "fake: answered");
  await expect(page.locator('[data-result="answered"]')).toBeVisible();
});

test("r056_cannot_be_reached_links_the_eval_results", async ({ page }) => {
  await page.route(`${SERVICE}/v1/questions`, (route) => route.abort());
  await ask(page, "fake: answered");
  const message = page.locator("[data-unreachable]").last();
  await expect(message).toContainText("cannot be reached right now");
  await expect(message.locator("a")).toHaveAttribute("href", "/projects/ask-boris/evals");
  await expect(page.locator("#question")).toHaveValue("fake: answered");
});

test("r057_a_kind_the_page_does_not_know_is_no_answer", async ({ page }) => {
  await page.route(`${SERVICE}/v1/questions`, (route) =>
    route.fulfill({ status: 200, contentType: "application/json", headers: { "Access-Control-Allow-Origin": "http://127.0.0.1:4173" }, body: JSON.stringify({ result: "something_new", text: "A newer kind." }) }),
  );
  await ask(page, "anything");
  await expect(page.locator('[data-result="unknown"]')).toContainText("No answer");
  await expect(page.locator('[data-result="unknown"]')).toContainText("A newer kind.");
});

test("r064_the_services_text_is_shown_as_text", async ({ page }) => {
  await page.route(`${SERVICE}/v1/questions`, (route) =>
    route.fulfill({ status: 200, contentType: "application/json", headers: { "Access-Control-Allow-Origin": "http://127.0.0.1:4173" }, body: JSON.stringify({ result: "declined", text: '<img src=x onerror="window.ran=1">', citations: [], suggestion: null, point_to_contact: false, limit: null, resets_at: null }) }),
  );
  await ask(page, "anything");
  await expect(page.locator('[data-result="declined"] [data-result-text]')).toHaveText('<img src=x onerror="window.ran=1">');
  expect(await page.evaluate(() => (window as unknown as { ran?: number }).ran)).toBeUndefined();
});

test("r048_nothing_kept_after_a_reload", async ({ page }) => {
  await ask(page, "fake: answered");
  await expect(page.locator('[data-result="answered"]')).toBeVisible();
  const stored = await page.evaluate(() => JSON.stringify({ ...localStorage }) + JSON.stringify({ ...sessionStorage }));
  expect(stored).not.toContain("fake: answered");
  expect(stored).not.toContain("sample answer");
  await page.reload();
  await expect(page.locator("[data-exchange]")).toHaveCount(0);
});

test("r050_waking_up_shows_the_seconds_and_why_then_r082_sends_the_held_question_once", async ({ page }) => {
  const seen = record(page);
  let release!: () => void;
  const gate = new Promise<void>((done) => (release = done));
  await page.route(`${SERVICE}/v1/ready`, async (route) => {
    await gate;
    await route.continue();
  });
  await page.locator("#question").fill("fake: answered");
  const status = page.locator("[data-status]");
  await expect(status).toContainText("Waking up");
  await expect(page.locator("[data-why]")).toContainText("sleeps when nobody is asking");
  await expect(page.locator("[data-seconds]")).toHaveAttribute("data-seconds", /^[1-9]/, { timeout: 3000 });
  await page.locator("[data-send]").click();
  await page.locator("[data-send]").click();
  expect(seen.filter((r) => r === "POST /v1/questions")).toHaveLength(0);
  release();
  await expect(page.locator('[data-result="answered"]')).toBeVisible();
  expect(seen).toEqual(["GET /v1/ready", "POST /v1/questions"]);
  await expect(page.locator("[data-why]")).toHaveCount(0);
});

test("r044_an_example_picked_fills_the_field_and_sends_no_question", async ({ page }) => {
  const seen = record(page);
  await page.locator("[data-example]").first().click();
  await expect(page.locator("#question")).toHaveValue("Fixture example one?");
  await expect(page.locator("[data-ask]")).toHaveAttribute("data-phase", "ready");
  // The pick wakes the service (R-049) and spends nothing (R-044).
  expect(seen).toEqual(["GET /v1/ready"]);
});

test("r044_opening_the_page_with_examples_sends_nothing", async ({ page }) => {
  const seen = record(page);
  await page.reload();
  await expect(page.locator("[data-example]")).toHaveCount(3);
  await page.waitForTimeout(500);
  expect(seen).toEqual([]);
});
