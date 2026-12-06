// R-012: Mermaid blocks are drawn in the browser; one that cannot be drawn
// stays as text and the page still works. R-019: without scripts the text
// is there. Built from the fixture workspace.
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
