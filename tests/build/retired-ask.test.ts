// S-20: the "Ask" page is withdrawn; /ask forwards and is in no sitemap.
import { describe, expect, it } from "vitest";
import { sitemapAddresses } from "@/app/sitemap";
import { page } from "../support/built-page";
import { studioHome } from "@/data/site";

describe("the retired Ask demo", () => {
  it("s20_ask_forwards_without_a_form", async () => {
    const { html } = await page("/ask");
    expect(html).toContain('http-equiv="refresh"');
    expect(html).toContain(`content="0;url=${studioHome("en") ?? "/"}"`);
    expect(html).not.toContain("/projects/ask-boris");
    expect(html).not.toContain("data-send");
    expect(sitemapAddresses()).not.toContain("/ask");
  });

  it("r077_ask_boris_page_stays_without_a_demo_link", async () => {
    const { html, status } = await page("/projects/ask-boris");
    expect(status).toBe(200);
    expect(html).not.toContain("data-demo-link");
  });
});
