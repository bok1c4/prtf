// R-062: every function of the new pages is usable with the keyboard alone,
// and the existing shortcuts keep working. The "Ask" page joins this test
// with slice 3.
import { expect, test, type Page } from "@playwright/test";

/** Shortcuts work once the page's scripts have loaded, as for a visitor. */
async function ready(page: Page, address: string) {
  await page.goto(address);
  await page.waitForLoadState("networkidle");
}

async function tabTo(page: Page, name: RegExp, limit = 80) {
  for (let i = 0; i < limit; i++) {
    await page.keyboard.press("Tab");
    const focused = await page.evaluate(() => document.activeElement?.textContent?.trim() ?? "");
    if (name.test(focused)) return;
  }
  throw new Error(`no focusable element named ${name}`);
}

test("r062_from_the_projects_list_to_a_document_by_keys", async ({ page }) => {
  await page.goto("/projects");
  await tabTo(page, /^platform$/);
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/projects\/platform$/);
  await tabTo(page, /^All \d+ documents/);
  await page.keyboard.press("Enter");
  await tabTo(page, /^Brief: platform$/);
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/projects\/platform\/docs\/brief$/);
  await expect(page.locator("article.doc")).toContainText("Fixture brief of platform.");
});

test("r062_new_shortcuts_open_the_new_pages", async ({ page }) => {
  await ready(page, "/");
  await page.keyboard.press("g");
  await page.keyboard.press("p");
  await expect(page).toHaveURL(/\/projects$/);
  await page.waitForLoadState("networkidle");
  await page.keyboard.press("g");
  await page.keyboard.press("y");
  await expect(page).toHaveURL(/\/system$/);
});

test("r062_existing_shortcuts_still_work", async ({ page }) => {
  await ready(page, "/projects");
  await page.keyboard.press("g");
  await page.keyboard.press("r");
  await expect(page).toHaveURL(/\/resume$/);
  await page.waitForLoadState("networkidle");
  await page.keyboard.press("?");
  await expect(page.getByRole("dialog")).toBeVisible();
});

test("r062_top_bar_tabs_reach_the_new_pages", async ({ page }) => {
  await page.goto("/");
  await tabTo(page, /^\d:projects$/);
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/projects$/);
});

test("r016_slice_3_the_ask_page_by_chord_and_by_tab", async ({ page }) => {
  await ready(page, "/");
  await page.keyboard.press("g");
  await page.keyboard.press("a");
  await expect(page).toHaveURL(/\/ask$/);
  await page.goto("/");
  await tabTo(page, /^\d:ask$/);
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/ask$/);
});
