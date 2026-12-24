// R-087 (S-23), R-019 and R-084: the entrances and the system diagrams of the
// blog. Motion is an extra: an article reads in full without scripts and for
// a visitor who asked for less motion, and with motion on, what starts hidden
// below the first screen appears when it is scrolled to.
import { expect, test } from "@playwright/test";

const ARTICLE = "/sr/blog/od-koda-do-produkcije";
const lastSection = ".journal-body > section:last-of-type";

test.describe("with less motion asked for", () => {
  test.use({ contextOptions: { reducedMotion: "reduce" } });

  test("r087_less_motion_hides_nothing", async ({ page }) => {
    await page.goto(ARTICLE);
    await page.waitForLoadState("networkidle");
    await expect(page.locator(".rv")).toHaveCount(0);
    await expect(page.locator(lastSection)).toHaveCSS("opacity", "1");
  });
});

test.describe("with motion", () => {

  test("r087_a_section_below_the_first_screen_appears_when_scrolled_to", async ({ page }) => {
    await page.goto(ARTICLE);
    await page.waitForLoadState("networkidle");
    const section = page.locator(lastSection);
    await expect(section).toHaveClass(/\brv\b/);
    await expect(section).toHaveCSS("opacity", "0");
    await section.scrollIntoViewIfNeeded();
    await expect(section).toHaveClass(/\bin\b/);
    await expect(section).toHaveCSS("opacity", "1");
  });

  test("r084_the_contents_mark_the_section_being_read", async ({ page }) => {
    await page.goto(`${ARTICLE}#kako-menjamo-bazu-dok-ljudi-rade`);
    await expect(page.locator('.article-toc a[aria-current="true"]')).toHaveText("Kako menjamo bazu dok ljudi rade?");
  });

  test.describe("without scripts", () => {
    test.use({ javaScriptEnabled: false });

    test("r019_r087_an_article_reads_in_full_without_scripts", async ({ page }) => {
      await page.goto(ARTICLE);
      await expect(page.locator(".rv")).toHaveCount(0);
      await expect(page.locator(lastSection)).toHaveCSS("opacity", "1");
      await expect(page.locator(".sysd").first().locator("ol > li")).toHaveCount(7);
    });
  });
});

test("r084_a_system_diagram_says_in_text_what_it_draws", async ({ page }) => {
  await page.goto(ARTICLE);
  const diagrams = page.locator(".sysd");
  await expect(diagrams).toHaveCount(3);
  for (const diagram of await diagrams.all()) {
    await expect(diagram.getByRole("img")).toHaveAccessibleName(/.{60,}/);
    // Every numbered box has its step under the drawing.
    const numbered = await diagram.locator("svg circle").count();
    expect(await diagram.locator("ol > li").count()).toBeGreaterThanOrEqual(numbered);
  }
});
