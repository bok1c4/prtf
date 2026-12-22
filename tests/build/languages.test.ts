// R-083: pages in English and Serbian, each naming the other, and the Serbian
// ones declared as such without scripts (scripts/serbian-lang.mjs).
import { readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { OUT, page } from "../support/built-page";

const serbian = ["/sr", ...readdirSync(join(OUT, "sr"), { recursive: true }).map(String).filter((name) => name.endsWith(".html")).map((name) => `/sr/${name.replace(/\\/g, "/").replace(/\.html$/, "")}`)];
const alternate = (html: string, language: string) => html.match(new RegExp(`<link rel="alternate" hrefLang="${language}" href="([^"]+)"`, "i"))?.[1]?.replace("https://bok1c4.com", "") || "/";

describe("two languages (R-083)", () => {
  it("r083_every_serbian_page_declares_its_language", async () => {
    expect(serbian.length).toBeGreaterThan(20);
    for (const address of serbian) expect((await page(address)).html, address).toMatch(/<html lang="sr-Latn"/);
    expect((await page("/")).html).toMatch(/<html lang="en"/);
  });

  it("r083_each_page_names_the_other_language", async () => {
    let pairs = 0;
    for (const address of serbian) {
      const { html } = await page(address);
      if (!/hrefLang="en"[^>]*href="https:/i.test(html)) continue;
      const english = alternate(html, "en");
      const other = await page(english);
      expect(other.status, english).toBe(200);
      expect(alternate(other.html, "sr-Latn"), english).toBe(address);
      pairs += 1;
    }
    expect(pairs).toBeGreaterThan(20);
  });
});
