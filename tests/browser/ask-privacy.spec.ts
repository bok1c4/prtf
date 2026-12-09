// T-27: the "Ask" page's privacy and timing, in a browser, against the fake
// of the service (C-006; ask-boris R-046). Requests are recorded; the clock
// is controlled for 75 seconds and 10 minutes. R-049, R-055, R-056, R-062,
// R-065, R-067.
import { expect, test, type Page, type Request } from "@playwright/test";
import { PAGE_KINDS } from "../support/page-kinds";

const SITE = "http://127.0.0.1:4173";
const SERVICE = "http://127.0.0.1:8787";
const TEN_MINUTES = 10 * 60 * 1000;

function record(page: Page): Request[] {
  const seen: Request[] = [];
  page.on("request", (r) => seen.push(r));
  return seen;
}
const toService = (seen: Request[]) => seen.filter((r) => r.url().startsWith(SERVICE) && r.method() !== "OPTIONS").map((r) => `${r.method()} ${new URL(r.url()).pathname}`);

async function ask(page: Page, question: string) {
  await page.locator("#question").fill(question);
  await page.locator("[data-send]").click();
}

test.describe("nothing on the page's own initiative (R-049, R-055)", () => {
  test("r049_a_page_left_open_for_10_minutes_sends_nothing", async ({ page }) => {
    await page.clock.install();
    const seen = record(page);
    await page.goto("/ask");
    await expect(page.locator("[data-ask]")).toHaveAttribute("data-phase", "idle");
    await page.clock.runFor(TEN_MINUTES);
    expect(toService(seen)).toEqual([]);
  });

  for (const question of ["fake: no_capacity", "fake: unavailable", "fake: limit_reached daily"]) {
    test(`r055_after_${question.slice(6).replace(/ /g, "_")}_nothing_more_in_10_minutes`, async ({ page }) => {
      await page.clock.install();
      const seen = record(page);
      await page.goto("/ask");
      await ask(page, question);
      await expect(page.locator("[data-exchange] [data-result]")).toBeVisible();
      const before = toService(seen);
      expect(before).toEqual(["GET /v1/ready", "POST /v1/questions"]);
      await page.clock.runFor(TEN_MINUTES);
      expect(toService(seen)).toEqual(before);
    });
  }
});

test.describe("no answer within 75 seconds (R-056)", () => {
  test("r056_a_ready_check_unanswered_for_75_seconds_is_cannot_be_reached", async ({ page }) => {
    await page.clock.install();
    await page.route(`${SERVICE}/v1/ready`, () => new Promise(() => {})); // never answers
    await page.goto("/ask");
    await page.locator("#question").fill("fake: answered");
    await expect(page.locator("[data-status]")).toContainText("Waking up");
    await page.clock.runFor(74_000);
    await expect(page.locator("[data-unreachable]")).toHaveCount(0);
    await page.clock.runFor(2_000);
    await expect(page.locator("[data-unreachable]")).toBeVisible();
  });

  test("r056_a_question_unanswered_for_75_seconds_is_cannot_be_reached_and_not_resent", async ({ page }) => {
    await page.clock.install();
    const seen = record(page);
    await page.route(`${SERVICE}/v1/questions`, () => new Promise(() => {}));
    await page.goto("/ask");
    await ask(page, "fake: answered");
    await expect(page.locator("[data-status]")).toContainText("Working");
    await page.clock.runFor(76_000);
    await expect(page.locator("[data-unreachable]")).toBeVisible();
    await page.clock.runFor(TEN_MINUTES);
    expect(toService(seen).filter((r) => r === "POST /v1/questions")).toHaveLength(1);
  });
});

test("r065_question_and_answer_text_go_only_to_the_service", async ({ page }) => {
  const MARKER = "zebra-marker-4417";
  const seen = record(page);
  // The fake's answer, with the marker in its text, as an answer that repeats the question would.
  await page.route(`${SERVICE}/v1/questions`, async (route) => {
    const response = await route.fetch();
    const body = await response.json();
    await route.fulfill({ response, json: { ...body, text: `${MARKER} ${body.text}` } });
  });
  await page.goto("/ask");
  await ask(page, `What is ${MARKER}?`);
  await expect(page.locator('[data-result="answered"]')).toContainText(MARKER);
  // A follow-up carries it again as a turn, still only to the service.
  await ask(page, "And then?");
  await expect(page.locator("[data-exchange]")).toHaveCount(2);
  const carrying = seen.filter((r) => r.url().includes(MARKER) || (r.postData() ?? "").includes(MARKER));
  expect(carrying.map((r) => `${r.method()} ${r.url()}`)).toEqual([`POST ${SERVICE}/v1/questions`, `POST ${SERVICE}/v1/questions`]);
  expect(page.url()).not.toContain(MARKER);
});

test.describe("requests only where the privacy note says (R-067)", () => {
  // The site itself, the hosting's page-view counter (served from the site's
  // own address in a production build), and, on the "Ask" page, the service.
  for (const [kind, address] of Object.entries({ ...PAGE_KINDS, "ask, after a question": "/ask" })) {
    test(`r067_requests_go_only_to_the_site_and_the_service ${kind}`, async ({ page }) => {
      const seen = record(page);
      await page.goto(address);
      await page.waitForLoadState("networkidle");
      if (kind === "ask, after a question") {
        await ask(page, "fake: answered");
        await expect(page.locator('[data-result="answered"]')).toBeVisible();
      }
      const allowed = address === "/ask" ? [SITE, SERVICE] : [SITE];
      const elsewhere = seen.map((r) => r.url()).filter((url) => !url.startsWith("data:") && !allowed.some((origin) => url.startsWith(origin + "/")));
      expect(elsewhere).toEqual([]);
    });
  }
});

test.describe("keys only (R-062)", () => {
  test("r062_pick_an_example_ask_and_open_a_citation_with_keys_only", async ({ page, context }) => {
    await page.goto("/ask");
    await page.locator("[data-example]").first().focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("#question")).toHaveValue("Fixture example one?");
    await expect(page.locator("#question")).toBeFocused();
    await page.keyboard.press("Control+A");
    await page.keyboard.type("fake: answered");
    await page.keyboard.press("Enter");
    const citation = page.locator('[data-result="answered"] [data-citation] a');
    await expect(citation).toBeVisible();
    await citation.focus();
    const opened = context.waitForEvent("page");
    await page.keyboard.press("Enter");
    expect((await opened).url()).toMatch(/^https:\/\/github\.com\/bok1c4\/portfolio-workspace\/blob\//);
  });

  test("r062_shortcuts_are_not_triggered_while_typing_a_question", async ({ page }) => {
    await page.goto("/ask");
    await page.locator("#question").focus();
    await page.keyboard.type("g p ?");
    await expect(page).toHaveURL(/\/ask$/);
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(page.locator("#question")).toHaveValue("g p ?");
  });
});

test("s15_the_home_page_with_its_ask_line_sends_nothing_to_the_service", async ({ page }) => {
  await page.clock.install();
  const seen = record(page);
  await page.goto("/");
  await expect(page.locator("[data-ask-line]")).toBeVisible();
  await page.clock.runFor(TEN_MINUTES);
  expect(toService(seen)).toEqual([]);
});
