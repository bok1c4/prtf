import { existsSync } from "node:fs";
import { join } from "node:path";
// R-003 to R-011, R-015 and R-019, checked on the site built from the
// fixture workspace: `WORKSPACE_DIR=tests/fixtures/workspace REPOS_DIR=tests/fixtures/repos npm run build`.
import { describe, expect, it } from "vitest";
import { journal } from "@/data/journal";
import { page } from "../support/built-page";

const PROJECTS = ["platform", "evals", "site", "ask-boris", "odoo-copilot", "doc-intake", "incident-agent"];

describe("projects list", () => {
  it("r003_lists_the_seven_projects_with_links", async () => {
    const { status, html } = await page("/projects");
    expect(status).toBe(200);
    for (const p of PROJECTS.filter((project) => project !== "ask-boris")) {
      expect(html).toContain(`href="/projects/${p}"`);
      expect(html).toContain(`data-card="${p}"`);
    }
    expect(html).toContain('href="/projects/ask-boris"');
  });

  it("r003_each_entry_has_its_phase_and_purpose", async () => {
    const { html, text } = await page("/projects");
    expect(text).toContain("Catch changes in assistant behavior");
    expect(text).toContain("phase: Spec");
    expect(text).toContain("Fixture project evals, made up for the tests.");
    expect(text).not.toContain("It has a second sentence.");
    expect(html.match(/data-card="incident-agent"[\s\S]*?<\/li>/)?.[0]).toContain("Purpose could not be read.");
  });
});

describe("a page for every project", () => {
  it.each(PROJECTS)("r004_page_exists_for %s", async (p) => {
    const { status, text } = await page(`/projects/${p}`);
    expect(status).toBe(200);
    expect(text).toContain(p);
  });

  it("r005_phase_shown_is_the_phase_recorded", async () => {
    expect((await page("/projects/evals")).text).toContain("Phase: Spec");
    expect((await page("/projects/site")).text).toContain("Phase: Design");
  });

  it("r006_gate_table_rows_as_written", async () => {
    const { html, text } = await page("/projects/platform");
    expect(html).toContain("data-gates");
    expect(text).toContain("Brief Approved 2026-12-04");
    expect(text).toContain("Live deployment None");
  });

  it("r007_unreadable_phase_is_said_with_a_link", async () => {
    const { html, text } = await page("/projects/ask-boris");
    expect(text).toContain("The status could not be read.");
    expect(text).not.toContain("Phase:");
    expect(html).toContain('href="/projects/ask-boris/docs/status"');
  });

  it("r007_unreadable_gate_table_is_said", async () => {
    const { html, text } = await page("/projects/odoo-copilot");
    expect(text).toContain("Phase: Brief");
    expect(text).toContain("The gate table could not be read.");
    expect(html).not.toContain("data-gates>");
  });

  it("r007_missing_status_file_links_to_github", async () => {
    const { html, text } = await page("/projects/incident-agent");
    expect(text).toContain("The status could not be read.");
    expect(html).toContain("/blob/fixture/incident-agent/STATUS.md");
  });

  // Projects with no list under tests/fixtures/results; those with one are
  // in eval-history.test.ts (R-028).
  it.each(PROJECTS.filter((p) => !existsSync(join(process.cwd(), "tests/fixtures/results", p, "index.json"))))("r008_no_eval_or_demo_part_without_one %s", async (p) => {
    const { html } = await page(`/projects/${p}`);
    expect(html).not.toContain("data-eval-link");
    expect(html).not.toContain("data-demo-link");
  });
});

