// R-012: Mermaid blocks are drawn in the browser; one that cannot be drawn
// stays as text and the page still works. R-019: without scripts the text
// is there. Built from the fixture workspace.
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PAGE = "/projects/ask-boris/docs/docs/markdown-cases";

test("r012_mermaid_block_is_drawn", async ({ page }) => {
  await page.goto(PAGE);
  const drawn = page.locator('[data-diagram="drawn"]');
  await expect(drawn).toHaveCount(1);
  await expect(drawn.locator("svg")).toBeVisible();
  await expect(drawn.getByText("Diagram source")).toBeVisible();
});

test("r012_block_that_cannot_be_drawn_stays_as_text", async ({ page }) => {
  await page.goto(PAGE);
  const left = page.locator('pre[data-diagram="not-drawn"]');
  await expect(left).toHaveCount(1);
  await expect(left).toContainText("this is not a diagram");
  await expect(page.locator("#ddiagram-1")).toHaveCount(0);
});

test.describe("without scripts", () => {
  test.use({ javaScriptEnabled: false });
  test("r019_diagram_source_is_shown_as_text", async ({ page }) => {
    await page.goto(PAGE);
    await expect(page.locator("code.language-mermaid").first()).toContainText("flowchart LR");
    await expect(page.locator("[data-diagram]")).toHaveCount(0);
  });
});

test("r012_drawing_library_is_loaded_only_where_a_diagram_is", async ({ page }) => {
  const scriptsOf = async (address: string) => {
    const urls = new Set<string>();
    const listener = (request: { resourceType(): string; url(): string }) => {
      if (request.resourceType() === "script") urls.add(request.url());
    };
    page.on("request", listener);
    await page.goto(address);
    await page.waitForLoadState("networkidle");
    page.off("request", listener);
    return urls;
  };
  const plain = await scriptsOf("/projects/ask-boris/docs/brief");
  const withDiagram = await scriptsOf(PAGE);
  await expect(page.locator('[data-diagram="drawn"]')).toHaveCount(1);
  // The diagram page needs scripts the plain page never loaded: the library.
  expect([...withDiagram].filter((url) => !plain.has(url)).length).toBeGreaterThan(0);
  // Every script comes from the site itself (R-067).
  for (const url of [...plain, ...withDiagram]) expect(new URL(url).host).toBe("127.0.0.1:4173");
});

// R-080 (S-6): a drawn diagram opens on click, or Enter, in a full-window
// view where it can be zoomed and dragged; Escape closes it.
const AXE_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"];
const opener = (page: import("@playwright/test").Page) => page.locator('figure[data-diagram="drawn"] button.diagram-open').first();
const viewer = (page: import("@playwright/test").Page) => page.locator("dialog.diagram-dialog");
const state = async (page: import("@playwright/test").Page) =>
  page.locator(".diagram-layer").evaluate((el) => ({ scale: Number(el.getAttribute("data-scale")), x: Number(el.getAttribute("data-x")), y: Number(el.getAttribute("data-y")) }));

test("r080_click_opens_the_diagram_full_window", async ({ page }) => {
  await page.goto(PAGE);
  await opener(page).click();
  await expect(viewer(page)).toBeVisible();
  await expect(viewer(page).locator("svg")).toBeVisible();
  const box = await viewer(page).boundingBox();
  const size = page.viewportSize();
  expect(box?.width).toBeGreaterThanOrEqual((size?.width ?? 0) - 2);
  expect(box?.height).toBeGreaterThanOrEqual((size?.height ?? 0) - 2);
});

test("r080_zoom_buttons_and_wheel_change_the_scale", async ({ page }) => {
  await page.goto(PAGE);
  await opener(page).click();
  const fitted = (await state(page)).scale;
  await viewer(page).getByRole("button", { name: "Zoom in" }).click();
  expect((await state(page)).scale).toBeGreaterThan(fitted);
  await viewer(page).getByRole("button", { name: "Zoom out" }).click();
  await viewer(page).getByRole("button", { name: "Zoom out" }).click();
  expect((await state(page)).scale).toBeLessThan(fitted);
  await viewer(page).getByRole("button", { name: "Fit" }).click();
  expect((await state(page)).scale).toBeCloseTo(fitted, 5);
  const stage = await page.locator(".diagram-stage").boundingBox();
  await page.mouse.move((stage?.x ?? 0) + 100, (stage?.y ?? 0) + 100);
  await page.mouse.wheel(0, -300);
  await expect.poll(async () => (await state(page)).scale).toBeGreaterThan(fitted);
});

test("r080_drag_moves_the_diagram", async ({ page }) => {
  await page.goto(PAGE);
  await opener(page).click();
  const before = await state(page);
  const stage = await page.locator(".diagram-stage").boundingBox();
  const x = (stage?.x ?? 0) + 150;
  const y = (stage?.y ?? 0) + 150;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + 80, y + 40, { steps: 5 });
  await page.mouse.up();
  const after = await state(page);
  expect(after.x - before.x).toBeCloseTo(80, 0);
  expect(after.y - before.y).toBeCloseTo(40, 0);
});

test("r080_keyboard_opens_and_escape_closes", async ({ page }) => {
  await page.goto(PAGE);
  await opener(page).focus();
  await page.keyboard.press("Enter");
  await expect(viewer(page)).toBeVisible();
  const fitted = (await state(page)).scale;
  await page.keyboard.press("+");
  expect((await state(page)).scale).toBeGreaterThan(fitted);
  await page.keyboard.press("Escape");
  await expect(viewer(page)).toBeHidden();
  await expect(page.locator('figure[data-diagram="drawn"] svg').first()).toBeVisible();
  await expect(opener(page)).toBeFocused();
});

test("r080_open_view_has_no_accessibility_fault", async ({ page }) => {
  await page.goto(PAGE);
  await opener(page).click();
  await expect(viewer(page)).toBeVisible();
  const results = await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze();
  expect(results.violations.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
});

test.describe("on a phone", () => {
  test.use({ viewport: { width: 360, height: 740 } });
  test("r080_opens_fitted_to_the_screen", async ({ page }) => {
    await page.goto(PAGE);
    await opener(page).click();
    const svg = await viewer(page).locator("svg").boundingBox();
    expect(svg?.x).toBeGreaterThanOrEqual(0);
    expect((svg?.x ?? 0) + (svg?.width ?? 0)).toBeLessThanOrEqual(360);
  });
});
