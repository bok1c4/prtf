import { describe, expect, it } from "vitest";
import { sitemapAddresses } from "@/app/sitemap";
import { page } from "../support/built-page";
import { studioHome } from "@/data/site";

describe("the retired Ask demo", () => {
  it("points the old address at the studio site or the portfolio without a public form", async () => {
    const { html } = await page("/ask");
    expect(html).toContain('http-equiv="refresh"');
    expect(html).toContain(`content="0;url=${studioHome("en") ?? "/"}"`);
    expect(html).not.toContain("/projects/ask-boris");
    expect(html).not.toContain("data-send");
    expect(sitemapAddresses()).not.toContain("/ask");
  });

  it("keeps the project page without a live demo link", async () => {
    const { html, status } = await page("/projects/ask-boris");
    expect(status).toBe(200);
    expect(html).not.toContain("data-demo-link");
  });
});
