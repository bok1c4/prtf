// The "Ask" page is withdrawn (S-20): its address forwards and takes no question.
import { expect, test } from "@playwright/test";

test("s20_the_old_ask_address_forwards", async ({ page, baseURL }) => {
  const studioURL = process.env.NEXT_PUBLIC_KIBNET_URL;
  const target = studioURL ? new URL("/en/", studioURL) : new URL("/", baseURL);
  if (studioURL) await page.route(target.href, (route) => route.fulfill({ body: "Studio" }));
  await page.goto("/ask");
  await expect(page).toHaveURL(target.href);
  await expect(page.getByRole("textbox", { name: /question/i })).toHaveCount(0);
});

test("s20_no_page_offers_the_ask_page", async ({ page }) => {
  for (const route of ["/", "/sr", "/blog", "/blog/ai-u-svakodnevnom-radu"]) {
    await page.goto(route);
    await expect(page.locator('a[href="/ask"]')).toHaveCount(0);
  }
});
