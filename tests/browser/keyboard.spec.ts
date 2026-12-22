// R-062: every function of the new pages is usable with the keyboard alone,
// and the shortcuts of S-20 work in the visitor's language.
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
  await tabTo(page, /^See how it was tackled: Run multiple services from one setup$/);
  await page.keyboard.press("Enter");
  await tabTo(page, /^Open case study: platform$/);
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
});

test("r062_shortcuts_keep_the_visitors_language", async ({ page }) => {
  await ready(page, "/sr");
  await page.keyboard.press("g");
  await page.keyboard.press("b");
  await expect(page).toHaveURL(/\/sr\/blog$/);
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

test("r062_the_top_bar_reaches_the_blog", async ({ page }) => {
  await page.goto("/");
  await tabTo(page, /^Blog$/);
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/blog$/);
});

test("r083_the_language_switch_works_with_the_keyboard", async ({ page }) => {
  await ready(page, "/");
  await tabTo(page, /^Srpski$/);
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/sr$/);
  await expect(page.getByText("Osnivač studija i konsultant za razvoj softvera", { exact: true })).toBeVisible();
});

test("r083_the_language_switch_keeps_the_article_and_cv", async ({ page }) => {
  await page.goto("/sr");
  await page.getByRole("link", { name: "Čitajte blog" }).click();
  await page.getByRole("link", { name: /Gde AI stvarno štedi vreme/ }).click();
  const english = page.getByRole("link", { name: "English", exact: true });
  await expect(english).toHaveAttribute("href", "/blog/ai-u-svakodnevnom-radu");
  await english.click();
  await expect(page.getByRole("heading", { name: "Where does AI really save time?" })).toBeVisible();

  await page.goto("/resume/backend");
  const serbian = page.getByRole("link", { name: "Srpski", exact: true });
  await expect(serbian).toHaveAttribute("href", "/sr/resume/backend");
  await serbian.click();
  await expect(page.getByRole("heading", { name: "Iskustvo" })).toBeVisible();
  await expect(page.locator("[data-cv-download]")).toHaveAttribute("href", "/Boris_Nikolic_CV_Backend_SR.pdf");
});
