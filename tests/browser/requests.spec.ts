import { expect, test } from "@playwright/test";
import { PAGE_KINDS } from "../support/page-kinds";

test.describe("requests only where the privacy note says (R-067)", () => {
  for (const [kind, address] of Object.entries(PAGE_KINDS)) {
    test(`r067_requests_stay_on_the_portfolio_origin ${kind}`, async ({ page, baseURL }) => {
      const requested: string[] = [];
      page.on("request", (request) => requested.push(request.url()));
      await page.goto(address);
      await page.waitForLoadState("networkidle");
      const origin = new URL(baseURL!).origin;
      expect(requested.filter((url) => !url.startsWith("data:") && new URL(url).origin !== origin)).toEqual([]);
    });
  }
});
