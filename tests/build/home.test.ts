// R-002, R-003, R-070, R-084 and R-085, as S-20 gives them.
import { readFile } from "node:fs/promises";
import { describe, expect, it } from "vitest";
import { journal } from "@/data/journal";
import { englishJournal } from "@/data/journal-en";
import { studioHome } from "@/data/site";
import { work } from "@/data/work";
import { page } from "../support/built-page";

describe("portfolio and journal", () => {
  it.each([["/", "Founder & Software Engineering Consultant"], ["/sr", "Osnivač studija i konsultant za razvoj softvera"]])(
    "r002_r085_home_has_the_role_the_links_and_the_studio_state %s",
    async (address, role) => {
      const { html, text } = await page(address);
      const main = html.match(/<main[\s\S]*<\/main>/)?.[0] ?? "";
      expect(main).toContain('id="home-title"');
      expect(text).toContain(role);
      expect((await page(address === "/sr" ? "/sr/resume" : "/resume")).html).toMatch(new RegExp(`data-headline[^>]*>${role.replace("&", "&amp;")}<`));
      for (const href of ["https://github.com/bok1c4", "https://www.linkedin.com/in/", "mailto:"]) expect(main).toContain(`href="${href}`);
      const studio = studioHome(address === "/sr" ? "sr" : "en");
      if (studio) expect(main).toContain(`href="${studio}"`);
      else {
        expect(main).toMatch(/<div class="profile-soon">/);
        expect(main).toContain(address === "/sr" ? "Uskoro" : "Coming soon");
        expect(main).not.toMatch(/asistent na sajtu studija|assistant on the studio site/);
      }
      for (const href of address === "/sr" ? ["/sr/blog", "/sr/resume"] : ["/blog", "/resume"]) {
        expect(main).toContain(`href="${href}"`);
      }
      expect(main).not.toContain('href="/ask"');
      expect(main).not.toMatch(/ask[- ]boris/i);
    },
  );

  it("r003_r070_projects_lists_each_project_once_in_five_groups", async () => {
    const { html } = await page("/projects");
    const cards = [...html.matchAll(/data-card="([^"]+)"/g)].map((match) => match[1]);
    const expected = work.flatMap((category) => category.entries.map((entry) =>
      entry.kind === "workspace" ? entry.project : entry.name));
    expect(cards).toEqual(expected);
    expect(new Set(cards).size).toBe(cards.length);
    expect(html.match(/data-why[= >]/g)).toHaveLength(expected.length);
    expect(html.match(/data-outcome[= >]/g)).toHaveLength(expected.length);
    expect(html).not.toContain('href="/projects/portfolio-workspace"');
    expect(cards).not.toContain("Portfolio Workspace");
    expect(cards).not.toContain("ask-boris");
    expect([...html.matchAll(/data-category="([^"]+)"/g)].map((match) => match[1])).toEqual(["business-applications", "scripting-data", "ai-automation", "infrastructure-security", "web-experiences"]);
    for (const address of ["/projects", "/sr/projects"]) {
      expect((await page(address)).html).toMatch(/data-retired="ask-boris"[\s\S]*?href="\/projects\/ask-boris"/);
    }
    for (const project of ["platform", "evals", "site", "odoo-copilot", "doc-intake", "incident-agent"]) {
      expect(cards).toContain(project);
    }
  });

  it("r084_each_article_is_exported_linked_and_in_the_sitemap", async () => {
    const blog = await page("/sr/blog");
    const sitemap = await readFile("out/sitemap.xml", "utf8");
    const feed = JSON.parse(await readFile("out/blog/knowledge.json", "utf8"));
    expect(feed.language).toBe("sr-Latn");
    expect(feed.documents).toHaveLength(journal.length);
    for (const article of journal) {
      const address = `/sr/blog/${article.slug}`;
      const built = await page(address);
      expect(built.text).toContain(article.title);
      expect(built.html).toContain("BlogPosting");
      expect(blog.html).toContain(`href="${address}"`);
      expect(sitemap).toContain(`https://bok1c4.com${address}`);
      expect(feed.documents).toContainEqual(expect.objectContaining({
        id: `boris-blog:${article.slug}`,
        url: `https://bok1c4.com${address}`,
        sections: article.sections,
      }));
    }
    expect(blog.html).not.toContain('href="/ask"');
    expect(blog.html).not.toContain('id="skica-projekta"');
  });

  it("r084_both_versions_have_the_same_sections_and_sources", async () => {
    expect(englishJournal.map(({ slug }) => slug)).toEqual(journal.map(({ slug }) => slug));
    for (const [i, article] of journal.entries()) {
      const english = englishJournal[i];
      expect(english.sections.length, article.slug).toBe(article.sections.length);
      expect(english.sources?.map(({ url }) => url), article.slug).toEqual(article.sources?.map(({ url }) => url));
      for (const source of english.sources ?? []) expect(source.label, article.slug).toBeTruthy();
      expect((await page(`/blog/${article.slug}`)).html, article.slug).toContain("BlogPosting");
    }
  });
});
