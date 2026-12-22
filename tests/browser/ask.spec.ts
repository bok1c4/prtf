import { expect, test } from "@playwright/test";

test("the old Ask address redirects without opening the archived project", async ({ page, baseURL }) => {
  const studioURL = process.env.NEXT_PUBLIC_KIBNET_URL;
  const target = studioURL ? new URL("/en/", studioURL) : new URL("/", baseURL);
  if (studioURL) await page.route(target.href, (route) => route.fulfill({ body: "Studio" }));
  await page.goto("/ask");
  await expect(page).toHaveURL(target.href);
  await expect(page.getByRole("textbox", { name: /question/i })).toHaveCount(0);
});

test("the portfolio and blog have no public Ask launcher", async ({ page }) => {
  for (const route of ["/", "/sr", "/blog", "/blog/ai-u-svakodnevnom-radu"]) {
    await page.goto(route);
    await expect(page.locator('a[href="/ask"]')).toHaveCount(0);
  }
});