describe("documents as pages", () => {
  it("r009_project_page_links_each_document", async () => {
    const { html } = await page("/projects/ask-boris");
    for (const address of ["/projects/ask-boris/docs/brief", "/projects/ask-boris/docs/docs/design", "/projects/ask-boris/docs/docs/adr/0001-example", "/projects/ask-boris/docs/contracts/c-006-example"]) {
      expect(html).toContain(`href="${address}"`);
    }
  });

  it("r009_no_design_link_when_there_is_no_design", async () => {
    expect((await page("/projects/evals")).html).not.toContain("/docs/docs/design");
  });

  it("r009_no_page_for_claude_md", async () => {
    expect((await page("/projects/ask-boris/docs/claude")).status).toBe(404);
  });

  it("r010_document_page_shows_the_whole_file", async () => {
    const { status, text } = await page("/projects/ask-boris/docs/docs/markdown-cases");
    expect(status).toBe(200);
    for (const piece of ["Every kind of content", "cell b2", "nested item", 'fmt.Println("line two of the code")', '<script>alert("raw html")</script>']) {
      expect(text).toContain(piece);
    }
  });

  it("r011_document_page_names_the_commit_and_links_to_github", async () => {
    const { html, text } = await page("/projects/ask-boris/docs/brief");
    expect(text).toContain("ask-boris/BRIEF.md at commit fixture");
    expect(html).toContain('href="https://github.com/bok1c4/portfolio-workspace/blob/fixture/ask-boris/BRIEF.md"');
  });

  it("r015_the_system_article_explains_and_links_every_part", async () => {
    for (const prefix of ["", "/sr"]) {
      const article = `${prefix}/blog/kako-projekti-rade-zajedno`;
      const old = await page(`${prefix}/system`);
      expect(old.status).toBe(200);
      expect(old.html).toContain(`content="0;url=${article}"`);
      expect((await page(`${prefix}/projects`)).html).toContain(`href="${article}"`);
      const { html } = await page(article);
      expect(html.match(/<h2[^>]*>([^<]+)</)?.[1]).toBe(prefix ? "Šta je ovo?" : "What is this?");
      for (const p of PROJECTS) expect(html).toContain(`href="${p === "ask-boris" ? "" : prefix}/projects/${p}"`);
    }
    for (const name of ["architecture", "decisions", "contracts", "conventions", "open_questions", "readme"]) {
      expect((await page(`/system/docs/${name}`)).status).toBe(200);
    }
  });

  it("r070_the_retired_project_says_why_it_was_retired", async () => {
    for (const prefix of ["", "/sr"]) {
      const article = `${prefix}/blog/besplatan-ai-pretplata-ili-api`;
      expect((await page(`${prefix}/blog/ask-boris-eksperiment`)).html).toContain(`content="0;url=${article}"`);
      expect((await page(`${prefix}/blog`)).text).not.toMatch(/ask[- ]boris/i);
      expect((await page(`${prefix}/projects`)).html).toContain(`href="${article}"`);
      const { status, html } = await page(article);
      expect(status).toBe(200);
      expect(html).toContain('href="https://bok1c4.com/projects/ask-boris/evals"');
      for (const { slug } of journal) expect((await page(`${prefix}/blog/${slug}`)).text, slug).not.toMatch(/ask[- ]?boris/i);
    }
  });

  it("r084_the_articles_on_a_topic_show_the_project_on_it", async () => {
    const shown = { "n8n-ai-workflow": "doc-intake", "ai-u-svakodnevnom-radu": "odoo-copilot", "provera-pre-produkcije": "evals", "monolit-ili-mikroservisi": "platform" };
    for (const [slug, project] of Object.entries(shown)) {
      for (const prefix of ["", "/sr"]) {
        const { html } = await page(`${prefix}/blog/${slug}`);
        expect(html, slug).toContain(`href="${prefix}/projects/${project}"`);
        expect(html, slug).toContain(`href="${prefix}/blog/kako-projekti-rade-zajedno"`);
      }
    }
  });

  it("r017_the_old_grouped_view_shows_the_projects_list", async () => {
    const { html, status } = await page("/projects/portfolio-workspace");
    expect(status).toBe(200);
    expect(html).toContain('rel="canonical" href="https://bok1c4.com/projects"');
  });

  it("r019_document_text_is_in_the_html_without_scripts", async () => {
    const { html } = await page("/projects/ask-boris/docs/docs/markdown-cases");
    const noScripts = html.replace(/<script[\s\S]*?<\/script>/g, "");
    expect(noScripts).toContain("cell b2");
    expect(noScripts).toContain("flowchart LR");
  });
});
